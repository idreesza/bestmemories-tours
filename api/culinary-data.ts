// Static culinary catalogue (previously stored in the database).
export interface CulinaryExperience {
  id: number;
  slug: string;
  name: string;
  description: string;
  image: string;
  city: string;
  dishName: string;
  dishCategory: string;
  originCountry: string;
  restaurantName: string;
  restaurantRating: number;
  reviewCount: number;
  priceRange: string;
  address: string;
  latitude: number | null;
  longitude: number | null;
  relatedTourId: string | null;
  createdAt: Date;
}

export type InsertCulinaryExperience = Omit<
  CulinaryExperience,
  "id" | "reviewCount" | "latitude" | "longitude" | "relatedTourId" | "createdAt"
> &
  Partial<Pick<CulinaryExperience, "reviewCount" | "latitude" | "longitude" | "relatedTourId">>;
