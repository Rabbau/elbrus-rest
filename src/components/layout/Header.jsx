import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../../store/cartStore'
import { CartIcon, PhoneIcon, PinIcon, SearchIcon, UserIcon } from '../ui/Icons'
import styles from './Header.module.css'

export function Header() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { totalCount } = useCart()
  const showLogin = pathname === '/cart' || pathname === '/checkout'

  const openCart = () => {
    navigate('/cart')
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.logo} to="/" aria-label="LOGOS — на главную">
          LOGOS
        </Link>

        <div className={styles.addressBox} title="Поиск по адресу пока недоступен">
          <PinIcon className={styles.addressPin} width={18} height={18} />
          <input
            className={styles.address}
            type="text"
            placeholder="Введите адрес доставки"
            aria-label="Адрес доставки"
            readOnly
          />
          <button
            className={styles.searchBtn}
            type="button"
            aria-label="Найти адрес на карте"
            disabled
          >
            <SearchIcon width={17} height={17} />
          </button>
        </div>

        <div className={styles.contacts}>
          <a
            className={styles.phoneIcon}
            href="tel:+79005553535"
            aria-label="Позвонить в ресторан"
          >
            <PhoneIcon width={18} height={18} />
          </a>
          <div className={styles.contactsText}>
            <span className={styles.contactsLabel}>Контакты:</span>
            <a className={styles.contactsPhone} href="tel:+79005553535">
              +7 (900) 555-35-35
            </a>
          </div>
        </div>

        {showLogin ? (
          <div className={styles.loginGroup}>
            <span className={styles.loginDivider} aria-hidden="true" />
            <button
              className={styles.login}
              type="button"
              aria-disabled="true"
              title="Вход появится в следующих версиях"
            >
              <UserIcon width={19} height={19} />
              <span>Войти</span>
            </button>
          </div>
        ) : null}

        <button
          className={styles.cartBtn}
          type="button"
          onClick={openCart}
          aria-label={`Корзина, товаров: ${totalCount}`}
        >
          <CartIcon width={19} height={19} />
          <span>Корзина</span>
          <span className={styles.cartDivider} aria-hidden="true" />
          <span className={styles.cartBadge}>{totalCount}</span>
        </button>
      </div>
    </header>
  )
}
