import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const initialValues = {
  name: "",
  email: "",
  password: "",
  age: "",
  country: "",
  gender: "",
  categories: [],
  about: "",
};

const categoryOptions = ["Техника", "Одежда", "Аксессуары"];

export default function RegisterForm() {
  const { register } = useAuth();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    const fieldName = type === "checkbox" ? "categories" : name;

    setValues((currentValues) => {
      if (type === "checkbox") {
        const categories = checked
          ? [...currentValues.categories, value]
          : currentValues.categories.filter((category) => category !== value);
        return { ...currentValues, categories };
      }

      return { ...currentValues, [name]: value };
    });

    setErrors((currentErrors) => {
      const newErrors = { ...currentErrors };
      delete newErrors[fieldName];
      return newErrors;
    });
    setSubmitted(false);
  }

  function handleBlur(event) {
    const fieldName = event.target.type === "checkbox" ? "categories" : event.target.name;
    const fieldError = validateForm()[fieldName];
    setErrors((currentErrors) => ({ ...currentErrors, [fieldName]: fieldError || "" }));
  }

  function validateForm() {
    const newErrors = {};

    if (!values.name.trim()) newErrors.name = "Введите имя.";

    if (!values.email.trim()) {
      newErrors.email = "Введите email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      newErrors.email = "Введите корректный email.";
    }

    if (values.password.length < 6) {
      newErrors.password = "Пароль должен содержать минимум 6 символов.";
    }
    if (!values.age || Number(values.age) < 18) {
      newErrors.age = "Возраст должен быть не меньше 18 лет.";
    }
    if (!values.country) newErrors.country = "Выберите страну.";
    if (!values.gender) newErrors.gender = "Выберите вариант.";
    if (values.categories.length === 0) {
      newErrors.categories = "Выберите интересующую категорию товаров.";
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validateForm();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const result = register({
      name: values.name,
      email: values.email,
      password: values.password,
      role: "Покупатель",
      categories: values.categories,
    });
    if (!result.success) {
      setErrors((currentErrors) => ({ ...currentErrors, email: result.error }));
      return;
    }
    setSubmitted(true);
  }

  function handleReset() {
    setValues(initialValues);
    setErrors({});
    setSubmitted(false);
  }

  function showError(fieldName) {
    if (!errors[fieldName]) return null;
    return <span id={`register-${fieldName}-error`} className="register-error" role="alert">{errors[fieldName]}</span>;
  }

  const isFormValid = Object.keys(validateForm()).length === 0;

  return (
    <div className="register-page">
      <div className="register-top">
        <Link className="register-brand" to="/">Shop<span>Ease</span></Link>
        <Link to="/">← Вернуться в магазин</Link>
      </div>

      <div className="register-layout">
        <section className="register-intro">
          <p className="register-eyebrow">СОЗДАЙТЕ АККАУНТ</p>
          <h1>Расскажите<br />немного о себе.</h1>
          <p>Заполните форму, чтобы создать аккаунт в ShopEase.</p>
        </section>

        <section className="register-card">
          {submitted ? (
            <div className="register-success" aria-live="polite">
              <p className="register-success-mark">✓</p>
              <h2>Форма успешно отправлена</h2>
              <p>Данные пользователя</p>
              <dl>
                <div><dt>Имя</dt><dd>{values.name}</dd></div>
                <div><dt>Email</dt><dd>{values.email}</dd></div>
                <div><dt>Возраст</dt><dd>{values.age}</dd></div>
                <div><dt>Страна</dt><dd>{values.country}</dd></div>
                <div><dt>Пол</dt><dd>{values.gender}</dd></div>
                <div><dt>Интересующие категории</dt><dd>{values.categories.join(", ")}</dd></div>
                <div><dt>О себе</dt><dd>{values.about || "Не указано"}</dd></div>
              </dl>
              <button className="register-primary" type="button" onClick={handleReset}>
                Очистить форму
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="register-heading">
                <p className="register-eyebrow">РЕГИСТРАЦИЯ</p>
                <h2>Новый профиль</h2>
                <p>Поля со звёздочкой обязательны.</p>
              </div>

              <div className="register-grid">
                <label className="register-field" htmlFor="register-name">
                  Имя <b>*</b>
                  <input id="register-name" name="name" autoComplete="name" value={values.name} onChange={handleChange} onBlur={handleBlur} aria-invalid={!!errors.name} aria-describedby={errors.name ? "register-name-error" : undefined} />
                  {showError("name")}
                </label>
                <label className="register-field" htmlFor="register-email">
                  Email <b>*</b>
                  <input id="register-email" name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} onBlur={handleBlur} aria-invalid={!!errors.email} aria-describedby={errors.email ? "register-email-error" : undefined} />
                  {showError("email")}
                </label>
                <label className="register-field" htmlFor="register-password">
                  Пароль <b>*</b>
                  <input id="register-password" name="password" type="password" autoComplete="new-password" value={values.password} onChange={handleChange} onBlur={handleBlur} aria-invalid={!!errors.password} aria-describedby={errors.password ? "register-password-error" : undefined} />
                  {showError("password")}
                </label>
                <label className="register-field" htmlFor="register-age">
                  Возраст <b>*</b>
                  <input id="register-age" name="age" type="number" min="1" value={values.age} onChange={handleChange} onBlur={handleBlur} aria-invalid={!!errors.age} aria-describedby={errors.age ? "register-age-error" : undefined} />
                  {showError("age")}
                </label>
                <label className="register-field" htmlFor="register-country">
                  Страна <b>*</b>
                  <select id="register-country" name="country" value={values.country} onChange={handleChange} onBlur={handleBlur} aria-invalid={!!errors.country} aria-describedby={errors.country ? "register-country-error" : undefined}>
                    <option value="">Выберите страну</option>
                    <option>Казахстан</option>
                    <option>Россия</option>
                    <option>Кыргызстан</option>
                    <option>Узбекистан</option>
                    <option>Другая</option>
                  </select>
                  {showError("country")}
                </label>
              </div>

              <fieldset className="register-options" aria-invalid={Boolean(errors.gender)} aria-describedby={errors.gender ? "register-gender-error" : undefined}>
                <legend>Пол <b>*</b></legend>
                <div className="register-choice-row">
                  {["Женский", "Мужской", "Предпочитаю не указывать"].map((gender) => (
                    <label key={gender}>
                      <input
                        type="radio"
                        name="gender"
                        value={gender}
                        checked={values.gender === gender}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {gender}
                    </label>
                  ))}
                </div>
                {errors.gender && <span id="register-gender-error" className="register-error" role="alert">{errors.gender}</span>}
              </fieldset>

              <fieldset className="register-options" onBlur={handleBlur} aria-invalid={Boolean(errors.categories)} aria-describedby={errors.categories ? "register-categories-error" : undefined}>
                <legend>Интересующие категории товаров <b>*</b></legend>
                <div className="register-choice-row">
                  {categoryOptions.map((category) => (
                    <label key={category}>
                      <input
                        type="checkbox"
                        name="categories"
                        value={category}
                        checked={values.categories.includes(category)}
                        aria-invalid={Boolean(errors.categories)}
                        onChange={handleChange}
                      />
                      {category}
                    </label>
                  ))}
                </div>
                {errors.categories && <span id="register-categories-error" className="register-error" role="alert">{errors.categories}</span>}
              </fieldset>

              <label className="register-field" htmlFor="register-about">
                О себе
                <textarea
                  name="about"
                  id="register-about"
                  value={values.about}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  rows="3"
                  placeholder="Пара слов о ваших интересах"
                />
              </label>

              <div className="register-actions">
                <button className="register-primary" type="submit" disabled={!isFormValid}>
                  Создать аккаунт <span>→</span>
                </button>
                <button className="register-reset" type="button" onClick={handleReset}>Сбросить</button>
              </div>
              <p className="form-hint">Кнопка активируется, когда обязательные поля заполнены. Ошибка для поля появляется после проверки.</p>
              <p className="login-register-link">
                Уже есть аккаунт? <Link to="/login">Войти</Link>
              </p>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
