import { randomUUID } from "node:crypto";
import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { TRPCError } from "@trpc/server";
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

      const emailResult = await sendHeroInquiryNotification({
        fullName: input.fullName,
        email: input.email,
        phone: input.whatsapp,
        arrivalDate: input.startDate,
        departureDate: input.endDate,
        destinations: input.destinations,
      });
      if (!emailResult.sent) {
        console.error("Homepage inquiry email failed:", emailResult.error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "We could not send your request. Please try again or contact us on WhatsApp.",
        });
      }

      return { id: randomUUID(), success: true, emailSent: true };
    }),
});
