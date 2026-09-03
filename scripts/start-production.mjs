// Set production mode before importing the server, whose startup is
// intentionally conditional on NODE_ENV.
process.env.NODE_ENV ??= "production";

await import("../dist/boot.js");