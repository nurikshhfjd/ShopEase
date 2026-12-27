export function filterAndSortProducts(products, search = "", category = "", sort = "popular") {
  const normalizedSearch = search.trim().toLocaleLowerCase("ru");
  const result = products.filter((product) => {
    const matchesCategory = !category || product.category === category;
    const matchesSearch = product.name.toLocaleLowerCase("ru").includes(normalizedSearch);
    return matchesCategory && matchesSearch;
  });

  if (sort === "price-asc") return result.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") return result.sort((a, b) => b.price - a.price);
  if (sort === "name") return result.sort((a, b) => a.name.localeCompare(b.name, "ru"));
  return result.sort((a, b) => b.rating - a.rating);
}
