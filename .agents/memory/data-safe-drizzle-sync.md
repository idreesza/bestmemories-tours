---
name: Data-safe Drizzle synchronization
description: Preserve existing booking rows when Drizzle schema sync encounters a uniqueness mismatch.
---

If a Drizzle schema push asks to truncate `booking_requests` while reconciling a pre-existing unique-constraint mismatch, do not approve the truncation just to apply an unrelated schema change. Resolve the mismatch through the project's supported, data-preserving development database flow first.

**Why:** The development database contained an existing booking row, and the push prompt tied an unrelated unique constraint to truncating that table. A CLI prompt is not evidence that losing that data is safe.

**How to apply:** Before future schema syncs, stop at any truncate prompt, confirm the affected data and mismatch, and choose a data-preserving migration path. Do not hand-run production DDL or add startup-time schema mutation.
