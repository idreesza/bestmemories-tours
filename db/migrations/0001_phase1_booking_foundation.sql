DO $$ BEGIN
  CREATE TYPE "payment_status" AS ENUM (
    'not_requested', 'deposit_pending', 'deposit_paid', 'paid', 'refunded', 'partially_refunded'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE "adventure_confirmation_status" AS ENUM (
    'not_applicable', 'pending_manual_confirmation', 'confirmed', 'unavailable'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

ALTER TABLE "booking_requests"
  ADD COLUMN IF NOT EXISTS "bookingNumber" varchar(32),
  ADD COLUMN IF NOT EXISTS "exactTravelerCount" integer,
  ADD COLUMN IF NOT EXISTS "guideSelected" boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS "guideRequired" boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS "guideCostJd" integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS "purpleTentSelected" boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS "purpleTentCostUsd" integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS "toursTotalUsd" integer,
  ADD COLUMN IF NOT EXISTS "depositAmountUsd" integer,
  ADD COLUMN IF NOT EXISTS "paymentStatus" "payment_status" NOT NULL DEFAULT 'not_requested',
  ADD COLUMN IF NOT EXISTS "paymentReference" varchar(255),
  ADD COLUMN IF NOT EXISTS "adventureConfirmationStatus" "adventure_confirmation_status" NOT NULL DEFAULT 'not_applicable',
  ADD COLUMN IF NOT EXISTS "cancelledAt" timestamp,
  ADD COLUMN IF NOT EXISTS "cancellationReason" text,
  ADD COLUMN IF NOT EXISTS "refundAmountUsd" integer,
  ADD COLUMN IF NOT EXISTS "refundedAt" timestamp,
  ADD COLUMN IF NOT EXISTS "managementTokenHash" varchar(64);

CREATE UNIQUE INDEX IF NOT EXISTS "booking_requests_booking_number_unique"
  ON "booking_requests" ("bookingNumber");
CREATE UNIQUE INDEX IF NOT EXISTS "booking_requests_management_token_hash_unique"
  ON "booking_requests" ("managementTokenHash");