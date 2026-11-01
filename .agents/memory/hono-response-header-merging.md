---
name: Hono response header merging
description: Preserve correct headers when middleware replaces a Hono response body.
---

When middleware replaces `c.res`, Hono merges the current response headers into the replacement, and the prior values can override headers supplied with the new `Response`. For transformed bodies, update stale `Content-Length` and `ETag` values on the current response before assigning the replacement.

**Why:** Compression can appear to work while sending a compressed body with the original uncompressed byte length, causing clients to treat the response as truncated.

**How to apply:** Any middleware that compresses, rewrites, or otherwise changes a Hono response body should test both the decoded payload and the actual response length through the Node server adapter.
