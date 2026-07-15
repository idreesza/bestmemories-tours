---
name: Local Lighthouse audits
description: How to run PageSpeed-style audits locally when the PSI API is quota-blocked
---
Run Lighthouse locally against the production build instead of the PSI API (which 429s on quota):
- `CHROME_PATH=$(which chromium) npx lighthouse <url> --form-factor=mobile --chrome-flags="--headless=new --no-sandbox --disable-gpu --disable-dev-shm-usage" --output=json`
- Serve the prod build on a spare port: `PORT=5001 NODE_ENV=production timeout 100 node dist/boot.js &` (workflow keeps 5000).
**Why:** dev-server audits are misleading (no minification/caching); PSI quota is unreliable. Local perf numbers are still CPU-throttled by the container — trust a11y/BP/SEO scores locally, verify performance on the deployed URL.
**How to apply:** whenever asked to check or improve PageSpeed scores.
