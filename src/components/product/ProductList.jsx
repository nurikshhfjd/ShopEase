import { memo } from "react";
import ProductCard from "./ProductCard";

function ProductList({ products, isFavorite, onToggleFavorite, onAddToCart }) {
  return <div className="grid">{products.map((product) => <ProductCard key={product.id} product={product} favorite={isFavorite(product.id)} onToggleFavorite={onToggleFavorite} onAddToCart={onAddToCart} />)}</div>;
}

export default memo(ProductList);
