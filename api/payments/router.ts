import { desc } from "drizzle-orm";
import { adminQuery, createRouter } from "../middleware";
import { getDb } from "../queries/connection";
import { hostedPayments } from "@db/schema";

export const paymentsRouter = createRouter({
  adminList: adminQuery.query(async () => {
    const rows = await getDb()
      .select()
      .from(hostedPayments)
      .orderBy(desc(hostedPayments.createdAt));

    return rows.map((payment) => ({
      id: payment.id,
      orderId: payment.orderId,
      fullName: payment.fullName,
      email: payment.email,
      whatsapp: payment.whatsapp,
      bookingReference: payment.bookingReference,
      total: payment.total,
      amountPaid: payment.amountPaid,
      currency: payment.currency,
      status: payment.status,
      createdAt: payment.createdAt,
      updatedAt: payment.updatedAt,
    }));
  }),
});
