import { eq } from "drizzle-orm";
import * as schema from "@db/schema";
import type { InsertUser } from "@db/schema";
import { getDb } from "./connection";
import { env } from "../lib/env";

export async function findUserByUnionId(unionId: string) {
  const rows = await getDb()
    .select()
    .from(schema.users)
    .where(eq(schema.users.unionId, unionId))
    .limit(1);
  return rows.at(0);
}

export async function findOrCreateUserFromClerkClaims(data: {
  unionId: string;
  email: string | null;
  firstName: string | null;
  lastName: string | null;
}) {
  const existing = await findUserByUnionId(data.unionId);
  if (existing) return existing;

  const name =
    [data.firstName, data.lastName].filter(Boolean).join(" ") ||
    data.email ||
    null;
  const values: InsertUser = {
    unionId: data.unionId,
    name,
    email: data.email,
    ...(data.unionId === env.ownerUnionId ? { role: "admin" } : {}),
  };

  const inserted = await getDb()
    .insert(schema.users)
    .values(values)
    .onConflictDoNothing({ target: schema.users.unionId })
    .returning();

  return inserted[0] ?? (await findUserByUnionId(data.unionId));
}
