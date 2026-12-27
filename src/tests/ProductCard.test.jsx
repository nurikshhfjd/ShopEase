import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import ProductCard from "../components/product/ProductCard";

const product = {
  id: 1,
  name: "Ноутбук Air",
  category: "Техника",
  price: 429990,
  rating: 4.8,
  image: "/images/laptop.jpg",
  description: "Лёгкий ноутбук для работы и учёбы.",
};

function renderCard(props = {}) {
  return render(
    <MemoryRouter>
      <ProductCard product={product} favorite={false} onToggleFavorite={vi.fn()} onAddToCart={vi.fn()} {...props} />
    </MemoryRouter>,
  );
}

describe("ProductCard", () => {
  it("shows the product information and detail link", () => {
    renderCard();
    expect(screen.getByRole("heading", { name: product.name })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Подробнее" })).toHaveAttribute("href", "/products/1");
  });

  it("adds the product to the cart", async () => {
    const user = userEvent.setup();
    const onAddToCart = vi.fn();
    renderCard({ onAddToCart });
    await user.click(screen.getByRole("button", { name: "В корзину" }));
    expect(onAddToCart).toHaveBeenCalledWith(product);
  });

  it("lets the shopper save the product to favourites", async () => {
    const user = userEvent.setup();
    const onToggleFavorite = vi.fn();
    renderCard({ onToggleFavorite });
    await user.click(screen.getByRole("button", { name: `Добавить ${product.name} в избранное` }));
    expect(onToggleFavorite).toHaveBeenCalledWith(product);
  });
});
