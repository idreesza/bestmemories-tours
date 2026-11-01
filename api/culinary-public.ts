import type { CulinaryExperience } from "./culinary-data";

/**
 * Customer-facing culinary data intentionally excludes venue-identifying
 * information. The database retains supplier names and precise locations for
 * staff operations, but public clients only receive an experience summary.
 */
export interface PublicCulinaryExperience {
  id: number;
  slug: string;
  name: string;
  description: string;
  image: string;
  city: string;
  dishName: string;
  dishCategory: string;
  originCountry: string;
  priceRange: string;
  relatedTourId: string | null;
}

export function toPublicCulinaryExperience(
  experience: CulinaryExperience,
): PublicCulinaryExperience {
  return {
    id: experience.id,
    slug: `culinary-${experience.id}`,
    name: `${experience.dishName} experience in ${experience.city}`,
    description: `Enjoy ${experience.dishName}, a ${experience.dishCategory.toLowerCase()} with ${experience.originCountry} roots, at a carefully selected local venue in ${experience.city}. Venue details are shared after your inquiry.`,
    image: experience.image,
    city: experience.city,
    dishName: experience.dishName,
    dishCategory: experience.dishCategory,
    originCountry: experience.originCountry,
    priceRange: experience.priceRange,
    relatedTourId: experience.relatedTourId,
  };
}