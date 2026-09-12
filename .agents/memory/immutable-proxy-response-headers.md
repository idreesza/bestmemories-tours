---
name: Immutable proxy response headers
description: Why middleware must clone response headers before modifying responses returned by fetch-based proxies.
---

Middleware that adds headers after downstream handling must create a mutable `Headers` copy and rebuild the response rather than mutating the downstream response directly.

**Why:** Responses returned by `fetch` can carry an immutable header guard. Direct `headers.set(...)` calls fail only on those proxied production paths, even though ordinary locally-created responses work.

**How to apply:** Any middleware that wraps external proxy responses should clone the headers, make additions on the clone, and return or assign a new response with the original body, status, and status text.