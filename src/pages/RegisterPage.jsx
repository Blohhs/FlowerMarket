function RegisterPage() {
	return <h2>Страница регистрации</h2>;
}

export default RegisterPage;

// import { useState } from "react";
// import "./App.css";

// function App() {
// 	const [registration, setregistration] = useState(false);
// 	const [name, setName] = useState("");

// 	return (
// 		<div>
// 			{!registration ? (
// 				<div>
// 					<form
// 						onSubmit={(e) => {
// 							e.preventDefault();
// 							setregistration(true);
// 						}}
// 					>
// 						<input
// 							type="text"
// 							placeholder="Имя"
// 							onChange={(e) => setName(e.target.value)}
// 						/>
// 						<button type="submit">Зарегестрироваться</button>
// 					</form>
// 				</div>
// 			) : (
// 				<div>Профиль</div>
// 			)}
// 		</div>
// 	);
// }

// export default App;
