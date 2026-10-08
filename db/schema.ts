import {
  pgTable,
  pgEnum,
  serial,
  varchar,
  text,
  timestamp,
  bigint,
  integer,
  real,
  boolean,
  numeric,
} from "drizzle-orm/pg-core";

export const roleEnum = pgEnum("role", ["user", "admin"]);
export const reservationStatusEnum = pgEnum("reservation_status", [
  "pending",
  "confirmed",
  "cancelled",
]);
export const inquiryStatusEnum = pgEnum("inquiry_status", [
  "pending",
  "responded",
  "confirmed",
  "cancellation_requested",
  "cancelled",
]);
export const contactStatusEnum = pgEnum("contact_status", [
  "pending",
  "responded",
]);
export const paymentStatusEnum = pgEnum("payment_status", [
  "not_requested",
  "deposit_pending",
  "deposit_paid",
  "paid",
  "refunded",
  "partially_refunded",
]);
export const adventureConfirmationStatusEnum = pgEnum("adventure_confirmation_status", [
  "not_applicable",
  "pending_manual_confirmation",
  "confirmed",
  "unavailable",
]);
export const amendmentStatusEnum = pgEnum("amendment_status", [
  "none",
  "requested",
  "under_review",
  "approved",
  "rejected",
]);
export const cancellationStatusEnum = pgEnum("cancellation_status", [
  "none",
  "cancellation_requested",
  "cancelled",
]);
export const hostedPaymentStatusEnum = pgEnum("hosted_payment_status", [
  "PENDING",
  "PAID",
  "FAILED",
]);

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  unionId: varchar("unionId", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 320 }),
  avatar: text("avatar"),
  role: roleEnum("role").default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
  lastSignInAt: timestamp("lastSignInAt").defaultNow().notNull(),
});

// Keep original table from template
export const reservationRequests = pgTable("reservation_requests", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number" }),
  checkInDate: varchar("checkInDate", { length: 64 }).notNull(),
  checkOutDate: varchar("checkOutDate", { length: 64 }).notNull(),
  guests: varchar("guests", { length: 32 }).notNull(),
  roomType: varchar("roomType", { length: 128 }).notNull(),
  roomId: varchar("roomId", { length: 32 }),
  fullName: varchar("fullName", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  message: text("message"),
  status: reservationStatusEnum("status").default("pending").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// New tables for tour company
export const tourInquiries = pgTable("tour_inquiries", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number" }),
  fullName: varchar("fullName", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }),
  whatsapp: varchar("whatsapp", { length: 64 }).notNull(),
  numTravelers: varchar("numTravelers", { length: 32 }).notNull(),
  startDate: varchar("startDate", { length: 32 }),
  endDate: varchar("endDate", { length: 32 }),
  duration: varchar("duration", { length: 32 }),
  destinations: text("destinations"),
  tourStyle: varchar("tourStyle", { length: 64 }),
  budgetRange: varchar("budgetRange", { length: 32 }),
  accommodation: varchar("accommodation", { length: 64 }),
  notes: text("notes"),
  status: inquiryStatusEnum("status").default("pending").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const bookingRequests = pgTable("booking_requests", {
  id: serial("id").primaryKey(),
  draftToken: varchar("draftToken", { length: 64 }).unique(),
  isDraft: boolean("isDraft").default(false).notNull(),
  ipAddress: varchar("ipAddress", { length: 128 }),
  fullName: varchar("fullName", { length: 255 }),
  email: varchar("email", { length: 320 }),
  whatsapp: varchar("whatsapp", { length: 64 }),
  numTravelers: varchar("numTravelers", { length: 32 }),
  travelDates: varchar("travelDates", { length: 128 }),
  tours: text("tours"),
  adventures: text("adventures"),
  notes: text("notes"),
  estimatedTotal: integer("estimatedTotal"),
  bookingNumber: varchar("bookingNumber", { length: 32 }).unique(),
  exactTravelerCount: integer("exactTravelerCount"),
  guideSelected: boolean("guideSelected").default(false).notNull(),
  guideRequired: boolean("guideRequired").default(false).notNull(),
  guideCostJd: integer("guideCostJd").default(0).notNull(),
  purpleTentSelected: boolean("purpleTentSelected").default(false).notNull(),
  purpleTentCostUsd: integer("purpleTentCostUsd").default(0).notNull(),
  toursTotalUsd: integer("toursTotalUsd"),
  depositAmountUsd: integer("depositAmountUsd"),
  paymentStatus: paymentStatusEnum("paymentStatus").default("not_requested").notNull(),
  paymentReference: varchar("paymentReference", { length: 255 }),
  adventureConfirmationStatus: adventureConfirmationStatusEnum("adventureConfirmationStatus")
    .default("not_applicable")
    .notNull(),
  cancelledAt: timestamp("cancelledAt"),
  cancellationReason: text("cancellationReason"),
  refundAmountUsd: integer("refundAmountUsd"),
  refundedAt: timestamp("refundedAt"),
  managementTokenHash: varchar("managementTokenHash", { length: 64 }).unique(),
  amendmentStatus: amendmentStatusEnum("amendmentStatus").default("none").notNull(),
  amendmentRequestedAt: timestamp("amendmentRequestedAt"),
  amendmentRequest: text("amendmentRequest"),
  amendmentReviewNote: text("amendmentReviewNote"),
  cancellationStatus: cancellationStatusEnum("cancellationStatus").default("none").notNull(),
  cancellationRequestedAt: timestamp("cancellationRequestedAt"),
  status: inquiryStatusEnum("status").default("pending").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  ipAddress: varchar("ipAddress", { length: 128 }),
  fullName: varchar("fullName", { length: 255 }).notNull(),
  contact: varchar("contact", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 32 }),
  tourInterest: varchar("tourInterest", { length: 128 }),
  travelDate: varchar("travelDate", { length: 32 }),
  groupSize: varchar("groupSize", { length: 32 }),
  message: text("message"),
  status: contactStatusEnum("status").default("pending").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const culinaryExperiences = pgTable("culinary_experiences", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description").notNull(),
  image: text("image").notNull(),
  city: varchar("city", { length: 64 }).notNull(),
  dishName: varchar("dishName", { length: 128 }).notNull(),
  dishCategory: varchar("dishCategory", { length: 64 }).notNull(),
  originCountry: varchar("originCountry", { length: 64 }).notNull(),
  restaurantName: varchar("restaurantName", { length: 255 }).notNull(),
  restaurantRating: real("restaurantRating").notNull(),
  reviewCount: integer("reviewCount").notNull().default(0),
  priceRange: varchar("priceRange", { length: 8 }).notNull(),
  address: text("address").notNull(),
  latitude: real("latitude"),
  longitude: real("longitude"),
  relatedTourId: varchar("relatedTourId", { length: 64 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const hostedPayments = pgTable("hosted_payments", {
  id: serial("id").primaryKey(),
  orderId: varchar("orderId", { length: 64 }).notNull().unique(),
  fullName: varchar("fullName", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  whatsapp: varchar("whatsapp", { length: 64 }).notNull(),
  bookingReference: varchar("bookingReference", { length: 128 }).notNull(),
  total: numeric("total", { precision: 12, scale: 2 }).notNull(),
  amountPaid: numeric("amountPaid", { precision: 12, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 3 }).notNull(),
  status: hostedPaymentStatusEnum("status").default("PENDING").notNull(),
  successIndicator: text("successIndicator"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});

export type CulinaryExperience = typeof culinaryExperiences.$inferSelect;
export type InsertCulinaryExperience = typeof culinaryExperiences.$inferInsert;
export type HostedPayment = typeof hostedPayments.$inferSelect;
export type InsertHostedPayment = typeof hostedPayments.$inferInsert;

export type ReservationRequest = typeof reservationRequests.$inferSelect;
export type InsertReservationRequest = typeof reservationRequests.$inferInsert;
export type TourInquiry = typeof tourInquiries.$inferSelect;
export type InsertTourInquiry = typeof tourInquiries.$inferInsert;
export type ContactMessage = typeof contactMessages.$inferSelect;
export type InsertContactMessage = typeof contactMessages.$inferInsert;
export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
