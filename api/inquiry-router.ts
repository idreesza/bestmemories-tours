import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { tourInquiries } from "@db/schema";
import { sendHeroInquiryNotification } from "./lib/email";

const validDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((value) => {
    const parsed = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
  });

export const inquiryRouter = createRouter({
  createHero: publicQuery
    .input(
      z
        .object({
          fullName: z.string().trim().min(1).max(255),
          email: z.string().trim().email().max(320),
          whatsapp: z.string().trim().min(1).max(64),
          startDate: validDate,
          endDate: validDate,
          destinations: z.string().trim().min(1).max(3000),
        })
        .refine((input) => input.endDate > input.startDate, {
          path: ["endDate"],
          message: "Departure date must be after arrival date.",
        }),
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db
        .insert(tourInquiries)
        .values({
          fullName: input.fullName,
          email: input.email,
          whatsapp: input.whatsapp,
          numTravelers: "Not specified",
          startDate: input.startDate,
          endDate: input.endDate,
          destinations: input.destinations,
        })
        .returning({ id: tourInquiries.id });

      const emailResult = await sendHeroInquiryNotification({
        fullName: input.fullName,
        email: input.email,
        phone: input.whatsapp,
        arrivalDate: input.startDate,
        departureDate: input.endDate,
        destinations: input.destinations,
      });
      if (!emailResult.sent) {
        console.warn("Homepage inquiry saved but email notification failed:", emailResult.error);
      }

      return { id: result[0].id, success: true, emailSent: emailResult.sent };
    }),
  create: publicQuery
    .input(
      z.object({
        fullName: z.string().min(1),
        email: z.string().email().optional(),
        whatsapp: z.string().min(1),
        numTravelers: z.string().min(1),
        startDate: z.string().optional(),
        endDate: z.string().optional(),
        duration: z.string().optional(),
        destinations: z.string().optional(),
        tourStyle: z.string().optional(),
        budgetRange: z.string().optional(),
        accommodation: z.string().optional(),
        notes: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db
        .insert(tourInquiries)
        .values({
          fullName: input.fullName,
          email: input.email ?? null,
          whatsapp: input.whatsapp,
          numTravelers: input.numTravelers,
          startDate: input.startDate ?? null,
          endDate: input.endDate ?? null,
          duration: input.duration ?? null,
          destinations: input.destinations ?? null,
          tourStyle: input.tourStyle ?? null,
          budgetRange: input.budgetRange ?? null,
          accommodation: input.accommodation ?? null,
          notes: input.notes ?? null,
        })
        .returning({ id: tourInquiries.id });
      return { id: result[0].id, success: true };
    }),
});
