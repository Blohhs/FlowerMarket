import { Link } from "react-router-dom";
import { useCart } from "../CartContext";
import "./Header.css";

function Header() {
	const { totalItems } = useCart();

	return (
		<header className="header">
			<a
				className="logo"
				href="/"
			>
				Цветочек🌸
			</a>
			<nav>
				<Link to="/">Главная</Link>
				<Link to="/catalog">Каталог</Link>
				<Link to="/cart">
					Корзина {totalItems > 0 && `(${totalItems})`}
				</Link>
				<Link to="/register">Регистрация</Link>
			</nav>
		</header>
	);
}

export default Header;
