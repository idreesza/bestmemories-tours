import { describe, expect, it } from "vitest";
import { getCanonicalHostRedirect } from "./canonical-host";

const canonicalOrigin = "https://bestmemories.tours";

describe("getCanonicalHostRedirect", () => {
  it("redirects the www hostname while preserving path and query", () => {
    expect(
      getCanonicalHostRedirect({
        requestUrl: "https://www.bestmemories.tours/ar/tours?from=search",
        method: "GET",
        canonicalOrigin,
      }),
    ).toBe("https://bestmemories.tours/ar/tours?from=search");
  });

  it("recognizes the proxy-forwarded www hostname", () => {
    expect(
      getCanonicalHostRedirect({
        requestUrl: "http://127.0.0.1:3000/contact",
        method: "HEAD",
        canonicalOrigin,
        hostHeader: "127.0.0.1:3000",
        forwardedHostHeader: "www.bestmemories.tours",
      }),
    ).toBe("https://bestmemories.tours/contact");
  });

  it("does not redirect the canonical hostname", () => {
    expect(
      getCanonicalHostRedirect({
        requestUrl: "https://bestmemories.tours/fr",
        method: "GET",
        canonicalOrigin,
      }),
    ).toBeNull();
  });

  it("does not redirect non-navigation requests", () => {
    expect(
      getCanonicalHostRedirect({
        requestUrl: "https://www.bestmemories.tours/api/trpc/booking.submit",
        method: "POST",
        canonicalOrigin,
      }),
    ).toBeNull();
  });
});