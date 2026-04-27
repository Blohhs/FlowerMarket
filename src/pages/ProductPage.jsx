import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useCart } from "../CartContext";
import "./ProductPage.css";

function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = () => {
      setTimeout(() => {
        const mockProducts = [
          { id: 1, name: "Розы красные", price: 1500, description: "Красные розы, 50 см. Очень свежие.", image: "https://placehold.co/400x400?text=Розы" },
          { id: 2, name: "Тюльпаны", price: 1200, description: "Жёлтые тюльпаны, 40 см. Весенние.", image: "https://placehold.co/400x400?text=Тюльпаны" },
          { id: 3, name: "Пионы", price: 2000, description: "Розовые пионы, букет 11 цветов.", image: "https://placehold.co/400x400?text=Пионы" },
          { id: 4, name: "Лилии", price: 1800, description: "Белые лилии, 60 см.", image: "https://placehold.co/400x400?text=Лилии" },
          { id: 5, name: "Хризантемы", price: 1300, description: "Кустовые хризантемы, 35 см.", image: "https://placehold.co/400x400?text=Хризантемы" },
          { id: 6, name: "Герберы", price: 1100, description: "Яркие герберы, 45 см.", image: "https://placehold.co/400x400?text=Герберы" },
        ];
        const found = mockProducts.find((p) => p.id === parseInt(id));
        if (found) {
          setProduct(found);
        } else {
          setError("Товар не найден");
        }
        setLoading(false);
      }, 500);
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart({ ...product });
    }
  };

  if (loading) return <div className="loading">Загрузка товара...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!product) return <div className="error-message">Товар не найден</div>;

  return (
    <div className="product-page">
      <h2>{product.name}</h2>
      <div className="product-detail">
        <img src={product.image} alt={product.name} />
        <div className="product-info">
          <p><strong>Цена:</strong> {product.price} ₽</p>
          <p><strong>Описание:</strong> {product.description}</p>
          <button onClick={handleAddToCart}>Добавить в корзину</button>
          <br />
          <Link to="/catalog">← Назад в каталог</Link>
        </div>
      </div>
    </div>
  );
}

export default ProductPage;