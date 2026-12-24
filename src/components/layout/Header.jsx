import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../store/cartStore'
import styles from './Header.module.css'

export function Header() {
  const navigate = useNavigate()
  const { totalCount } = useCart()

  const openCart = () => {
    navigate('/cart')
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.logo} to="/" aria-label="LOGOS — на главную">
          LOGOS
        </Link>

        <input
          className={styles.address}
          type="text"
          placeholder="Введите адрес доставки"
          aria-label="Адрес доставки"
          readOnly
          title="Поиск по адресу пока недоступен"
        />

        <div className={styles.contacts}>
          <span className={styles.contactsLabel}>Контакты:</span>
          <a className={styles.contactsPhone} href="tel:+79005553535">
            89005553535
          </a>
        </div>

        <button
          className={styles.login}
          type="button"
          aria-disabled="true"
          title="Вход появится в следующих версиях"
        >
          Войти
        </button>

        <button
          className={styles.cartBtn}
          type="button"
          onClick={openCart}
          aria-label={`Корзина, товаров: ${totalCount}`}
        >
          <span>Корзина</span>
          <span className={styles.cartDivider} aria-hidden="true" />
          <span className={styles.cartBadge}>{totalCount}</span>
        </button>
      </div>
    </header>
  )
}
