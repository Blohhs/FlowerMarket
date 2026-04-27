import { Link } from "react-router-dom";
import { useCart } from "../CartContext";
import "./ProductCard.css";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart({ ...product });
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.price} ₽</p>
      <Link to={`/product/${product.id}`}>Подробнее</Link>
      <button onClick={handleAdd}>В корзину</button>
    </div>
  );
}

export default ProductCard;