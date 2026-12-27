import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Link, MemoryRouter, Route, Routes } from "react-router-dom";
import CatalogPage from "../pages/CatalogPage";
import ProductPage from "../pages/ProductPage";
import CartPage from "../pages/CartPage";
import RegisterForm from "../components/RegisterForm";
import LoginPage from "../pages/LoginPage";
import CheckoutPage from "../pages/CheckoutPage";
import ProtectedRoute from "../components/ProtectedRoute";
import { AuthProvider } from "../contexts/AuthContext";
import { CartProvider } from "../contexts/CartContext";
import { FavoritesProvider } from "../contexts/FavoritesContext";
import { NotificationProvider } from "../contexts/NotificationContext";

const products = [{ id: 1, name: "Ноутбук Air", category: "Техника", price: 429990, rating: 4.9, image: "/images/laptop.jpg", description: "Тестовое описание ноутбука." }, { id: 2, name: "Наушники", category: "Техника", price: 39990, rating: 4.7, image: "/images/headphones.jpg", description: "Тестовое описание наушников." }];
const fetchProducts = () => vi.fn(async (url) => {
  const id = new URL(url, "http://localhost").pathname.match(/\/api\/products\/(\d+)/)?.[1];
  const result = id ? products.find((product) => String(product.id) === id) : products;
  return { ok: Boolean(result), status: result ? 200 : 404, json: async () => result || { message: "Product not found" } };
});

function TestRoutes() {
  return <><nav><Link to="/products">Каталог тест</Link><Link to="/cart">Корзина тест</Link></nav><Routes>
    <Route path="/products" element={<CatalogPage />} />
    <Route path="/products/:id" element={<ProductPage />} />
    <Route path="/cart" element={<CartPage />} />
    <Route path="/register" element={<RegisterForm />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/checkout" element={<CheckoutPage />} />
    <Route element={<ProtectedRoute />}><Route path="/profile" element={<h1>Защищённый профиль</h1>} /></Route>
  </Routes></>;
}

function renderStore(path = "/products") {
  return render(<MemoryRouter initialEntries={[path]}><AuthProvider><CartProvider><FavoritesProvider><NotificationProvider><TestRoutes /></NotificationProvider></FavoritesProvider></CartProvider></AuthProvider></MemoryRouter>);
}

beforeEach(() => { localStorage.clear(); sessionStorage.clear(); vi.stubGlobal("fetch", fetchProducts()); });
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe("Online Store user flows", () => {
  it("opens the products catalog and displays API products", async () => {
    renderStore();
    expect(await screen.findByRole("heading", { name: "Популярные товары" })).toBeInTheDocument();
    expect(await screen.findByText("Ноутбук Air")).toBeInTheDocument();
    expect(screen.getByText("Наушники")).toBeInTheDocument();
  });

  it("searches products after the debounce delay", async () => {
    const user = userEvent.setup();
    renderStore();
    await screen.findByText("Ноутбук Air");
    await user.type(screen.getByPlaceholderText("Найти товар..."), "Наушники");
    await waitFor(() => expect(screen.queryByText("Ноутбук Air")).not.toBeInTheDocument(), { timeout: 2000 });
    expect(screen.getByText("Наушники")).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("opens a product detail page from the catalog", async () => {
    const user = userEvent.setup();
    renderStore();
    await screen.findByText("Ноутбук Air");
    await user.click(screen.getAllByRole("link", { name: "Подробнее" })[0]);
    expect(await screen.findByRole("heading", { name: "Ноутбук Air" })).toBeInTheDocument();
    expect(screen.getByText("Тестовое описание ноутбука.")).toBeInTheDocument();
  });

  it("adds a product to the cart and removes it", async () => {
    const user = userEvent.setup();
    renderStore();
    await screen.findByText("Ноутбук Air");
    await user.click(screen.getAllByRole("button", { name: "В корзину" })[0]);
    await user.click(screen.getByRole("link", { name: "Корзина тест" }));
    expect(await screen.findByRole("heading", { name: "Корзина" })).toBeInTheDocument();
    expect(screen.getByText("Ноутбук Air")).toBeInTheDocument();
    expect(screen.getByText((text, element) => element.tagName === "SMALL" && text === "429 990 ₸")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Удалить Ноутбук Air" }));
    expect(await screen.findByText("Корзина пока пуста")).toBeInTheDocument();
  });

  it("registers a user with validated controlled fields", async () => {
    const user = userEvent.setup();
    renderStore("/register");
    await user.type(screen.getByLabelText(/Имя/), "Алия Сейтова");
    await user.type(screen.getByLabelText(/Email/), "aliya@example.com");
    await user.type(screen.getByLabelText(/Пароль/), "secret123");
    await user.type(screen.getByLabelText(/Возраст/), "20");
    await user.selectOptions(screen.getByLabelText(/Страна/), "Казахстан");
    await user.click(screen.getByRole("radio", { name: "Женский" }));
    await user.click(screen.getByRole("checkbox", { name: "Одежда" }));
    await user.click(screen.getByRole("button", { name: /Создать аккаунт/ }));
    expect(await screen.findByText("Форма успешно отправлена")).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem("shop-user")).email).toBe("aliya@example.com");
    expect(JSON.parse(localStorage.getItem("shop-user")).categories).toEqual(["Одежда"]);
  });

  it("shows registration errors on blur and resets entered values", async () => {
    const user = userEvent.setup();
    renderStore("/register");
    const nameField = screen.getByLabelText(/Имя/);
    await user.click(nameField);
    await user.tab();
    expect(await screen.findByText("Введите имя.")).toBeInTheDocument();
    await user.type(nameField, "Алия");
    expect(screen.queryByText("Введите имя.")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Сбросить" }));
    expect(nameField).toHaveValue("");
    expect(screen.getByRole("button", { name: /Создать аккаунт/ })).toBeDisabled();
  });

  it("shows sign-in validation after blur and clears the error when edited", async () => {
    const user = userEvent.setup();
    renderStore("/login");
    const emailField = screen.getByLabelText("Email");
    await user.click(emailField);
    await user.tab();
    expect(await screen.findByText("Введите корректный email.")).toBeInTheDocument();
    await user.type(emailField, "buyer@example.com");
    expect(screen.queryByText("Введите корректный email.")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Войти" })).toBeDisabled();
  });

  it("validates checkout fields on blur and resets the delivery form", async () => {
    const user = userEvent.setup();
    localStorage.setItem("cart", JSON.stringify([{ ...products[0], quantity: 1 }]));
    renderStore("/checkout");
    const nameField = screen.getByLabelText("Имя");
    await user.click(nameField);
    await user.tab();
    expect(await screen.findByText("Введите имя")).toBeInTheDocument();
    await user.type(nameField, "Алия");
    expect(screen.queryByText("Введите имя")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Подтвердить заказ" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Сбросить" }));
    expect(nameField).toHaveValue("");
  });

  it("redirects a guest to login and returns after signing in", async () => {
    const user = userEvent.setup();
    localStorage.setItem("shop-accounts", JSON.stringify([{
      email: "buyer@example.com",
      password: "secret123",
      name: "Buyer",
      role: "Покупатель",
    }]));
    renderStore("/profile");
    await screen.findByRole("heading", { name: "Вход в аккаунт" });
    await user.type(screen.getByLabelText("Email"), "buyer@example.com");
    await user.type(screen.getByLabelText("Пароль"), "secret123");
    await user.click(screen.getByRole("button", { name: "Войти" }));
    expect(await screen.findByRole("heading", { name: "Защищённый профиль" })).toBeInTheDocument();
  });

  it("does not sign in an email that has not been registered", async () => {
    const user = userEvent.setup();
    renderStore("/login");
    await user.type(screen.getByLabelText("Email"), "unknown@example.com");
    await user.type(screen.getByLabelText("Пароль"), "secret123");
    await user.click(screen.getByRole("button", { name: "Войти" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("не зарегистрирован");
    expect(localStorage.getItem("shop-user")).toBeNull();
    expect(sessionStorage.getItem("shop-user")).toBeNull();
  });
});
