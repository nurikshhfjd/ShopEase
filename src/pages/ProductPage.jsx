import { Link, useNavigate, useParams } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { useNotification } from "../contexts/NotificationContext";
import useFetch from "../hooks/useFetch";
import { API_ENDPOINTS } from "../services/api";
import ProductImage from "../components/ProductImage";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";
import EmptyState from "../components/common/EmptyState";
import Accordion from "../components/common/Accordion";

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { showToast } = useNotification();
  const { data: product, loading, error, refetch } = useFetch(`${API_ENDPOINTS.products}/${id}`);

  if (loading) {
    return <section className="page"><Loader label="Загружаем товар..." /></section>;
  }

  if (error) {
    return (
      <section className="page">
        <ErrorMessage message={`Не удалось загрузить товар. ${error}`} onRetry={refetch} />
      </section>
    );
  }

  if (!product) {
    return (
      <section className="page">
        <EmptyState
          message="Товар не найден."
          action={<Link className="hero-button" to="/products">Перейти в каталог</Link>}
        />
      </section>
    );
  }

  function addProductToCart() {
    addToCart(product);
    showToast(`${product.name} добавлен в корзину`);
  }

  return (
    <section className="product-page page">
      <button className="back-link back-button" type="button" onClick={() => navigate(-1)}>
        ← Назад
      </button>
      <div className="product-detail">
        <div className="detail-image">
          <ProductImage src={product.image} alt={product.name} />
        </div>
        <div>
          <p className="label">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="detail-description">{product.description}</p>
          <p className="price">{product.price.toLocaleString("ru-RU")} ₸</p>
          <button className="buy large-buy" onClick={addProductToCart}>
            Добавить в корзину
          </button>
        </div>
      </div>
      <section className="product-help" aria-labelledby="product-help-title">
        <h2 id="product-help-title">Информация о покупке</h2>
        <Accordion>
          <Accordion.Item>
            <Accordion.Title>Доставка</Accordion.Title>
            <Accordion.Content>Добавьте товар в корзину и укажите адрес при оформлении заказа. Заказ сохранится в профиле.</Accordion.Content>
          </Accordion.Item>
          <Accordion.Item>
            <Accordion.Title>Оплата и заказ</Accordion.Title>
            <Accordion.Content>ShopEase демонстрирует оформление заказа. Оплата и отправка заказа на сервер не подключены.</Accordion.Content>
          </Accordion.Item>
        </Accordion>
      </section>
    </section>
  );
}
