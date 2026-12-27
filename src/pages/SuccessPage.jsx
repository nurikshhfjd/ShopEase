import { Link } from "react-router-dom";

export default function SuccessPage() {
  return (
    <section className="page-message success">
      <p className="label">Готово</p>
      <h1>Заказ оформлен!</h1>
      <p>Спасибо за покупку. Мы свяжемся с вами для подтверждения доставки.</p>
      <Link className="hero-button" to="/">На главную</Link>
    </section>
  );
}
