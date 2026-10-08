import { authRouter } from "./auth-router";
import { reservationRouter } from "./reservation-router";
import { inquiryRouter } from "./inquiry-router";
import { contactRouter } from "./contact-router";
import { bookingRouter } from "./booking-router";
import { culinaryRouter } from "./culinary-router";
import { paymentsRouter } from "./payments/router";
import { createRouter, publicQuery } from "./middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  reservation: reservationRouter,
  inquiry: inquiryRouter,
  contact: contactRouter,
  booking: bookingRouter,
  culinary: culinaryRouter,
  payments: paymentsRouter,
});

export type AppRouter = typeof appRouter;
