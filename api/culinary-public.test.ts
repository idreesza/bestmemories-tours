import { describe, expect, it } from "vitest";
import { toPublicCulinaryExperience } from "./culinary-public";

describe("public culinary projection", () => {
  it("removes supplier names and precise venue locations", () => {
    const publicExperience = toPublicCulinaryExperience({
      id: 7,
      slug: "supplier-specific-slug",
      name: "Dinner at Supplier Name",
      description: "Supplier Name is at 12 Exact Street.",
      image: "/images/culinary/example.png",
      city: "Amman",
      dishName: "Mansaf",
      dishCategory: "Main Course",
      originCountry: "Jordan",
      restaurantName: "Supplier Name",
      restaurantRating: 4.9,
      reviewCount: 100,
      priceRange: "$$",
      address: "12 Exact Street, Amman",
      latitude: 31.9,
      longitude: 35.9,
      relatedTourId: null,
      createdAt: new Date(),
    });

    expect(publicExperience).toEqual(expect.objectContaining({
      slug: "culinary-7",
      name: "Mansaf experience in Amman",
    }));
    expect(JSON.stringify(publicExperience)).not.toContain("Supplier Name");
    expect(JSON.stringify(publicExperience)).not.toContain("Exact Street");
    expect(publicExperience).not.toHaveProperty("restaurantName");
    expect(publicExperience).not.toHaveProperty("latitude");
  });
});