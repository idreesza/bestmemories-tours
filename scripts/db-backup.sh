#!/usr/bin/env bash
# Export the complete PostgreSQL schema and data without echoing credentials.
set -euo pipefail
umask 077

die() { printf 'Database backup failed: %s\n' "$*" >&2; exit 1; }
command -v pg_dump >/dev/null 2>&1 || die "pg_dump is not installed or is not on PATH."

output="${1:-backup-$(date -u +%Y%m%dT%H%M%SZ).sql}"
[[ "$output" != -* ]] || die "output path must not start with a dash."
[[ ! -e "$output" ]] || die "refusing to overwrite existing file: $output"

if [[ -n "${DATABASE_URL:-}" ]]; then
  db_args=(--dbname="$DATABASE_URL")
elif [[ -n "${PGHOST:-}" && -n "${PGDATABASE:-}" && -n "${PGUSER:-}" ]]; then
  db_args=()
else
  die "set DATABASE_URL or PGHOST, PGDATABASE, and PGUSER (PGPORT/PGPASSWORD/PGSSLMODE are optional)."
fi

tmp="${output}.tmp.$$"
trap 'rm -f "$tmp"' EXIT
pg_dump "${db_args[@]}" --format=plain --no-owner --no-privileges --file="$tmp"
mv "$tmp" "$output"
trap - EXIT
printf 'Database backup written to %s\n' "$output"