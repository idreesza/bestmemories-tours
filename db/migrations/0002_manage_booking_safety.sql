DO $$ BEGIN
  ALTER TYPE "inquiry_status" ADD VALUE IF NOT EXISTS 'cancellation_requested';
EXCEPTION WHEN undefined_object THEN NULL;
END $$;
DO $$ BEGIN
  CREATE TYPE "amendment_status" AS ENUM ('none', 'requested', 'under_review', 'approved', 'rejected');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
DO $$ BEGIN
  CREATE TYPE "cancellation_status" AS ENUM ('none', 'cancellation_requested', 'cancelled');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

ALTER TABLE "booking_requests"
  ADD COLUMN IF NOT EXISTS "amendmentStatus" "amendment_status" NOT NULL DEFAULT 'none',
  ADD COLUMN IF NOT EXISTS "amendmentRequestedAt" timestamp,
  ADD COLUMN IF NOT EXISTS "amendmentRequest" text,
  ADD COLUMN IF NOT EXISTS "amendmentReviewNote" text,
  ADD COLUMN IF NOT EXISTS "cancellationStatus" "cancellation_status" NOT NULL DEFAULT 'none',
  ADD COLUMN IF NOT EXISTS "cancellationRequestedAt" timestamp;