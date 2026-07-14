import { authRouter } from "./auth-router";
import { reservationRouter } from "./reservation-router";
import { inquiryRouter } from "./inquiry-router";
import { contactRouter } from "./contact-router";
import { culinaryRouter } from "./culinary-router";
import { createRouter, publicQuery } from "./middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  reservation: reservationRouter,
  inquiry: inquiryRouter,
  contact: contactRouter,
  culinary: culinaryRouter,
});

export type AppRouter = typeof appRouter;
