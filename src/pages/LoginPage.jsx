import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const initialForm = {
  email: "",
  password: "",
  accountType: "customer",
  remember: true,
};

export default function LoginPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [authError, setAuthError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    const newValue = type === "checkbox" ? checked : value;

    setForm((currentForm) => ({ ...currentForm, [name]: newValue }));
    setErrors((currentErrors) => ({ ...currentErrors, [name]: "" }));
    setAuthError("");
    setTouched((currentTouched) => ({ ...currentTouched, [name]: true }));
  }

  function validateField(name, currentForm = form) {
    if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(currentForm.email)) return "Введите корректный email.";
    if (name === "password" && currentForm.password.length < 6) return "Пароль должен содержать минимум 6 символов.";
    return "";
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((currentTouched) => ({ ...currentTouched, [name]: true }));
    setErrors((currentErrors) => ({ ...currentErrors, [name]: validateField(name) }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = {};

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Введите корректный email.";
    }
    if (form.password.length < 6) {
      newErrors.password = "Пароль должен содержать минимум 6 символов.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const role = form.accountType === "customer" ? "Покупатель" : "Менеджер";
    const result = login(
      { email: form.email, password: form.password, role },
      { remember: form.remember },
    );
    if (!result.success) {
      setAuthError(result.error);
      return;
    }

    const destination = location.state?.from || "/profile";
    navigate(destination, { replace: true });
  }

  function handleReset() {
    setForm(initialForm);
    setErrors({});
    setTouched({});
  }

  const isFormValid = !validateField("email") && !validateField("password");

  return (
    <section className="page login-page">
      <div className="login-card">
        <p className="label">ShopEase</p>
        <h1>Вход в аккаунт</h1>
        <p>Войдите, чтобы открыть профиль и историю заказов.</p>

        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          <label>
            Email
            <input
              id="login-email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "login-email-error" : undefined}
            />
            {touched.email && errors.email && <small id="login-email-error" className="field-error">{errors.email}</small>}
          </label>

          <label>
            Пароль
            <input
              id="login-password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="current-password"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "login-password-error" : undefined}
            />
            {touched.password && errors.password && <small id="login-password-error" className="field-error">{errors.password}</small>}
          </label>

          <label>
            Тип аккаунта
            <select name="accountType" value={form.accountType} onChange={handleChange}>
              <option value="customer">Покупатель</option>
              <option value="manager">Менеджер</option>
            </select>
          </label>

          <label className="login-remember">
            <input
              type="checkbox"
              name="remember"
              checked={form.remember}
              onChange={handleChange}
            />
            Оставаться в системе
          </label>

          <div className="login-actions">
            <button className="buy large-buy" type="submit" disabled={!isFormValid}>Войти</button>
            <button className="register-reset" type="button" onClick={handleReset}>Сбросить</button>
          </div>
          {authError && <small className="field-error" role="alert">{authError}</small>}
          <p className="form-hint">Для входа укажите корректный email и пароль длиной не менее 6 символов.</p>

          <p className="login-register-link">
            Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
          </p>
        </form>
      </div>
    </section>
  );
}
