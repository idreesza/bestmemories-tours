import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { tourInquiries } from "@db/schema";

export const inquiryRouter = createRouter({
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
