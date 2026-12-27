import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <p className="label">ShopEase</p>
        <h1>Найдите вещи для повседневной жизни</h1>
        <p>Сравните товары, сохраните понравившееся и оформите доставку в одном месте.</p>
        <Link className="hero-button" to="/products">Перейти в каталог</Link>
      </section>

      <section className="home-note">
        <p className="label">ShopEase</p>
        <h2>Удобные покупки в одном месте</h2>
        <p>
          Изучайте товары, используйте фильтры, добавляйте покупки в корзину и оформляйте заказ без перезагрузки страницы.
        </p>
      </section>
    </>
  );
}
