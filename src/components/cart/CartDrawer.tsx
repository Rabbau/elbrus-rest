import { useEffect, useState } from 'react'
import { useCart } from '../../store/cart'
import { findMenuItem } from '../../data/menu'
import { formatPrice } from '../../lib/format'
import { CartIcon, CloseIcon, MinusIcon, PlusIcon } from '../../icons'

interface CartDrawerProps {
  open: boolean
  onClose: () => void
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, totalCount, totalPrice, add, decrement, remove, clear } = useCart()
  const [notice, setNotice] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  useEffect(() => {
    if (!open) setNotice(null)
  }, [open])

  const lines = items
    .map((line) => ({ line, item: findMenuItem(line.itemId) }))
    .filter((entry): entry is { line: { itemId: string; qty: number }; item: NonNullable<ReturnType<typeof findMenuItem>> } => Boolean(entry.item))

  return (
    <div className={`drawer${open ? ' drawer--open' : ''}`} aria-hidden={!open}>
      <div className="drawer__overlay" onClick={onClose} />
      <aside
        className="drawer__panel"
        role="dialog"
        aria-modal="true"
        aria-label="Корзина"
        tabIndex={-1}
      >
        <header className="drawer__head">
          <div className="drawer__title-wrap">
            <h2 className="drawer__title">Корзина</h2>
            <span className="drawer__count">{totalCount}</span>
          </div>
          <button type="button" className="drawer__close" onClick={onClose} aria-label="Закрыть корзину">
            <CloseIcon />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="drawer__empty">
            <CartIcon width={52} height={52} strokeWidth={1.2} className="drawer__empty-icon" />
            <p className="drawer__empty-title">Корзина пока пуста</p>
            <p className="drawer__empty-text">Загляните в меню — там много вкусного.</p>
            <a className="btn btn--primary" href="#menu" onClick={onClose}>
              Перейти к меню
            </a>
          </div>
        ) : (
          <>
            <ul className="drawer__list">
              {lines.map(({ line, item }) => (
                <li key={line.itemId} className="drawer-item">
                  <div className={`drawer-item__photo tone-${item.tone}`}>
                    {item.image ? (
                      <img src={item.image} alt={item.title} />
                    ) : (
                      <span aria-hidden="true">{item.emoji}</span>
                    )}
                  </div>
                  <div className="drawer-item__info">
                    <div className="drawer-item__top">
                      <h3 className="drawer-item__title">{item.title}</h3>
                      <button
                        type="button"
                        className="drawer-item__remove"
                        onClick={() => remove(line.itemId)}
                        aria-label={`Удалить «${item.title}» из корзины`}
                      >
                        <CloseIcon width={16} height={16} />
                      </button>
                    </div>
                    <div className="drawer-item__bottom">
                      <div className="stepper">
                        <button
                          type="button"
                          className="stepper__btn stepper__btn--sm"
                          onClick={() => decrement(line.itemId)}
                          aria-label={`Уменьшить «${item.title}»`}
                        >
                          <MinusIcon width={14} height={14} />
                        </button>
                        <span className="stepper__value">{line.qty}</span>
                        <button
                          type="button"
                          className="stepper__btn stepper__btn--sm"
                          onClick={() => add(line.itemId)}
                          aria-label={`Увеличить «${item.title}»`}
                          disabled={line.qty >= 99}
                        >
                          <PlusIcon width={14} height={14} />
                        </button>
                      </div>
                      <span className="drawer-item__price">{formatPrice(item.price * line.qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="drawer__foot">
              {notice && <p className="drawer__notice">{notice}</p>}
              <div className="drawer__total">
                <span>Итого</span>
                <strong>{formatPrice(totalPrice)}</strong>
              </div>
              <button
                type="button"
                className="btn btn--primary drawer__checkout"
                onClick={() => setNotice('Оформление заказа скоро появится — сейчас это визуальная версия корзины.')}
              >
                Оформить заказ
              </button>
              <button type="button" className="drawer__clear" onClick={clear}>
                Очистить корзину
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}
