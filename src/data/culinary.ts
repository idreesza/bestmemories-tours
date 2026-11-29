import { culinarySeedData } from '../../api/culinary-seed';

export const publicCulinaryExperiences = culinarySeedData
  .map((experience, index) => ({
    id: index + 1,
    slug: `culinary-${index + 1}`,
    name: `${experience.dishName} experience in ${experience.city}`,
    description: `Enjoy ${experience.dishName}, a ${experience.dishCategory.toLowerCase()} with ${experience.originCountry} roots, at a carefully selected local venue in ${experience.city}. Venue details are shared after your inquiry.`,
    image: experience.image,
    city: experience.city,
    dishName: experience.dishName,
    dishCategory: experience.dishCategory,
    originCountry: experience.originCountry,
    priceRange: experience.priceRange,
    relatedTourId: experience.relatedTourId ?? null,
  }));
