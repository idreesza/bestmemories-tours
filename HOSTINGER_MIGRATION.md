# Hostinger migration runbook

## Hosting decision and prerequisites

This is a Node.js server application, not a static site: the Hono/tRPC API,
PostgreSQL access, session signing, optional OIDC authentication, and Resend calls run
at request time. **Hostinger static hosting or shared hosting that only serves
files cannot run it.** Select a Hostinger plan with managed Node.js support
that can run a persistent process and configure environment variables, or a
Hostinger VPS. Confirm that the plan supports Node **20.19+** (Node 20 LTS),
outbound HTTPS, reverse-proxy configuration, persistent environment variables,
and a PostgreSQL database reachable over TLS. If those are unavailable, the
plan is a blocker; use a VPS or another Node-capable host.

Before migration, obtain:

- Node 20.19+ and npm 10+; PostgreSQL client tools (`pg_dump`, `psql`) on the
  operator workstation or server used for migration.
- A managed PostgreSQL instance (Hostinger if available, or external) with a
  dedicated least-privilege application role, database, TLS enabled, backups,
  connection host/port, and IP/network access from the app.
- If account sign-in is needed, an OIDC provider usable from Hostinger. Replit
  Auth settings are retained for the current deployment, but Replit connector
  credentials are not portable. To disable sign-in, omit `OIDC_CLIENT_ID` and
  `REPL_ID`. To enable it, register `https://YOUR_DOMAIN/api/oauth/callback`
  (and the staging equivalent) at the chosen provider.
- A Resend account/API key and verified `bestmemories.tours` sending domain.
  Add the Resend DNS records exactly as Resend shows (typically SPF/DKIM; do
  not invent or replace existing SPF records).
- Repository access, a protected production environment, an offsite encrypted
  database backup location, and a maintenance/contact owner.

## Application commands and deployment shape

Use a clean release directory and do not copy `.env` into source control or an
image:

```sh
npm ci
npm run check
npm test
npm run build
npm start
```

`npm start` sets `NODE_ENV=production` if it was not already set and listens
on `PORT` (default `3000`). Put Nginx/Hostinger's reverse proxy in front of it
and proxy the full site, including `/api/*`, to `127.0.0.1:3000`. Run it under
systemd or another supervisor on a VPS so it restarts after failures/reboots.
The supplied Dockerfile is portable Node 20 Alpine, contains no Replit
proxy/mirror setting or `.env`, and runs the final process as the unprivileged
`node` user with root-owned read-only application files. It exposes 3000.

For Hostinger's managed Node.js deployment form, use `scripts/start-production.mjs`
as the entry file. Do not use `dist/index.js`; the production server bundle is
generated as `dist/boot.js` and the startup script imports it after the build.

## Environment inventory

Set values in the host's secret/environment manager, never in committed files
or build arguments.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NODE_ENV` | production | Enables production server/static serving. |
| `PORT` | host-dependent | Internal Node listener; default is 3000. |
| `PUBLIC_APP_URL` | yes, production | Exact public HTTPS origin, without a path; used for OIDC callbacks. |
| `CANONICAL_ORIGIN` | optional alias | Must be the same origin if set with `PUBLIC_APP_URL`. |
| `TRUST_PROXY_HEADERS` | no (default false) | Set `true` only for an explicitly trusted proxy; production callbacks still use `PUBLIC_APP_URL`. |
| `DATABASE_URL` | yes | TLS PostgreSQL connection URL. |
| `SESSION_SECRET` | yes | Long, random private JWT signing secret; preserve it during cutover to retain sessions. |
| `OIDC_ISSUER_URL` | optional | OIDC issuer/discovery URL when sign-in is enabled. |
| `OIDC_CLIENT_ID` | optional | Registered OIDC client ID; omit to disable sign-in. |
| `OWNER_UNION_ID` | optional | OIDC subject that is an administrator. |
| `RESEND_API_KEY` | yes for email | Resend API credential. |
| `REPL_ID`, `ISSUER_URL` | Replit only | Existing Replit Auth compatibility fallback. |

The email module first uses `RESEND_API_KEY`; its Replit connector fallback is
only for the present Replit deployment. Do not set Replit connector identity
variables on Hostinger. `.env.example` contains names and placeholders only.

### Origin and reverse-proxy security

Production startup validates and requires `PUBLIC_APP_URL` (or the compatible
`CANONICAL_ORIGIN`) as an absolute HTTPS origin with no credentials, path,
query, or fragment. OIDC callbacks always use that configured origin in
production; they do not derive an origin from request headers. This prevents
host-header and forwarded-header redirect attacks. Set it to the one public
canonical hostname registered with the OIDC provider.

`TRUST_PROXY_HEADERS` is `false` by default. It is only useful for local or
non-production proxy development. If it is enabled, configure the reverse
proxy to remove all client-provided `X-Forwarded-Host` and
`X-Forwarded-Proto` headers, then set its own values. Firewall the Node port:
on a VPS, bind it to loopback or restrict port 3000 to the local proxy/security
group; expose only ports 80/443 publicly. Do not enable header trust merely
because a proxy exists. Replit/local development remains functional without
the production origin setting; use trusted forwarding only when the local
proxy is controlled.

## Files and storage

Build output is `dist/` and is generated per release. Static assets are served
from `dist/public`; source assets under `public/` (including any videos) must
be present at build time. The app does not write user uploads or application
files locally; database data is the persistent application state. Room images
may be remote URLs. Do not rely on container/VPS ephemeral disk for database
backups or future uploaded media.

## Portability audit

The browser tRPC client already uses the relative `/api/trpc` path, so it
follows the public Hostinger domain rather than a development hostname; its
server-router import is TypeScript-only. The server's former startup
`localhost` message was changed to a host-neutral port message. The remaining
`localhost`/`127.0.0.1` checks are intentional cookie settings for local HTTP
development, not a production endpoint. No `/home/runner/workspace` paths or
Replit development domains are used in application runtime paths.

The Replit-specific OIDC file and Resend connector fallback remain to avoid
breaking the active Replit deployment. Portable `OIDC_*` values take precedence
when sign-in is enabled; omitting both client ID variables disables sign-in.
`RESEND_API_KEY` is required for Hostinger email delivery. The Dockerfile no
longer has Replit network proxy, registry, or environment-file assumptions.
OIDC callback construction requires the validated configured production origin
and only considers forwarded headers when `TRUST_PROXY_HEADERS=true`.

## Database export and restore

The versioned scripts export schema and data as plain SQL, omit ownership and
privilege statements, use `DATABASE_URL` or normal libpq variables
(`PGHOST`, `PGDATABASE`, `PGUSER`, optionally `PGPORT`, `PGPASSWORD`,
`PGSSLMODE`), do not print credentials, and fail explicitly when the needed
PostgreSQL client is absent.

```sh
chmod 700 scripts/db-backup.sh scripts/db-restore.sh
DATABASE_URL='…' scripts/db-backup.sh backups/pre-cutover.sql
DATABASE_URL='…' scripts/db-restore.sh backups/pre-cutover.sql
```

Restore only into an empty, correctly provisioned target database; `psql`
stops on the first error and uses one transaction. Verify the dump is
encrypted at rest and stored off-host. Test restoration in staging before
production. Run `npm run db:migrate` after restore when the target needs
unapplied committed migrations; do not use `db:push` as an unreviewed
production substitute.

### Empty database baseline

For a newly provisioned empty Hostinger PostgreSQL database, run
`npm run db:migrate` before starting the application. Migration
`0000_baseline.sql` creates the complete pre-booking application schema with
only `CREATE ... IF NOT EXISTS` / duplicate-safe type statements; `0001` and
`0002` then add the booking and managed-booking safety fields. This ordering
also makes an older restored database upgrade-safe: the baseline does not drop
or rewrite existing tables, and later migrations only add missing columns,
types, enum values, and indexes. Do not apply these migrations to production
without first restoring and rehearsing the exact backup in staging.

## Preflight and staging checklist

- [ ] Confirm the selected Hostinger product supports persistent Node.js;
      otherwise stop before DNS changes.
- [ ] Pin Node 20.19+ / npm 10+, run `npm ci`, `npm run check`, `npm test`,
      and `npm run build` from a clean checkout.
- [ ] Provision staging PostgreSQL with TLS and a restricted app role.
- [ ] Create and checksum an encrypted source backup; restore it to staging.
- [ ] Set staging variables, including distinct OIDC redirect URI and Resend
      settings appropriate for non-production testing.
- [ ] Set the exact production/staging `PUBLIC_APP_URL`; ensure it matches the
      registered OIDC callback origin. Keep `TRUST_PROXY_HEADERS=false`
      unless the proxy-header stripping and port firewall controls above are
      verified.
- [ ] Deploy staging behind HTTPS; run `npm start`.
- [ ] Verify public/prerendered pages, `/api/trpc`, database reads/writes,
      login/callback, session cookie behavior, contact and booking submission,
      and delivery to approved test mailboxes.
- [ ] Confirm no secrets appear in logs, image layers, repository, or shell
      history; confirm backup restore and a return-to-old-host rehearsal.

## DNS, TLS, and cutover

1. Lower DNS TTL 24–48 hours before the change. Record current A/AAAA/CNAME,
   MX, TXT, and CAA records.
2. Configure the production domain in Hostinger and issue a certificate
   (Hostinger SSL/Let's Encrypt). Force HTTP to HTTPS. Enable HSTS only after
   HTTPS is proven. Ensure the certificate covers the apex and `www` if used.
3. Create the provider-required A/AAAA records to the VPS IP, or the CNAME
   specified by Node hosting. Choose and redirect one canonical `www`/apex
   hostname; do not alter MX or Resend SPF/DKIM records.
4. Perform a final backup, pause or otherwise account for writes during the
   final data sync, restore the final dump, run reviewed migrations, deploy,
   and health-check using the Hostinger hostname before public DNS changes.
5. Switch the web DNS records. Keep the prior Replit deployment/database
   intact and read-only/available during the observation window.

## Production verification and monitoring

After propagation, verify HTTPS certificate/redirects, canonical pages,
static media, every important API operation, OIDC login/logout/session
cookies, booking/contact persistence, and Resend delivery. Inspect the
database row counts against the final export and confirm the error path does
not expose sensitive values. Check SEO artifacts (`/robots.txt`,
`/sitemap.xml`) without changing completed copy.

Monitor uptime/HTTPS expiry, process restarts and memory/CPU/disk, reverse
proxy 4xx/5xx and latency, database connections/storage/backup success, OIDC
callback failures, and Resend bounces/errors. Configure alerts to the
operations owner and retain application/proxy logs according to policy.

## Rollback checklist

- [ ] Declare rollback, stop new writes on the new deployment, and preserve
      its logs plus a timestamped backup.
- [ ] Point web DNS/reverse proxy back to the known-good old deployment;
      account for DNS TTL.
- [ ] Restore/re-enable the old database only after deciding how to reconcile
      writes made after the final export—never silently discard bookings.
- [ ] Re-check TLS, login, booking/contact APIs, email, and critical pages on
      the old endpoint.
- [ ] Communicate status, keep the failed environment for investigation, then
      reconcile data and schedule a new staging-tested cutover.