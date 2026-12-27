import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

const emptyForm = { name: "", phone: "", address: "" };

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, totalPrice, clearCart } = useCart();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitTimer = useRef(null);
  const orderSequence = useRef(0);

  useEffect(() => () => window.clearTimeout(submitTimer.current), []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [name]: "" }));
    setTouched((currentTouched) => ({ ...currentTouched, [name]: true }));
  }

  function handleBlur(event) {
    const { name } = event.target;
    const nextError = validateForm()[name] || "";
    setTouched((currentTouched) => ({ ...currentTouched, [name]: true }));
    setErrors((currentErrors) => ({ ...currentErrors, [name]: nextError }));
  }

  function handleReset() {
    if (isSubmitting) return;
    setForm(emptyForm);
    setErrors({});
    setTouched({});
  }

  function validateForm() {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Введите имя";
    if (!/^\+?[0-9\s()-]{10,}$/.test(form.phone)) {
      nextErrors.phone = "Введите корректный номер телефона";
    }
    if (form.address.trim().length <= 8) {
      nextErrors.address = "Укажите полный адрес доставки";
    }

    return nextErrors;
  }

  function saveOrder(orderId, orderDate) {
    const order = {
      id: orderId,
      date: orderDate,
      items: cartItems.map((item) => ({
        id: item.id,
        name: item.name,
        quantity: item.quantity,
      })),
      total: totalPrice,
      customer: form,
    };

    try {
      const savedOrders = JSON.parse(localStorage.getItem("shop-orders") || "[]");
      localStorage.setItem("shop-orders", JSON.stringify([order, ...savedOrders]));
    } catch {
      localStorage.setItem("shop-orders", JSON.stringify([order]));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validateForm();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    orderSequence.current += 1;
    saveOrder(orderSequence.current, new Date().toLocaleDateString("ru-RU"));

    submitTimer.current = window.setTimeout(() => {
      clearCart();
      navigate("/success");
    }, 700);
  }

  const isFormValid = Object.keys(validateForm()).length === 0;

  return (
    <section className="checkout-page page">
      <p className="label">Оформление</p>
      <h1>Данные для доставки</h1>

      {cartItems.length > 0 ? (
        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="checkout-name">
            Имя
            <input id="checkout-name" name="name" autoComplete="name" value={form.name} onChange={handleChange} onBlur={handleBlur} placeholder="Ваше имя" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "checkout-name-error" : undefined} />
            {touched.name && errors.name && <small id="checkout-name-error" className="field-error">{errors.name}</small>}
          </label>
          <label htmlFor="checkout-phone">
            Телефон
            <input
              id="checkout-phone"
              name="phone"
              autoComplete="tel"
              value={form.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              type="tel"
              placeholder="+7 700 000 00 00"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "checkout-phone-error" : undefined}
            />
            {touched.phone && errors.phone && <small id="checkout-phone-error" className="field-error">{errors.phone}</small>}
          </label>
          <label htmlFor="checkout-address">
            Адрес доставки
            <textarea
              id="checkout-address"
              name="address"
              autoComplete="street-address"
              value={form.address}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Город, улица, дом, квартира"
              aria-invalid={Boolean(errors.address)}
              aria-describedby={errors.address ? "checkout-address-error" : undefined}
            />
            {touched.address && errors.address && <small id="checkout-address-error" className="field-error">{errors.address}</small>}
          </label>

          <div className="checkout-total">
            <span>К оплате</span>
            <strong>{totalPrice.toLocaleString("ru-RU")} ₸</strong>
          </div>
          <button className="buy large-buy" type="submit" disabled={isSubmitting || !isFormValid}>
            {isSubmitting ? "Оформляем заказ..." : "Подтвердить заказ"}
          </button>
          <button className="register-reset" type="button" onClick={handleReset} disabled={isSubmitting}>Сбросить</button>
          <p className="form-hint">Заполните имя, телефон и полный адрес. Ошибки поля показываются после проверки при переходе к следующему полю.</p>
        </form>
      ) : (
        <p className="page-message">В корзине нет товаров.</p>
      )}
    </section>
  );
}
