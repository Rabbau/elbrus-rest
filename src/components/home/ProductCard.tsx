import type { MenuItem } from '../../types/menu'
import { useCart } from '../../store/cart'
import { formatPrice, formatWeight } from '../../lib/format'
import { CartIcon, MinusIcon, PlusIcon } from '../../icons'

interface ProductCardProps {
  item: MenuItem
}

export function ProductCard({ item }: ProductCardProps) {
  const { getQty, add, decrement } = useCart()
  const qty = getQty(item.id)

  return (
    <article className={`card${qty > 0 ? ' card--in-cart' : ''}`}>
      <div className={`card__photo tone-${item.tone}`}>
        {item.image ? (
          <img src={item.image} alt={item.title} loading="lazy" />
        ) : (
          <span className="card__emoji" role="img" aria-label={item.title}>
            {item.emoji}
          </span>
        )}
        {qty > 0 && (
          <span className="card__count" aria-label={`В корзине: ${qty}`}>
            {qty}
          </span>
        )}
      </div>

      <div className="card__body">
        <div className="card__head">
          <h3 className="card__title">{item.title}</h3>
          <span className="card__weight">{formatWeight(item.weight, item.weightUnit)}</span>
        </div>
        <p className="card__desc">{item.description}</p>

        <div className="card__footer">
          {qty === 0 ? (
            <>
              <span className="card__price">{formatPrice(item.price)}</span>
              <button
                type="button"
                className="btn btn--primary btn--cart-add"
                onClick={() => add(item.id)}
                aria-label={`Добавить «${item.title}» в корзину`}
              >
                <span>В корзину</span>
                <CartIcon width={17} height={17} />
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="stepper__btn"
                onClick={() => decrement(item.id)}
                aria-label={`Уменьшить количество «${item.title}»`}
              >
                <MinusIcon width={18} height={18} />
              </button>
              <span className="card__price card__price--center">{formatPrice(item.price)}</span>
              <button
                type="button"
                className="stepper__btn"
                onClick={() => add(item.id)}
                aria-label={`Увеличить количество «${item.title}»`}
                disabled={qty >= 99}
              >
                <PlusIcon width={18} height={18} />
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  )
}
