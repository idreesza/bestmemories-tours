import { randomUUID } from "node:crypto";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { createRouter, publicQuery } from "./middleware";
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
      }),
    )
    .mutation(async ({ input, ctx }) => {
      const ipAddress = clientIp(ctx.req);
      const emailResult = await sendContactNotification({ ...input, ipAddress });
      if (!emailResult.sent) {
        console.error("Contact email failed:", emailResult.error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "We could not send your message. Please try again or contact us on WhatsApp.",
        });
      }
      return { id: randomUUID(), success: true, emailSent: true };
    }),
});
