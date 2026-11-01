import { inquiryRouter } from "./inquiry-router";
import { contactRouter } from "./contact-router";
import { bookingRouter } from "./booking-router";
import { culinaryRouter } from "./culinary-router";
import { createRouter, publicQuery } from "./middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  inquiry: inquiryRouter,
  contact: contactRouter,
  booking: bookingRouter,
  culinary: culinaryRouter,
});

export type AppRouter = typeof appRouter;
