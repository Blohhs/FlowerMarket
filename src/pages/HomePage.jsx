// src/pages/HomePage.jsx
import "./HomePage.css"; // стили создадим чуть позже

function HomePage() {
	return (
		<div>
			{}
			<header className="header">
				<div className="logo">Цветочек𓍢ִ໋🌷͙֒</div>
				<nav>
					<Link to="/">Главная🌸</Link>
					<Link to="/catalog">Каталог🌸</Link>
					<Link to="/cart">Корзина🌸</Link>
					<Link to="/register">Регистрация🌸</Link>
				</nav>
			</header>

			{}
			<div className="banner">
				<h1>Добро пожаловать🌷</h1>
				<p>Покупайте цветы у нас💐</p>
			</div>

			{}
			<div className="products">
				{/* Карточка 1 */}
				<div className="product-card">
					<img src="тут ссылка на картинку" alt="товар" />
					<h3>Товар 1</h3>
					<p>1000 ₽</p>
					<button>В корзину</button>
				</div>

				<div className="product-card">
					<img src="тут ссылка на картинку" alt="товар" />
					<h3>Товар 2</h3>
					<p>1500 ₽</p>
					<button>В корзину</button>
				</div>

				<div className="product-card">
					<img src="тут ссылка на картинку" alt="товар" />
					<h3>Товар 3</h3>
					<p>2000 ₽</p>
					<button>В корзину</button>
				</div>
			</div>
		</div>
	);
}

export default HomePage;
