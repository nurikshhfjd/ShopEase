import { memo, useState } from "react";
import { Link } from "react-router-dom";
import ProductImage from "../ProductImage";
import Modal from "../common/Modal";

function ProductCard({ product, favorite, onToggleFavorite, onAddToCart }) {
  const [isOpen, setIsOpen] = useState(false);

  function addProductFromModal() {
    onAddToCart(product);
    setIsOpen(false);
  }

  return (
    <>
      <article className="card" data-testid={`product-${product.id}`}>
        <div className="picture">
          <ProductImage src={product.image} alt={product.name} />
          <button
            className={`favorite ${favorite ? "selected" : ""}`}
            onClick={() => onToggleFavorite(product)}
            aria-label={favorite
              ? `Убрать ${product.name} из избранного`
              : `Добавить ${product.name} в избранное`}
          >
            ♥
          </button>
        </div>

        <small>{product.category}</small>
        <h3>{product.name}</h3>
        <p className="price">{product.price.toLocaleString("ru-RU")} ₸</p>
        <div>
          <Link className="details" to={`/products/${product.id}`}>Подробнее</Link>
          <button className="quick-view" onClick={() => setIsOpen(true)}>Обзор</button>
          <button className="buy" onClick={() => onAddToCart(product)}>В корзину</button>
        </div>
      </article>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={`Обзор: ${product.name}`}
      >
        <p className="label">{product.category}</p>
        <p>{product.description}</p>
        <p className="price">{product.price.toLocaleString("ru-RU")} ₸</p>
        <button className="buy" onClick={addProductFromModal}>Добавить в корзину</button>
      </Modal>
    </>
  );
}

export default memo(ProductCard);
