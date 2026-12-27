import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { useNotification } from "../contexts/NotificationContext";
import { useFavorites } from "../contexts/FavoritesContext";
import useFetch from "../hooks/useFetch";
import useDebounce from "../hooks/useDebounce";
import { API_ENDPOINTS } from "../services/api";
import ProductFilters from "../components/product/ProductFilters";
import ProductList from "../components/product/ProductList";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";
import EmptyState from "../components/common/EmptyState";
import { filterAndSortProducts } from "../utils/products";

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: products, loading, error, refetch } = useFetch(API_ENDPOINTS.products);
  const { addToCart } = useCart();
  const { showToast } = useNotification();
  const { toggleFavorite, isFavorite } = useFavorites();

  const query = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const sort = searchParams.get("sort") || "popular";
  const [searchInput, setSearchInput] = useState(query);
  const debouncedSearch = useDebounce(searchInput, 500);

  useEffect(() => {
    setSearchInput(query);
  }, [query]);

  useEffect(() => {
    if (debouncedSearch === query) return;

    const nextParams = new URLSearchParams(searchParams);
    if (debouncedSearch.trim()) {
      nextParams.set("search", debouncedSearch.trim());
    } else {
      nextParams.delete("search");
    }

    setSearchParams(nextParams, { replace: true });
  }, [debouncedSearch, query, searchParams, setSearchParams]);

  const updateUrlParameter = useCallback((name, value) => {
    setSearchParams((currentParams) => {
      const nextParams = new URLSearchParams(currentParams);
      if (value) nextParams.set(name, value);
      else nextParams.delete(name);
      return nextParams;
    });
  }, [setSearchParams]);

  const categories = useMemo(() => {
    const allCategories = (products || []).map((product) => product.category);
    return [...new Set(allCategories)].sort();
  }, [products]);

  const visibleProducts = useMemo(() => {
    return filterAndSortProducts(products || [], debouncedSearch, category, sort);
  }, [products, debouncedSearch, category, sort]);

  const addProduct = useCallback((product) => {
    addToCart(product);
    showToast(`${product.name} добавлен в корзину`);
  }, [addToCart, showToast]);

  const toggleProductFavorite = useCallback((product) => {
    toggleFavorite(product);
    showToast(`${product.name} обновлён в избранном`);
  }, [toggleFavorite, showToast]);

  const changeCategory = useCallback((value) => {
    updateUrlParameter("category", value);
  }, [updateUrlParameter]);

  const changeSort = useCallback((value) => {
    updateUrlParameter("sort", value === "popular" ? "" : value);
  }, [updateUrlParameter]);

  return (
    <section className="catalog page">
      <div className="catalog-head">
        <div>
          <p className="label">Каталог товаров</p>
          <h1>Популярные товары</h1>
        </div>
      </div>

      <ProductFilters
        search={searchInput}
        onSearchChange={setSearchInput}
        category={category}
        onCategoryChange={changeCategory}
        sort={sort}
        onSortChange={changeSort}
        categories={categories}
      />

      {loading && <Loader label="Загружаем товары..." />}
      {!loading && error && (
        <ErrorMessage message={`Не удалось загрузить каталог. ${error}`} onRetry={refetch} />
      )}
      {!loading && !error && visibleProducts.length > 0 && (
        <>
          <p className="filter-hint">Найдено товаров: {visibleProducts.length}</p>
          <ProductList
            products={visibleProducts}
            isFavorite={isFavorite}
            onToggleFavorite={toggleProductFavorite}
            onAddToCart={addProduct}
          />
        </>
      )}
      {!loading && !error && visibleProducts.length === 0 && (
        <EmptyState message="Товары не найдены. Попробуйте изменить поиск или фильтры." />
      )}
    </section>
  );
}
