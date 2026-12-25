import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../../store/cartStore'
import iconCalling from '../../assets/icon-calling.svg'
import iconLocation from '../../assets/icon-location-input.svg'
import iconSearch from '../../assets/icon-search.svg'
import { UserIcon } from '../ui/Icons'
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
          <img
            className={styles.addressPin}
            src={iconLocation}
            alt=""
            aria-hidden="true"
            width="17"
            height="20"
          />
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
            <img src={iconSearch} alt="" aria-hidden="true" width="20" height="21" />
          </button>
        </div>

        <div className={styles.contacts}>
          <a
            className={styles.phoneIcon}
            href="tel:+79005553535"
            aria-label="Позвонить в ресторан"
          >
            <img src={iconCalling} alt="" aria-hidden="true" width="16" height="16" />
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
              <UserIcon width={24} height={24} />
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
          <span className={styles.cartLabel}>Корзина</span>
          <span className={styles.cartDivider} aria-hidden="true" />
          <span className={styles.cartBadge}>{totalCount}</span>
        </button>
      </div>
    </header>
  )
}
