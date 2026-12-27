import { Link } from "react-router-dom";
import { useFavorites } from "../contexts/FavoritesContext";
import { useCart } from "../contexts/CartContext";
import { useNotification } from "../contexts/NotificationContext";
import ProductImage from "../components/ProductImage";

export default function FavoritesPage() {
  const { favoriteItems, removeFromFavorites } = useFavorites();
  const { addToCart } = useCart();
  const { showToast } = useNotification();

  function addProductToCart(product) {
    addToCart(product);
    showToast(`${product.name} добавлен в корзину`);
  }

  function removeFavorite(product) {
    removeFromFavorites(product.id);
    showToast(`${product.name} удалён из избранного`);
  }

  if (favoriteItems.length === 0) {
    return (
      <section className="page-message">
        <p className="label">Избранное</p>
        <h1>Список избранного пуст</h1>
        <p>Нажмите на сердечко в карточке товара, чтобы сохранить его здесь.</p>
        <Link className="hero-button" to="/products">Перейти в каталог</Link>
      </section>
    );
  }

  return (
    <section className="favorites-page page">
      <p className="label">Избранное</p>
      <h1>Сохранённые товары</h1>
      <div className="grid">
        {favoriteItems.map((product) => (
          <article className="card" key={product.id}>
            <div className="picture">
              <ProductImage src={product.image} alt={product.name} />
              <button
                className="favorite selected"
                onClick={() => removeFavorite(product)}
                aria-label="Удалить из избранного"
              >
                ♥
              </button>
            </div>
            <small>{product.category}</small>
            <h3>{product.name}</h3>
            <p className="price">{product.price.toLocaleString("ru-RU")} ₸</p>
            <div>
              <Link className="details" to={`/products/${product.id}`}>Подробнее</Link>
              <button className="buy" onClick={() => addProductToCart(product)}>В корзину</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
