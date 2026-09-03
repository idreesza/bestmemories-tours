-- Safe baseline for an empty PostgreSQL/Hostinger database. Every statement is
-- additive/idempotent so it can also be run after restoring an older database.
DO $$ BEGIN CREATE TYPE "role" AS ENUM ('user', 'admin'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN CREATE TYPE "reservation_status" AS ENUM ('pending', 'confirmed', 'cancelled'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN CREATE TYPE "inquiry_status" AS ENUM ('pending', 'responded', 'confirmed', 'cancelled'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN CREATE TYPE "contact_status" AS ENUM ('pending', 'responded'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE TABLE IF NOT EXISTS "users" (
  "id" serial PRIMARY KEY, "unionId" varchar(255) NOT NULL UNIQUE, "name" varchar(255),
  "email" varchar(320), "avatar" text, "role" "role" NOT NULL DEFAULT 'user',
  "createdAt" timestamp NOT NULL DEFAULT now(), "updatedAt" timestamp NOT NULL DEFAULT now(),
  "lastSignInAt" timestamp NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS "reservation_requests" (
  "id" serial PRIMARY KEY, "userId" bigint, "checkInDate" varchar(64) NOT NULL,
  "checkOutDate" varchar(64) NOT NULL, "guests" varchar(32) NOT NULL,
  "roomType" varchar(128) NOT NULL, "roomId" varchar(32), "fullName" varchar(255) NOT NULL,
  "email" varchar(320) NOT NULL, "message" text,
  "status" "reservation_status" NOT NULL DEFAULT 'pending', "createdAt" timestamp NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS "tour_inquiries" (
  "id" serial PRIMARY KEY, "userId" bigint, "fullName" varchar(255) NOT NULL,
  "email" varchar(320), "whatsapp" varchar(64) NOT NULL, "numTravelers" varchar(32) NOT NULL,
  "startDate" varchar(32), "endDate" varchar(32), "duration" varchar(32), "destinations" text,
  "tourStyle" varchar(64), "budgetRange" varchar(32), "accommodation" varchar(64), "notes" text,
  "status" "inquiry_status" NOT NULL DEFAULT 'pending', "createdAt" timestamp NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS "booking_requests" (
  "id" serial PRIMARY KEY, "draftToken" varchar(64) UNIQUE, "isDraft" boolean NOT NULL DEFAULT false,
  "fullName" varchar(255), "email" varchar(320), "whatsapp" varchar(64), "numTravelers" varchar(32),
  "travelDates" varchar(128), "tours" text, "adventures" text, "notes" text, "estimatedTotal" integer,
  "status" "inquiry_status" NOT NULL DEFAULT 'pending',
  "createdAt" timestamp NOT NULL DEFAULT now(), "updatedAt" timestamp NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS "contact_messages" (
  "id" serial PRIMARY KEY, "fullName" varchar(255) NOT NULL, "contact" varchar(320) NOT NULL,
  "phone" varchar(32), "tourInterest" varchar(128), "travelDate" varchar(32), "groupSize" varchar(32),
  "message" text, "status" "contact_status" NOT NULL DEFAULT 'pending',
  "createdAt" timestamp NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS "culinary_experiences" (
  "id" serial PRIMARY KEY, "slug" varchar(255) NOT NULL UNIQUE, "name" varchar(255) NOT NULL,
  "description" text NOT NULL, "image" text NOT NULL, "city" varchar(64) NOT NULL,
  "dishName" varchar(128) NOT NULL, "dishCategory" varchar(64) NOT NULL,
  "originCountry" varchar(64) NOT NULL, "restaurantName" varchar(255) NOT NULL,
  "restaurantRating" real NOT NULL, "reviewCount" integer NOT NULL DEFAULT 0,
  "priceRange" varchar(8) NOT NULL, "address" text NOT NULL, "latitude" real, "longitude" real,
  "relatedTourId" varchar(64), "createdAt" timestamp NOT NULL DEFAULT now()
);