import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import "./HomePage.css";

function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = () => {
      setTimeout(() => {
        try {
          const mock = [
            { id: 1, name: "Розы красные", price: 1500, image: "https://placehold.co/300x300?text=Розы" },
            { id: 2, name: "Тюльпаны", price: 1200, image: "https://placehold.co/300x300?text=Тюльпаны" },
            { id: 3, name: "Пионы", price: 2000, image: "https://placehold.co/300x300?text=Пионы" },
          ];
          setProducts(mock);
          setLoading(false);
        } catch (err) {
          setError("Не удалось загрузить товары");
          setLoading(false);
        }
      }, 800);
    };
    fetchProducts();
  }, []);

  if (loading) {
    return <div className="loading">Загрузка товаров...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div>
      <div className="banner">
        <h1>Добро пожаловать в наш магазин цветов 🌷</h1>
        <p>Свежие букеты с доставкой</p>
      </div>
      <div className="products">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default HomePage;