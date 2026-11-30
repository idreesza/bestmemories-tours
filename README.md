# Best Memories Tours

Multilingual tourism website for Jordan tours and travel planning.

## Architecture

- React, TypeScript and Vite build the browser application.
- `npm run build` prerenders all public routes to `dist/public`, including all seven locales (English, Arabic, French, Spanish, Chinese, Italian and Portuguese), per-page SEO metadata, sitemap and a 404 page.
- Vercel serves the static output and two serverless endpoints: `api/send.ts` for public form email and `api/payments/[action].ts` for the Network International / Mastercard hosted deposit flow.
- Public booking, quote, custom-tour and contact submissions are emailed through Resend; no application database is used.

## Local development

```sh
npm ci
npm run dev
```

## Production build

```sh
npm run build
```

Vercel settings are in `vercel.json`. Configure the environment variables below in Vercel:

- Forms: `RESEND_API_KEY`, `NOTIFY_TO`, `NOTIFY_FROM`; optionally `NOTIFY_CC`.
- Payments: `MPGS_GATEWAY_URL`, `MPGS_MERCHANT_ID`, `MPGS_API_USERNAME`, `MPGS_API_PASSWORD`, `MPGS_API_VERSION`, and `PAYMENT_CURRENCY=USD`.
- Optional canonical origin for payment return URLs: `SITE_URL=https://bestmemories.tours`.
