import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext(null);

function readSavedFavorites() {
  try {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  } catch {
    return [];
  }
}

export function FavoritesProvider({ children }) {
  const [favoriteItems, setFavoriteItems] = useState(readSavedFavorites);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favoriteItems));
  }, [favoriteItems]);

  function isFavorite(productId) {
    return favoriteItems.some((item) => item.id === productId);
  }

  function addToFavorites(product) {
    setFavoriteItems((currentItems) => {
      const alreadySaved = currentItems.some((item) => item.id === product.id);
      if (alreadySaved) return currentItems;
      return [...currentItems, product];
    });
  }

  function removeFromFavorites(productId) {
    setFavoriteItems((currentItems) => currentItems.filter((item) => item.id !== productId));
  }

  function toggleFavorite(product) {
    setFavoriteItems((currentItems) => {
      const alreadySaved = currentItems.some((item) => item.id === product.id);
      if (alreadySaved) {
        return currentItems.filter((item) => item.id !== product.id);
      }
      return [...currentItems, product];
    });
  }

  const favoritesValue = {
    favoriteItems,
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    isFavorite,
    totalFavorites: favoriteItems.length,
  };

  return <FavoritesContext.Provider value={favoritesValue}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites должен использоваться внутри FavoritesProvider");
  }

  return context;
}
