import { useEffect, useState } from "react";
import EmptyState from "../components/common/EmptyState";

export default function ProfileOrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    try {
      const savedOrders = JSON.parse(localStorage.getItem("shop-orders") || "[]");
      setOrders(savedOrders);
    } catch {
      setOrders([]);
    }
  }, []);

  if (orders.length === 0) {
    return <EmptyState message="У вас пока нет заказов." />;
  }

  return (
    <section className="profile-orders">
      <h2>История заказов</h2>
      {orders.map((order) => (
        <article className="profile-order" key={order.id}>
          <div>
            <strong>Заказ №{order.id}</strong>
            <span>{order.date}</span>
          </div>
          <div>
            {order.items.map((item) => (
              <p key={item.id}>{item.name} × {item.quantity}</p>
            ))}
          </div>
          <b>{order.total.toLocaleString("ru-RU")} ₸</b>
        </article>
      ))}
    </section>
  );
}
