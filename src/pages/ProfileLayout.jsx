import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import Button from "../components/common/Button";

export default function ProfileLayout() {
  const { user, logout } = useAuth();

  return (
    <section className="page profile-layout">
      <p className="label">Личный кабинет</p>
      <div className="profile-heading">
        <div>
          <h1>Здравствуйте, {user?.name}</h1>
          <p>{user?.email}</p>
        </div>
        <Button variant="secondary" onClick={logout}>Выйти</Button>
      </div>

      <nav className="profile-nav">
        <NavLink end to="/profile">Обзор</NavLink>
        <NavLink to="/profile/orders">Мои заказы</NavLink>
        <NavLink to="/profile/settings">Настройки</NavLink>
      </nav>
      <Outlet />
    </section>
  );
}
