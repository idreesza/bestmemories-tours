import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { bookingRequests } from "@db/schema";
import { sendBookingEmails } from "./lib/email";
import { and, eq } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import { adventures } from "../src/data/adventures";
import { resolveBookingSelection } from "./booking-pricing";

// Simple in-memory abuse controls for this public endpoint: per-email
// throttle plus a global cap per window. Resets on process restart, which
// is acceptable for a low-volume booking form.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_EMAIL = 3;
const MAX_GLOBAL = 30;
const emailHits = new Map<string, number[]>();
let globalHits: number[] = [];
const draftHits = new Map<string, number[]>();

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
        numTravelers: z.enum(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "10+"]),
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
      const selection = resolveBookingSelection(input.tours, input.numTravelers);
      const adventureLabels = input.adventures.map((id) => {
        const adventure = adventures.find((item) => item.id === id);
        if (!adventure) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid adventure selection." });
        }
        return `${adventure.title} (${adventure.location})`;
      });
      const values = {
          fullName: input.fullName,
          email: input.email,
          whatsapp: input.whatsapp ?? null,
          numTravelers: input.numTravelers ?? null,
          travelDates: input.travelDates ?? null,
          tours: selection.labels.join("; "),
          adventures: adventureLabels.length ? adventureLabels.join("; ") : null,
          notes: input.notes ?? null,
          estimatedTotal: selection.estimatedTotal,
          isDraft: false,
          updatedAt: new Date(),
        };

      const result = input.draftToken
        ? await db
            .update(bookingRequests)
            .set(values)
            .where(
              and(
                eq(bookingRequests.draftToken, input.draftToken),
                eq(bookingRequests.isDraft, true),
              ),
            )
            .returning({ id: bookingRequests.id })
        : await db
            .insert(bookingRequests)
            .values(values)
            .returning({ id: bookingRequests.id });

      if (!result[0]) {
        throw new Error("This booking was already submitted. Please start a new request.");
      }

      const emailResult = await sendBookingEmails({
        ...input,
        tours: selection.labels,
        adventures: adventureLabels,
        estimatedTotal: selection.estimatedTotal,
        estimateIsMinimum: selection.estimateIsMinimum,
        estimateRequiresQuote: selection.estimateRequiresQuote,
      });
      if (!emailResult.businessSent || !emailResult.customerSent) {
        console.warn("Booking saved but email issue:", emailResult);
      }

      return {
        id: result[0].id,
        success: true,
        emailSent: emailResult.businessSent,
        customerEmailSent: emailResult.customerSent,
      };
    }),
});
