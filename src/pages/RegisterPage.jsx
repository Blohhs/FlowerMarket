import "./RegisterPage.css";

function RegisterPage() {
  return (
    <div className="register-container">
      <h1>Зарегистрируйтесь</h1>
      <form>
        <div className="input-group">
          <label>Полное имя</label>
          <input type="text" placeholder="Иван Иванов" />
        </div>
        <div className="input-group">
          <label>Электронная почта</label>
          <input type="email" placeholder="email@example.com" />
        </div>
        <div className="input-group">
          <label>Пароль</label>
          <input type="password" placeholder="••••••" />
        </div>
        <div className="input-group">
          <label>Подтвердите пароль</label>
          <input type="password" placeholder="••••••" />
        </div>
        <button type="submit" className="create-btn">Создать аккаунт</button>
      </form>
      <div className="social-section">
        <p>Войти через социальные сети</p>
        <div className="social-buttons">
          <button className="social vk">Вконтакте</button>
          <button className="social google">Google</button>
        </div>
      </div>
      <p className="signin-link">Уже есть аккаунт? <a href="#">Войти</a></p>
    </div>
  );
}

export default RegisterPage;