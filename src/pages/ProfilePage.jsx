import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";
import { useFavorites } from "../contexts/FavoritesContext";
import Card from "../components/common/Card";

export default function ProfilePage() {
  const { user } = useAuth();
  const { totalCount, totalPrice } = useCart();
  const { totalFavorites } = useFavorites();

  return (
    <div className="profile-overview">
      <Card className="profile-stat">
        <span>Товаров в корзине</span>
        <strong>{totalCount}</strong>
        <Link to="/cart">Открыть корзину →</Link>
      </Card>
      <Card className="profile-stat">
        <span>Избранное</span>
        <strong>{totalFavorites}</strong>
        <Link to="/favorites">Посмотреть избранное →</Link>
      </Card>
      <Card className="profile-stat">
        <span>Сумма корзины</span>
        <strong>{totalPrice.toLocaleString("ru-RU")} ₸</strong>
        <small>Профиль: {user?.role || "Покупатель"}</small>
      </Card>
    </div>
  );
}
