import { createRouter, publicQuery } from "./middleware";
import { culinarySeedData } from "./culinary-seed";
import { toPublicCulinaryExperience } from "./culinary-public";
import type { CulinaryExperience } from "./culinary-data";

const experiences: CulinaryExperience[] = culinarySeedData
  .map((experience, index) => ({
    reviewCount: 0,
    latitude: null,
    longitude: null,
    relatedTourId: null,
    createdAt: new Date(0),
    ...experience,
    id: index + 1,
  }))
  .sort((a, b) => b.restaurantRating - a.restaurantRating);

export const culinaryRouter = createRouter({
  list: publicQuery.query(() => experiences.map(toPublicCulinaryExperience)),
});
