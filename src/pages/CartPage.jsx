import { useCart } from "../CartContext";
import "./CartPage.css";

function CartPage() {
  const { cart, removeFromCart, changeQuantity, clearCart, totalPrice } = useCart();

  const handleOrder = () => {
    if (cart.length === 0) {
      alert("Корзина пуста, добавьте товары");
      return;
    }
    alert("Заказ оформлен! Спасибо за покупку 🌸");
    clearCart();
  };

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h2>Корзина</h2>
        <div className="cart-empty">
          <p>Ваша корзина пока пуста 🌸</p>
          <p>Добавьте товары из каталога</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Корзина</h2>
      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} />
            <div className="cart-item-info">
              <h3>{item.name}</h3>
              <p>{item.price} ₽</p>
              <div className="cart-quantity">
                <button onClick={() => changeQuantity(item.id, -1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => changeQuantity(item.id, 1)}>+</button>
              </div>
              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Удалить
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-total">
        <strong>Итого: {totalPrice} ₽</strong>
        <button className="order-btn" onClick={handleOrder}>
          Оформить заказ
        </button>
      </div>
    </div>
  );
}

export default CartPage;