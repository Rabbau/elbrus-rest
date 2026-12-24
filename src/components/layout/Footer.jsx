import { Link } from 'react-router-dom'
import { settings } from '../../data/menu'
import styles from './Footer.module.css'

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link className={styles.logo} to="/" aria-label="LOGOS — на главную">
              LOGOS
            </Link>
            <p className={styles.brandText}>
              Доставка вкусных блюд из ресторана. Готовим после подтверждения заказа и бережно
              упаковываем, чтобы еда приехала горячей.
            </p>
            <p className={styles.brandNote}>
              Доставка в среднем за {settings.deliveryMinutes} минут · бесплатно от{' '}
              {settings.freeDeliveryFrom} ₽
            </p>
          </div>

          <nav className={styles.column} aria-label="Разделы сайта">
            <h2 className={styles.heading}>Разделы</h2>
            <ul className={styles.links}>
              <li>
                <Link to="/#cold">Меню</Link>
              </li>
              <li>
                <Link to="/#about">О ресторане</Link>
              </li>
              <li>
                <Link to="/delivery">Доставка</Link>
              </li>
              <li>
                <Link to="/#contacts">Контакты</Link>
              </li>
              <li>
                <Link to="/cart">Корзина</Link>
              </li>
            </ul>
          </nav>

          <div className={styles.column}>
            <h2 className={styles.heading}>Контакты</h2>
            <ul className={styles.contactList}>
              <li>
                <a href="tel:+79005553535">89005553535</a>
              </li>
              <li>
                <a href="mailto:elbrus@yandex.ru">elbrus@yandex.ru</a>
              </li>
              <li>Москва, улица Корабельщиков, дом 69</li>
              <li>Ежедневно с 10:00 до 22:00</li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>© 2026 LOGOS. Все права защищены.</p>
          <button className={styles.upBtn} type="button" onClick={scrollToTop}>
            Наверх <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
