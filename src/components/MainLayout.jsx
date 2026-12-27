import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";
import { useFavorites } from "../contexts/FavoritesContext";

const navigationLinks = [
  ["/", "Главная"],
  ["/products", "Каталог"],
  ["/favorites", "Избранное"],
  ["/cart", "Корзина"],
  ["/register", "Регистрация"],
  ["/about", "О нас"],
];

const pageTitles = {
  products: "Каталог",
  "products-detail": "Товар",
  favorites: "Избранное",
  cart: "Корзина",
  login: "Вход",
  register: "Регистрация",
  profile: "Профиль",
  orders: "Мои заказы",
  settings: "Настройки",
  checkout: "Оформление заказа",
  success: "Заказ оформлен",
  about: "О проекте",
};

export default function MainLayout() {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, isLoading } = useAuth();
  const { totalCount } = useCart();
  const { totalFavorites } = useFavorites();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const menuRef = useRef(null);

  useEffect(() => {
    const segments = location.pathname.split("/").filter(Boolean);
    const routeName = location.pathname.startsWith("/products/")
      ? "products-detail"
      : segments.at(-1);
    const pageName = location.pathname === "/"
      ? "Главная"
      : pageTitles[routeName] || "Страница не найдена";

    document.title = `${pageName} | ShopEase`;
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function updateProgress() {
      const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = pageHeight > 0 ? (window.scrollY / pageHeight) * 100 : 0;
      setScrollProgress(progress);
    }

    window.addEventListener("scroll", updateProgress);
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  useEffect(() => {
    function closeMenuOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    function closeMenuWithEscape(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("mousedown", closeMenuOutside);
    document.addEventListener("keydown", closeMenuWithEscape);

    return () => {
      document.removeEventListener("mousedown", closeMenuOutside);
      document.removeEventListener("keydown", closeMenuWithEscape);
    };
  }, []);

  function getLinkClass({ isActive }) {
    return isActive ? "nav-link active" : "nav-link";
  }

  function renderLinks() {
    return navigationLinks.map(([path, label]) => (
      <NavLink key={path} className={getLinkClass} to={path} end={path === "/"}>
        {label}
      </NavLink>
    ));
  }

  return (
    <div className={`app ${theme}`}>
      <a className="skip-link" href="#main-content">Перейти к содержимому</a>
      <div className="progress" style={{ width: `${scrollProgress}%` }} />

      <header className="site-header">
        <Link className="logo" to="/">ShopEase</Link>
        <nav className="top-nav" aria-label="Основная навигация">{renderLinks()}</nav>

        <div className="actions" ref={menuRef}>
          <button className="icon-button theme-button" onClick={toggleTheme} aria-label="Сменить тему">
            {theme === "dark" ? "☀" : "☾"}
          </button>
          <Link className="icon-button favorite-link" to="/favorites" aria-label={`Избранное, ${totalFavorites} товаров`}>
            ♥<b>{totalFavorites}</b>
          </Link>
          <Link className="icon-button bag" to="/cart" aria-label={`Корзина, ${totalCount} товаров`}>
            ♧<b>{totalCount}</b>
          </Link>

          {isLoading ? (
            <span className="auth-status">Проверяем…</span>
          ) : isAuthenticated ? (
            <Link className="user-button" to="/profile" title="Открыть профиль">
              <i>{user.avatar}</i>{user.name.split(" ")[0]}
            </Link>
          ) : (
            <button className="login-button" onClick={() => navigate("/login")}>Войти</button>
          )}

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
            aria-label="Открыть меню"
            aria-expanded={menuOpen}
          >
            ☰
          </button>

          {menuOpen && (
            <nav className="mobile-nav" aria-label="Мобильная навигация">
              {renderLinks()}
              <NavLink className={getLinkClass} to="/login">Вход</NavLink>
            </nav>
          )}
        </div>
      </header>

      <main id="main-content" tabIndex="-1"><Outlet /></main>

      <footer>
        <Link className="logo" to="/">ShopEase</Link>
        <span>Online Store · React</span>
        <Link to="/about">О проекте</Link>
      </footer>
    </div>
  );
}
