import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { bookingRequests } from "@db/schema";
import { sendBookingEmails } from "./lib/email";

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
      })
    )
    .mutation(async ({ input }) => {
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
      };
    }),
});
