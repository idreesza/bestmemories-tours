---
name: Data-safe Drizzle synchronization
description: Preserve existing booking rows when Drizzle schema sync encounters a uniqueness mismatch.
---

If a Drizzle schema push asks to truncate `booking_requests` while reconciling missing unique constraints, inspect the affected values without exposing booking contents. When the data satisfies the constraint, choose Drizzle's explicit “No, add the constraint without truncating” option; let PostgreSQL enforce it. Never approve truncation just to apply an unrelated schema change.

**Why:** The development database contained an existing booking row, and Drizzle offered a non-truncating path to add the missing constraints. Choosing it preserved the row; the generic truncate prompt alone did not mean truncation was required.

**How to apply:** Before future schema syncs, confirm there are no duplicate non-null values for each affected unique key, then select the non-truncating option and rerun `db:push` to confirm no changes remain. Stop if the data conflicts or if the only available option would delete data. Do not hand-run production DDL or add startup-time schema mutation.
