import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { createRouter, publicQuery } from "./middleware";
import { sendBookingEmails } from "./lib/email";
import { adventures } from "../src/data/adventures";
import { resolveBookingSelection } from "./booking-pricing";
import { generateBookingNumber } from "./booking-number";
import { calculateBookingDeposit } from "../src/lib/booking-deposit";
import { clientIp } from "./lib/client-ip";

// Simple in-memory abuse controls for this public endpoint: per-email
// throttle plus a global cap per window. Resets on process restart, which
// is acceptable for a low-volume booking form.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_EMAIL = 3;
const MAX_GLOBAL = 30;
const emailHits = new Map<string, number[]>();
let globalHits: number[] = [];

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

export const bookingRouter = createRouter({
  // Booking requests are delivered by email only (no database).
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
        // Honeypot: hidden field real users never fill in.
        website: z.string().max(255).optional(),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      if (input.website) {
        return { success: true, emailSent: false, customerEmailSent: false };
      }
      const ipAddress = clientIp(ctx.req);
      if (isRateLimited(input.email.toLowerCase())) {
        throw new TRPCError({
          code: "TOO_MANY_REQUESTS",
          message: "Too many requests. Please try again later or contact us on WhatsApp.",
        });
      }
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
      const bookingNumber = generateBookingNumber();
      const deposit = calculateBookingDeposit(
        selection.estimateRequiresQuote || selection.estimateIsMinimum
          ? null
          : selection.estimatedTotal,
      );

      const emailResult = await sendBookingEmails({
        ...input,
        bookingNumber,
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
        ipAddress,
      });
      if (!emailResult.businessSent) {
        // Email is the only record of the request, so the customer must know.
        console.error("Booking email to the company failed:", emailResult.error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "We could not send your booking request. Please try again or contact us on WhatsApp.",
        });
      }

      return {
        bookingNumber,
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
});
