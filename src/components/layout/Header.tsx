import { useCart } from '../../store/cart'
import { CartIcon, PinIcon } from '../../icons'

interface HeaderProps {
  onOpenCart: () => void
}

export function Header({ onOpenCart }: HeaderProps) {
  const { totalCount } = useCart()

  return (
    <header className="header">
      <div className="container header__inner">
        <a className="logo" href="#top" aria-label="Эльбрус — на главную">
          <svg className="logo__mark" viewBox="0 0 44 32" aria-hidden="true">
            <path d="M2 30 15 8l7 11 4-6 16 17H2Z" fill="currentColor" />
            <path d="m15 8 4.5 7.2L15 20l-4-4.8L15 8Z" fill="#2b2a28" />
          </svg>
          <span className="logo__text">
            <span className="logo__name">ЭЛЬБРУС</span>
            <span className="logo__sub">ресторан доставки</span>
          </span>
        </a>

        <form
          className="address"
          role="search"
          onSubmit={(event) => event.preventDefault()}
        >
          <PinIcon className="address__icon" />
          <input
            className="address__input"
            type="text"
            name="address"
            placeholder="Введите адрес доставки"
            aria-label="Адрес доставки"
            autoComplete="street-address"
          />
        </form>

        <div className="header__actions">
          <a className="header__phone" href="tel:+79999999999">
            +7 (999) 999-99-99
          </a>
          <button
            type="button"
            className="btn btn--primary header__cart"
            onClick={onOpenCart}
            aria-label={`Открыть корзину, товаров: ${totalCount}`}
          >
            <CartIcon />
            <span>Корзина</span>
            <span className={`cart-badge${totalCount > 0 ? '' : ' cart-badge--empty'}`}>
              {totalCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
