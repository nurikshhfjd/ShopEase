import { describe, expect, it } from "vitest";
import { filterAndSortProducts } from "../utils/products";

const products = [
  { id: 1, name: "Ноутбук Air", category: "Техника", price: 429990, rating: 4.8 },
  { id: 2, name: "Футболка", category: "Одежда", price: 12990, rating: 4.2 },
  { id: 3, name: "Наушники", category: "Техника", price: 49990, rating: 4.6 },
];

describe("filterAndSortProducts", () => {
  it("filters by a case-insensitive search and category", () => {
    expect(filterAndSortProducts(products, "НОУТ", "Техника").map((item) => item.id)).toEqual([1]);
  });

  it("sorts the filtered products by ascending price", () => {
    expect(filterAndSortProducts(products, "", "", "price-asc").map((item) => item.id)).toEqual([2, 3, 1]);
  });

  it("returns an empty list when no product matches", () => {
    expect(filterAndSortProducts(products, "карандаш")).toEqual([]);
  });
});
