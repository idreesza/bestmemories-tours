import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { bookingRequests } from "@db/schema";
import { sendBookingEmails } from "./lib/email";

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
  create: publicQuery
    .input(
      z.object({
        fullName: z.string().min(1).max(255),
        email: z.string().email().max(320),
        whatsapp: z.string().max(64).optional(),
        numTravelers: z.string().max(32).optional(),
        travelDates: z.string().max(128).optional(),
        tours: z.array(z.string().max(255)).max(50).default([]),
        adventures: z.array(z.string().max(255)).max(50).default([]),
        notes: z.string().max(5000).optional(),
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
      const result = await db
        .insert(bookingRequests)
        .values({
          fullName: input.fullName,
          email: input.email,
          whatsapp: input.whatsapp ?? null,
          numTravelers: input.numTravelers ?? null,
          travelDates: input.travelDates ?? null,
          tours: input.tours.length ? input.tours.join("; ") : null,
          adventures: input.adventures.length ? input.adventures.join("; ") : null,
          notes: input.notes ?? null,
        })
        .returning({ id: bookingRequests.id });

      const emailResult = await sendBookingEmails(input);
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
