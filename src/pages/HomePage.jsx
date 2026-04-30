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
						{
							id: 1,
							name: "Розы красные",
							price: 3500,
							image: "https://content2.flowwow-images.com/data/flowers/1000x1000/27/1700632027_75044627.jpg",
						},
						{
							id: 2,
							name: "Тюльпаны",
							price: 2200,
							image: "https://content2.flowwow-images.com/data/flowers/1000x1000/58/1737131175_40170358.jpg",
						},
						{
							id: 3,
							name: "Пионы",
							price: 6500,
							image: "https://content2.flowwow-images.com/data/flowers/1000x1000/82/1747299902_85992982.jpg",
						},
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
		return <div className="loading">🌸Загрузка товаров...</div>;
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
