import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { contactMessages } from "@db/schema";

export const contactRouter = createRouter({
  create: publicQuery
    .input(
      z.object({
        fullName: z.string().min(1),
        contact: z.string().min(1),
        tourInterest: z.string().optional(),
        travelDate: z.string().optional(),
        groupSize: z.string().optional(),
        message: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db
        .insert(contactMessages)
        .values({
          fullName: input.fullName,
          contact: input.contact,
          tourInterest: input.tourInterest ?? null,
          travelDate: input.travelDate ?? null,
          groupSize: input.groupSize ?? null,
          message: input.message ?? null,
        })
        .returning({ id: contactMessages.id });
      return { id: result[0].id, success: true };
    }),
});
