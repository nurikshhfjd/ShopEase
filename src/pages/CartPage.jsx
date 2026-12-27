import { Link } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import ProductImage from "../components/ProductImage";

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();

  if (cartItems.length === 0) {
    return (
      <section className="page-message">
        <h1>Корзина пока пуста</h1>
        <p>Добавьте понравившиеся товары из каталога.</p>
        <Link className="hero-button" to="/products">Перейти в каталог</Link>
      </section>
    );
  }

  return (
    <section className="cart-page page">
      <p className="label">Ваш заказ</p>
      <h1>Корзина</h1>

      <div className="cart-layout">
        <div className="cart-list">
          {cartItems.map((item) => (
            <div className="cart-row" key={item.id}>
              <ProductImage src={item.image} alt={item.name} />
              <div>
                <b>{item.name}</b>
                <small>{`${item.price.toLocaleString("ru-RU").replace(/\u202f/g, "\u00a0")} ₸`}</small>
                <div className="quantity">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                    −
                  </button>
                  <span aria-label={`Количество ${item.name}`}>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    +
                  </button>
                </div>
              </div>
              <button
                className="remove"
                aria-label={`Удалить ${item.name}`}
                onClick={() => removeFromCart(item.id)}
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <aside className="order-summary">
          <span>Итого</span>
          <strong>{totalPrice.toLocaleString("ru-RU")} ₸</strong>
          <Link className="buy checkout" to="/checkout">Оформить заказ</Link>
          <button className="clear-cart" onClick={clearCart}>Очистить корзину</button>
        </aside>
      </div>
    </section>
  );
}
