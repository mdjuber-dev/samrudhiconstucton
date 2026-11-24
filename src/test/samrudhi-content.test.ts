import { describe, expect, it } from "vitest";

import { HERO_SLIDE_INTERVAL_MS, PACKAGES, SPECIFICATION_CATEGORIES } from "@/lib/samrudhi-content";

describe("Samrudhi package placeholders", () => {
  it("keeps the four requested package names and leaves every rate unconfirmed", () => {
    expect(PACKAGES.map((item) => item.name)).toEqual(["Basic", "Premium", "Elite", "Luxury"]);
    expect(PACKAGES.every((item) => item.pricePerSqFt === null)).toBe(true);
  });

  it("lists all eleven requested specification categories without material claims", () => {
    expect(SPECIFICATION_CATEGORIES).toEqual([
      "Design and Development",
      "Structure",
      "Kitchen",
      "Bathroom",
      "Plumbing",
      "Doors and Windows",
      "Painting",
      "Flooring",
      "Electrical",
      "Elevation Cost",
      "Miscellaneous",
    ]);
  });
});

describe("Samrudhi hero slideshow", () => {
  it("advances automatically every 4.5 seconds", () => {
    expect(HERO_SLIDE_INTERVAL_MS).toBe(4500);
  });
});