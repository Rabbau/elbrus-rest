import './index.css'

function App() {
  return (
    <>
      <header className="header">
        <div className="header__inner">
          <a className="logo" href="#top">LOGOS</a>

          <input
            className="address"
            type="text"
            placeholder="Введите адрес доставки"
            aria-label="Адрес доставки"
          />

          <div className="contacts">
            <span className="contacts__label">Контакты:</span>
            <a className="contacts__phone" href="tel:89005553535">
              89005553535
            </a>
          </div>

          <button className="cart-btn" type="button">
            <span>Корзина</span>
            <span className="cart-btn__divider" />
            <span className="cart-btn__badge">4</span>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero__inner">
            <div className="hero__content">
              <h1 className="hero__title">
                Доставка вкуснейших блюд <span>за 60 минут</span>
              </h1>
              <a className="hero__cta" href="#menu">
                Еще не проголодался?
              </a>
            </div>
            <div aria-hidden="true" />
          </div>
        </section>

        <nav className="catnav" id="menu" aria-label="Категории меню">
          <div className="catnav__list">
            <a className="catnav__link catnav__link--active" href="#cold">Х.закуски</a>
            <a className="catnav__link" href="#hot">Г.закуски</a>
            <a className="catnav__link" href="#meat">Мясо</a>
            <a className="catnav__link" href="#soups">Супы</a>
            <a className="catnav__link" href="#fish">Рыбные блюда</a>
            <a className="catnav__link" href="#grill">Гриль</a>
            <a className="catnav__link" href="#signature">Фирменное</a>
            <a className="catnav__link" href="#drinks">Напитки</a>
          </div>
        </nav>
      </main>

      <footer className="footer" />
    </>
  )
}

export default App