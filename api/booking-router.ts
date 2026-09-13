import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { bookingRequests } from "@db/schema";
import { sendBookingEmails, sendManagedBookingRequestNotifications } from "./lib/email";
import { and, eq, inArray, ne } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import { adventures } from "../src/data/adventures";
import { tours } from "../src/data/tours";
import { resolveBookingSelection } from "./booking-pricing";
import { createHash, randomBytes } from "node:crypto";
import { generateBookingNumber } from "./booking-number";
import { calculateRefund } from "../src/lib/refund-calculator";
import { cancellationRequestState, requiresAmendmentReview } from "./manage-booking-policy";
import { calculateBookingDeposit } from "../src/lib/booking-deposit";

// Simple in-memory abuse controls for this public endpoint: per-email
// throttle plus a global cap per window. Resets on process restart, which
// is acceptable for a low-volume booking form.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_EMAIL = 3;
const MAX_GLOBAL = 30;
const emailHits = new Map<string, number[]>();
let globalHits: number[] = [];
const draftHits = new Map<string, number[]>();
const hashManagementToken = (token: string) =>
  createHash("sha256").update(token).digest("hex");

function firstName(fullName: string): string {
  return fullName.trim().split(/\s+/)[0]?.toLocaleLowerCase("en") ?? "";
}

const managementInput = z.object({
  bookingNumber: z.string().regex(/^BM-\d{6}-\d{4}$/),
  firstName: z.string().trim().min(1).max(100),
  managementToken: z.string().min(40).max(100),
});

const tourIdsForLabels = (labels: string | null): string[] => {
  const catalog = [
    ...tours.map((tour) => ({ id: tour.id, title: tour.title })),
    { id: "combo-best-jordan", title: "Best of Jordan — 3 Days" },
    { id: "combo-adventure", title: "Adventure Seeker — 2 Days" },
    { id: "combo-complete", title: "Complete Jordan — 4 Days" },
  ];
  return (labels ?? "").split("; ").filter(Boolean).map((label) => {
    const item = catalog.find((candidate) => candidate.title === label);
    if (!item) throw new TRPCError({ code: "BAD_REQUEST", message: "This booking contains an unavailable tour selection." });
    return item.id;
  });
};

function parseStartDate(travelDates: string): Date | null {
  const value = travelDates.split("→")[0]?.trim();
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

async function managedBooking(input: z.infer<typeof managementInput>) {
  const db = getDb();
  const rows = await db.select().from(bookingRequests).where(and(
    eq(bookingRequests.bookingNumber, input.bookingNumber),
    eq(bookingRequests.managementTokenHash, hashManagementToken(input.managementToken)),
    eq(bookingRequests.isDraft, false),
  )).limit(1);
  const booking = rows[0];
  if (!booking || !booking.fullName ||
      firstName(booking.fullName) !== input.firstName.toLocaleLowerCase("en")) {
    throw new TRPCError({ code: "NOT_FOUND", message: "Booking details did not match." });
  }
  return booking;
}

function isRateLimited(email: string): boolean {
  const now = Date.now();
  globalHits = globalHits.filter((t) => now - t < WINDOW_MS);
  const hits = (emailHits.get(email) ?? []).filter((t) => now - t < WINDOW_MS);
  if (globalHits.length >= MAX_GLOBAL || hits.length >= MAX_PER_EMAIL) return true;
  hits.push(now);
  emailHits.set(email, hits);
  globalHits.push(now);
  return false;
}

function clientIp(req: Request): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

function isDraftRateLimited(key: string, limit: number): boolean {
  const now = Date.now();
  const recent = (draftHits.get(key) ?? []).filter((time) => now - time < 60 * 60_000);
  recent.push(now);
  draftHits.set(key, recent);
  return recent.length > limit;
}

export const bookingRouter = createRouter({
  saveDraft: publicQuery
    .input(
      z.object({
        draftToken: z.string().uuid(),
        fullName: z.string().max(255).optional(),
        email: z.string().email().max(320).optional(),
        numTravelers: z.string().max(32).optional(),
        travelDates: z.string().max(128).optional(),
        exactTravelerCount: z.number().int().min(11).max(100).optional(),
        guideSelected: z.boolean().optional(),
        purpleTentSelected: z.boolean().optional(),
        tours: z.array(z.string().max(64)).max(25).optional(),
        adventures: z.array(z.string().max(64)).max(30).optional(),
        notes: z.string().max(5000).optional(),
        website: z.string().max(100).optional(),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      if (input.website) return { id: null, saved: false };
      const ip = clientIp(ctx.req);
      if (
        isDraftRateLimited("global", 500) ||
        isDraftRateLimited(`ip:${ip}`, 80) ||
        isDraftRateLimited(`token:${input.draftToken}`, 40)
      ) {
        throw new TRPCError({
          code: "TOO_MANY_REQUESTS",
          message: "Too many draft updates. Please try again later.",
        });
      }
      const db = getDb();
      const values = {
        fullName: input.fullName || null,
        email: input.email || null,
        numTravelers: input.numTravelers || null,
        travelDates: input.travelDates || null,
        exactTravelerCount: input.exactTravelerCount ?? null,
        guideSelected: input.guideSelected ?? false,
        purpleTentSelected: input.purpleTentSelected ?? false,
        tours: input.tours?.join("; ") || null,
        adventures: input.adventures?.join("; ") || null,
        notes: input.notes || null,
        isDraft: true,
        updatedAt: new Date(),
      };
      const result = await db
        .insert(bookingRequests)
        .values({ draftToken: input.draftToken, ...values })
        .onConflictDoUpdate({
          target: bookingRequests.draftToken,
          set: values,
          setWhere: eq(bookingRequests.isDraft, true),
        })
        .returning({ id: bookingRequests.id });
      return { id: result[0]?.id ?? null, saved: Boolean(result[0]) };
    }),

  create: publicQuery
    .input(
      z.object({
        fullName: z.string().min(1).max(255),
        email: z.string().email().max(320),
        whatsapp: z.string().max(64).optional(),
        numTravelers: z.enum(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "10+", "11+"]),
        exactTravelerCount: z.number().int().min(11).max(100).optional(),
        guideSelected: z.boolean().default(false),
        purpleTentSelected: z.boolean().default(false),
        travelDates: z.string().max(128).optional(),
        tours: z.array(z.string().max(64)).min(1).max(25),
        adventures: z.array(z.string().max(64)).max(30),
        notes: z.string().max(5000).optional(),
        draftToken: z.string().uuid().optional(),
        // Honeypot: hidden field real users never fill in.
        website: z.string().max(255).optional(),
      })
    )
    .mutation(async ({ input }) => {
      // Bots fill the honeypot; pretend success without doing anything.
      if (input.website) {
        return { id: 0, success: true, emailSent: false, customerEmailSent: false };
      }
      if (isRateLimited(input.email.toLowerCase())) {
        throw new Error("Too many requests. Please try again later or contact us on WhatsApp.");
      }
      const db = getDb();
      const selection = resolveBookingSelection(input.tours, input.numTravelers, {
        exactTravelerCount: input.exactTravelerCount,
        guideSelected: input.guideSelected,
        purpleTentSelected: input.purpleTentSelected,
      });
      const adventureLabels = input.adventures.map((id) => {
        const adventure = adventures.find((item) => item.id === id);
        if (!adventure) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid adventure selection." });
        }
        return `${adventure.title} (${adventure.location})`;
      });
      const managementToken = randomBytes(32).toString("base64url");
      const bookingNumber = generateBookingNumber();
      const deposit = calculateBookingDeposit(
        selection.estimateRequiresQuote || selection.estimateIsMinimum
          ? null
          : selection.estimatedTotal,
      );
      const values = {
          fullName: input.fullName,
          email: input.email,
          whatsapp: input.whatsapp ?? null,
          numTravelers: input.numTravelers,
          exactTravelerCount: selection.guestCount,
          travelDates: input.travelDates ?? null,
          tours: selection.labels.join("; "),
          adventures: adventureLabels.length ? adventureLabels.join("; ") : null,
          notes: input.notes ?? null,
          estimatedTotal: selection.estimatedTotal,
          depositAmountUsd: deposit.depositAmountUsd,
          paymentStatus: deposit.paymentStatus,
          toursTotalUsd: selection.toursTotalUsd,
          guideSelected: selection.guideSelected,
          guideRequired: selection.guideRequired,
          guideCostJd: selection.guideCostJd,
          purpleTentSelected: input.purpleTentSelected,
          purpleTentCostUsd: selection.purpleTentCostUsd,
          adventureConfirmationStatus: adventureLabels.length
            ? "pending_manual_confirmation" as const
            : "not_applicable" as const,
          bookingNumber,
          managementTokenHash: hashManagementToken(managementToken),
          isDraft: false,
          status: "pending" as const,
          updatedAt: new Date(),
        };

      // The draft predicate makes finalization atomic: a repeated request cannot
      // update an already-finalized row. The unique booking number protects the
      // public reference; retrying a rare suffix collision does not duplicate it.
      let result: { id: number }[] = [];
      for (let attempt = 0; attempt < 8; attempt++) {
        const numberedValues = {
          ...values,
          bookingNumber: attempt === 0 ? bookingNumber : generateBookingNumber(),
        };
        try {
          result = input.draftToken
            ? await db
            .update(bookingRequests)
            .set(numberedValues)
            .where(
              and(
                eq(bookingRequests.draftToken, input.draftToken),
                eq(bookingRequests.isDraft, true),
              ),
            )
            .returning({ id: bookingRequests.id })
            : await db
            .insert(bookingRequests)
            .values(numberedValues)
            .returning({ id: bookingRequests.id });
          if (result[0]) {
            values.bookingNumber = numberedValues.bookingNumber;
            break;
          }
          break;
        } catch (error) {
          const code = (error as { code?: string }).code;
          if (code !== "23505" || attempt === 7) throw error;
        }
      }

      if (!result[0]) {
        throw new Error("This booking was already submitted. Please start a new request.");
      }

      const emailResult = await sendBookingEmails({
        ...input,
        bookingNumber: values.bookingNumber,
        managementToken,
        tours: selection.labels,
        adventures: adventureLabels,
        estimatedTotal: selection.estimatedTotal,
        depositAmountUsd: deposit.depositAmountUsd,
        remainingAmountUsd: deposit.remainingAmountUsd,
        paymentStatus: deposit.paymentStatus,
        estimateIsMinimum: selection.estimateIsMinimum,
        estimateRequiresQuote: selection.estimateRequiresQuote,
        guideSelected: selection.guideSelected,
        guideRequired: selection.guideRequired,
        guideCostJd: selection.guideCostJd,
        guidePerPersonJd: selection.guidePerPersonJd,
        purpleTentSelected: input.purpleTentSelected,
        purpleTentCostUsd: selection.purpleTentCostUsd,
        perPersonUsd: selection.perPersonUsd,
        adventurePending: adventureLabels.length > 0,
      });
      if (!emailResult.businessSent || !emailResult.customerSent) {
        console.warn("Booking saved but email issue:", emailResult);
      }

      return {
        id: result[0].id,
        bookingNumber: values.bookingNumber,
        managementToken,
        estimatedTotal: selection.estimatedTotal,
        depositAmountUsd: deposit.depositAmountUsd,
        remainingAmountUsd: deposit.remainingAmountUsd,
        paymentStatus: deposit.paymentStatus,
        guideCostJd: selection.guideCostJd,
        success: true,
        emailSent: emailResult.businessSent,
        customerEmailSent: emailResult.customerSent,
      };
    }),

  manage: publicQuery
    .input(managementInput)
    .query(async ({ input, ctx }) => {
      const key = `${clientIp(ctx.req)}:${input.bookingNumber}`;
      if (isDraftRateLimited(`manage:${key}`, 20)) {
        throw new TRPCError({ code: "TOO_MANY_REQUESTS", message: "Too many lookup attempts." });
      }
      const booking = await managedBooking(input);
      const { fullName: _fullName, email: _email, whatsapp: _whatsapp, managementTokenHash: _token, ...safeBooking } = booking;
      return safeBooking;
    }),

  updateManaged: publicQuery
    .input(managementInput.extend({
      travelDates: z.string().min(1).max(128),
      exactTravelerCount: z.number().int().min(1).max(100),
      guideSelected: z.boolean(),
      purpleTentSelected: z.boolean(),
      notes: z.string().max(5000).nullable(),
    }))
    .mutation(async ({ input }) => {
      const booking = await managedBooking(input);
      if (booking.status === "cancelled" || booking.cancellationStatus === "cancellation_requested") {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Cancelled bookings cannot be updated." });
      }
      const start = parseStartDate(input.travelDates);
      if (!start || start.getTime() <= Date.now()) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Please choose a future travel start date." });
      }
      const travelerValue = input.exactTravelerCount <= 10 ? String(input.exactTravelerCount) : "11+";
      const selection = resolveBookingSelection(tourIdsForLabels(booking.tours), travelerValue, {
        exactTravelerCount: input.exactTravelerCount > 10 ? input.exactTravelerCount : undefined,
        guideSelected: input.guideSelected,
        purpleTentSelected: input.purpleTentSelected,
      });
      const oldTotal = booking.estimatedTotal;
      const balanceChangeUsd = oldTotal != null && selection.estimatedTotal != null
        ? selection.estimatedTotal - oldTotal : null;
      const updatedDeposit = calculateBookingDeposit(selection.estimatedTotal);
      const depositChangeUsd = booking.depositAmountUsd != null && updatedDeposit.depositAmountUsd != null
        ? updatedDeposit.depositAmountUsd - booking.depositAmountUsd
        : null;
      const db = getDb();
      const amendmentRequest = JSON.stringify({
        travelDates: input.travelDates,
        exactTravelerCount: input.exactTravelerCount,
        guideSelected: selection.guideSelected,
        purpleTentSelected: input.purpleTentSelected,
        notes: input.notes,
        requestedAt: new Date().toISOString(),
      });
      const requestedChanges = [
        `Travel dates: ${input.travelDates}`,
        `Guests: ${input.exactTravelerCount}`,
        `Guide: ${selection.guideSelected ? `selected (${selection.guideCostJd} JD)` : "not selected"}`,
        `Purple Tent: ${input.purpleTentSelected ? "selected" : "not selected"}`,
        `Notes: ${input.notes || "—"}`,
        `Recalculated USD total if approved: ${selection.estimatedTotal == null ? "quote required" : `$${selection.estimatedTotal}`}`,
      ].join("\n");
      const locked = requiresAmendmentReview(booking.status, booking.paymentStatus);
      if (locked) {
        const amended = await db.update(bookingRequests).set({
          amendmentStatus: "requested",
          amendmentRequestedAt: new Date(),
          amendmentRequest,
          updatedAt: new Date(),
        }).where(and(
          eq(bookingRequests.id, booking.id),
          ne(bookingRequests.status, "cancelled"),
        )).returning({ id: bookingRequests.id });
        if (!amended[0]) throw new TRPCError({ code: "BAD_REQUEST", message: "This booking can no longer be amended." });
        const notification = await sendManagedBookingRequestNotifications({
          kind: "amendment",
          bookingNumber: input.bookingNumber,
          customerName: booking.fullName || "Unknown customer",
          customerEmail: booking.email,
          bookingStatus: booking.status,
          paymentStatus: booking.paymentStatus,
          requestedChanges,
        });
        if (notification.warning) {
          console.warn("Managed booking amendment notification failed:", {
            bookingNumber: input.bookingNumber,
            ...notification,
          });
        }
        return {
          amendmentRequested: true,
          message: "Your booking has paid or confirmed terms. Your requested changes were sent to staff for review and have not changed the booking.",
          notification,
        };
      }

      const updated = await db.update(bookingRequests).set({
        travelDates: input.travelDates,
        numTravelers: travelerValue,
        exactTravelerCount: selection.guestCount,
        guideSelected: selection.guideSelected,
        guideRequired: selection.guideRequired,
        guideCostJd: selection.guideCostJd,
        purpleTentSelected: input.purpleTentSelected,
        purpleTentCostUsd: selection.purpleTentCostUsd,
        toursTotalUsd: selection.toursTotalUsd,
        estimatedTotal: selection.estimatedTotal,
        depositAmountUsd: updatedDeposit.depositAmountUsd,
        paymentStatus: updatedDeposit.paymentStatus,
        notes: input.notes,
        updatedAt: new Date(),
      }).where(and(
        eq(bookingRequests.id, booking.id),
        ne(bookingRequests.status, "confirmed"),
        ne(bookingRequests.status, "cancelled"),
        ne(bookingRequests.status, "cancellation_requested"),
        inArray(bookingRequests.paymentStatus, ["not_requested", "deposit_pending"]),
      )).returning({ id: bookingRequests.id });
      if (!updated[0]) {
        // A payment/status change raced this request. Preserve the requested
        // terms for staff instead of risking an overwrite of paid terms.
        const amended = await db.update(bookingRequests).set({
          amendmentStatus: "requested",
          amendmentRequestedAt: new Date(),
          amendmentRequest,
          updatedAt: new Date(),
        }).where(and(eq(bookingRequests.id, booking.id), ne(bookingRequests.status, "cancelled")))
          .returning({ id: bookingRequests.id });
        if (!amended[0]) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "This booking can no longer be amended." });
        }
        const notification = await sendManagedBookingRequestNotifications({
          kind: "amendment",
          bookingNumber: input.bookingNumber,
          customerName: booking.fullName || "Unknown customer",
          customerEmail: booking.email,
          bookingStatus: booking.status,
          paymentStatus: booking.paymentStatus,
          requestedChanges,
        });
        if (notification.warning) {
          console.warn("Managed booking amendment notification failed after concurrent status change:", {
            bookingNumber: input.bookingNumber,
            ...notification,
          });
        }
        return {
          amendmentRequested: true,
          message: "Your booking changed while this request was being processed. Staff review is required; no commercial terms were overwritten.",
          notification,
        };
      }
      return {
        amendmentRequested: false,
        estimatedTotal: selection.estimatedTotal,
        toursTotalUsd: selection.toursTotalUsd,
        guideCostJd: selection.guideCostJd,
        guideSelected: selection.guideSelected,
        guideRequired: selection.guideRequired,
        purpleTentCostUsd: selection.purpleTentCostUsd,
        balanceChangeUsd,
        depositChangeUsd,
        depositAmountUsd: updatedDeposit.depositAmountUsd,
        remainingAmountUsd: updatedDeposit.remainingAmountUsd,
        paymentStatus: updatedDeposit.paymentStatus,
      };
    }),

  cancellationQuote: publicQuery
    .input(managementInput)
    .query(async ({ input }) => {
      const booking = await managedBooking(input);
      const start = booking.travelDates ? parseStartDate(booking.travelDates) : null;
      if (!start) throw new TRPCError({ code: "BAD_REQUEST", message: "A valid travel start date is required to calculate cancellation." });
      const calculation = calculateRefund(booking.toursTotalUsd ?? booking.estimatedTotal ?? 0, (start.getTime() - Date.now()) / 3_600_000);
      return {
        ...calculation,
        paymentStatus: booking.paymentStatus,
        alreadyCancelled: booking.status === "cancelled" || booking.cancellationStatus === "cancellation_requested",
      };
    }),

  requestCancellation: publicQuery
    .input(managementInput.extend({ reason: z.string().trim().min(1).max(5000) }))
    .mutation(async ({ input }) => {
      const booking = await managedBooking(input);
      if (booking.status === "cancelled" || booking.cancellationStatus === "cancellation_requested") throw new TRPCError({ code: "BAD_REQUEST", message: "This booking already has a cancellation request." });
      const start = booking.travelDates ? parseStartDate(booking.travelDates) : null;
      if (!start) throw new TRPCError({ code: "BAD_REQUEST", message: "A valid travel start date is required to cancel." });
      const calculation = calculateRefund(booking.toursTotalUsd ?? booking.estimatedTotal ?? 0, (start.getTime() - Date.now()) / 3_600_000);
      const requested = await getDb().update(bookingRequests).set({
        ...cancellationRequestState(),
        cancellationRequestedAt: new Date(),
        cancellationReason: input.reason,
        // Policy calculations are not provider refunds. Staff must verify any
        // payment/refund before a cancellation can be marked completed.
        refundAmountUsd: null,
        updatedAt: new Date(),
      }).where(and(
        eq(bookingRequests.id, booking.id),
        ne(bookingRequests.status, "cancelled"),
        ne(bookingRequests.cancellationStatus, "cancellation_requested"),
      )).returning({ id: bookingRequests.id });
      if (!requested[0]) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "This cancellation request was already processed. Please contact staff.",
        });
      }
       const refundResult = `${calculation.refundPercent}% of the deposit policy quote ($${calculation.refundAmount} USD; deposit is 60% of total, equivalent to ${calculation.refundOfTourPercent}% of total); no refund has been issued`;
      const notification = await sendManagedBookingRequestNotifications({
        kind: "cancellation",
        bookingNumber: input.bookingNumber,
        customerName: booking.fullName || "Unknown customer",
        customerEmail: booking.email,
        bookingStatus: booking.status,
        paymentStatus: booking.paymentStatus,
        cancellationReason: input.reason,
        refundResult,
      });
      if (notification.warning) {
        console.warn("Managed booking cancellation notification failed:", {
          bookingNumber: input.bookingNumber,
          ...notification,
        });
      }
      return {
        ...calculation,
        requested: true,
        paymentStatus: booking.paymentStatus,
        notification,
      };
    }),
});
