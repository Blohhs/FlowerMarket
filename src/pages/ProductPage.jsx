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
					{
						id: 1,
						name: "Розы красные",
						price: 3500,
						description: "Красные розы, 50 см.",
						image: "https://content2.flowwow-images.com/data/flowers/1000x1000/27/1700632027_75044627.jpg",
					},
					{
						id: 2,
						name: "Тюльпаны",
						price: 2200,
						description: "Жёлтые тюльпаны, 40 см.",
						image: "https://content2.flowwow-images.com/data/flowers/1000x1000/58/1737131175_40170358.jpg",
					},
					{
						id: 3,
						name: "Пионы",
						price: 6500,
						description: "Розовые пионы, 50 см.",
						image: "https://content2.flowwow-images.com/data/flowers/1000x1000/82/1747299902_85992982.jpg",
					},
					{
						id: 4,
						name: "Лилии",
						price: 7800,
						description: "Белые лилии, 60 см.",
						image: "https://content3.flowwow-images.com/data/flowers/524x524/43/1670477704_1431243.jpg",
					},
					{
						id: 5,
						name: "Хризантемы",
						price: 4300,
						description: "Кустовые хризантемы, 35 см.",
						image: "https://content2.flowwow-images.com/data/flowers/1000x1000/48/1711094873_78147048.jpg",
					},
					{
						id: 6,
						name: "Герберы",
						price: 6500,
						description: "Яркие герберы, 45 см.",
						image: "https://content2.flowwow-images.com/data/flowers/1000x1000/01/1712224164_64401601.jpg",
					},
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

	if (loading) return <div className="loading">🌸Загрузка товара...</div>;
	if (error) return <div className="error-message">{error}</div>;
	if (!product) return <div className="error-message">Товар не найден</div>;

	return (
		<div className="product-page">
			<h2>{product.name}</h2>
			<div className="product-detail">
				<img src={product.image} alt={product.name} />
				<div className="product-info">
					<p>
						<strong>Цена:</strong> {product.price} ₽
					</p>
					<p>
						<strong>Описание:</strong> {product.description}
					</p>
					<button onClick={handleAddToCart}>
						🌸Добавить в корзину
					</button>
					<br />
					<Link to="/catalog">← Назад в каталог</Link>
				</div>
			</div>
		</div>
	);
}

export default ProductPage;
