import { desc } from "drizzle-orm";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { culinaryExperiences } from "@db/schema";
import { culinarySeedData } from "@db/culinary-seed";
import { toPublicCulinaryExperience } from "./culinary-public";

let seeded = false;

async function ensureSeeded() {
  if (seeded) return;
  const db = getDb();
  const existing = await db
    .select({ id: culinaryExperiences.id })
    .from(culinaryExperiences)
    .limit(1);
  if (existing.length === 0) {
    await db
      .insert(culinaryExperiences)
      .values(culinarySeedData)
      .onConflictDoNothing({ target: culinaryExperiences.slug });
  }
  seeded = true;
}

export const culinaryRouter = createRouter({
  list: publicQuery.query(async () => {
    await ensureSeeded();
    const db = getDb();
    const experiences = await db
      .select()
      .from(culinaryExperiences)
      .orderBy(desc(culinaryExperiences.restaurantRating));
    return experiences.map(toPublicCulinaryExperience);
  }),
});
