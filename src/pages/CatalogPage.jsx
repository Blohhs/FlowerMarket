import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import "./CatalogPage.css";

function CatalogPage() {
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    const fetchProducts = () => {
      setTimeout(() => {
        try {
          const mock = [
            { id: 1, name: "Розы красные", price: 1500, image: "https://placehold.co/300x300?text=Розы" },
            { id: 2, name: "Тюльпаны", price: 1200, image: "https://placehold.co/300x300?text=Тюльпаны" },
            { id: 3, name: "Пионы", price: 2000, image: "https://placehold.co/300x300?text=Пионы" },
            { id: 4, name: "Лилии", price: 1800, image: "https://placehold.co/300x300?text=Лилии" },
            { id: 5, name: "Хризантемы", price: 1300, image: "https://placehold.co/300x300?text=Хризантемы" },
            { id: 6, name: "Герберы", price: 1100, image: "https://placehold.co/300x300?text=Герберы" },
          ];
          setAllProducts(mock);
          setLoading(false);
        } catch (err) {
          setError("Ошибка загрузки каталога");
          setLoading(false);
        }
      }, 1000);
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let result = [...allProducts];
    if (search.trim() !== "") {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (sort === "price_asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "price_desc") {
      result.sort((a, b) => b.price - a.price);
    }
    setFilteredProducts(result);
  }, [search, sort, allProducts]);

  if (loading) {
    return <div className="loading">Загрузка каталога...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="catalog-container">
      <h2>Каталог цветов</h2>
      <div className="filters">
        <input
          type="text"
          placeholder="Поиск по названию"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="default">Без сортировки</option>
          <option value="price_asc">Сначала дешёвые</option>
          <option value="price_desc">Сначала дорогие</option>
        </select>
      </div>
      <div className="catalog-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {filteredProducts.length === 0 && (
        <div className="no-results">Ничего не найдено :(</div>
      )}
    </div>
  );
}

export default CatalogPage;