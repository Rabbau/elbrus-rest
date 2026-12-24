import { Link } from 'react-router-dom'
import { settings } from '../../data/menu'
import { formatPrice } from '../../lib/format'
import styles from './Footer.module.css'

const preventPlaceholder = (event) => event.preventDefault()

const navLinks = [
  { label: 'О ресторане', to: '/#about' },
  { label: 'Условия доставки', to: '/delivery' },
  { label: 'Возврат товара', placeholder: true },
  { label: 'Акции', placeholder: true },
]

const legalLinks = [
  'Пользовательское соглашение',
  'Карта сайта',
  'Политика конфиденциальности',
]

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
              {formatPrice(settings.freeDeliveryFrom)}
            </p>
          </div>

          <nav className={styles.nav} aria-label="Разделы сайта">
            <ul className={styles.navList}>
              {navLinks.map((item) => (
                <li key={item.label}>
                  {item.to ? (
                    <Link className={styles.navLink} to={item.to}>
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      className={styles.navLink}
                      href="#"
                      onClick={preventPlaceholder}
                      title="Раздел появится позже"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>© 2026 LOGOS. Все права защищены.</p>
          <ul className={styles.legalList}>
            {legalLinks.map((label) => (
              <li key={label}>
                <a
                  className={styles.legalLink}
                  href="#"
                  onClick={preventPlaceholder}
                  title="Документ появится позже"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
