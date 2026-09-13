import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { contactMessages } from "@db/schema";
import { sendContactNotification } from "./lib/email";
import { clientIp } from "./lib/client-ip";

export const contactRouter = createRouter({
  create: publicQuery
    .input(
      z.object({
        fullName: z.string().min(1),
        contact: z.string().min(1),
        phone: z.string().max(32).optional(),
        tourInterest: z.string().optional(),
        travelDate: z.string().optional(),
        groupSize: z.string().optional(),
        message: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const ipAddress = clientIp(ctx.req);
      const db = getDb();
      const result = await db
        .insert(contactMessages)
        .values({
          ipAddress,
          fullName: input.fullName,
          contact: input.contact,
          phone: input.phone ?? null,
          tourInterest: input.tourInterest ?? null,
          travelDate: input.travelDate ?? null,
          groupSize: input.groupSize ?? null,
          message: input.message ?? null,
        })
        .returning({ id: contactMessages.id });

      const emailResult = await sendContactNotification({ ...input, ipAddress });
      if (!emailResult.sent) {
        console.warn("Contact saved but email not sent:", emailResult.error);
      }

      return { id: result[0].id, success: true, emailSent: emailResult.sent };
    }),
});
