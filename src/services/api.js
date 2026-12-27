export const API_ENDPOINTS = {
  products: "/api/products",
};

export async function fetchJson(url, { signal } = {}) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Ошибка сервера (${response.status})`);
  return response.json();
}

export const getProducts = (options) => fetchJson(API_ENDPOINTS.products, options);
