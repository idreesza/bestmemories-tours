#!/usr/bin/env bash
# Restore a complete plain-SQL PostgreSQL dump into an empty target database.
set -euo pipefail

die() { printf 'Database restore failed: %s\n' "$*" >&2; exit 1; }
command -v psql >/dev/null 2>&1 || die "psql is not installed or is not on PATH."

input="${1:-}"
[[ -n "$input" ]] || die "usage: DATABASE_URL=... $0 PATH_TO_BACKUP.sql"
[[ -f "$input" && -r "$input" ]] || die "backup file is missing or unreadable: $input"

if [[ -n "${DATABASE_URL:-}" ]]; then
  db_args=(--dbname="$DATABASE_URL")
elif [[ -n "${PGHOST:-}" && -n "${PGDATABASE:-}" && -n "${PGUSER:-}" ]]; then
  db_args=()
else
  die "set DATABASE_URL or PGHOST, PGDATABASE, and PGUSER (PGPORT/PGPASSWORD/PGSSLMODE are optional)."
fi

psql "${db_args[@]}" --set=ON_ERROR_STOP=1 --single-transaction --file="$input"
printf 'Database restore completed from %s\n' "$input"