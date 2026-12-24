import { Link } from 'react-router-dom'
import { useCart } from '../../store/cartStore'
import { formatPrice, formatWeight } from '../../lib/format'
import { Button } from '../ui/Button'
import { CartIcon } from '../ui/Icons'
import { Stepper } from '../ui/Stepper'
import styles from './ProductCard.module.css'

export function ProductCard({ product }) {
  const { getQty, add, decrement } = useCart()
  const qty = getQty(product.id)

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Link
          to={`/product/${product.id}`}
          className={styles.imageLink}
          aria-label={`Открыть карточку блюда «${product.title}»`}
        >
          <img
            className={styles.image}
            src={product.image}
            alt={product.title}
            width="800"
            height="600"
          />
        </Link>

        <span className={styles.weight}>{formatWeight(product.weightG)}</span>
        {qty > 0 ? (
          <span className={styles.qtyBadge} aria-label={`В корзине: ${qty}`}>
            {qty}
          </span>
        ) : null}
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>
          <Link to={`/product/${product.id}`} className={styles.titleLink}>
            {product.title}
          </Link>
        </h3>

        <p className={styles.description}>{product.description}</p>

        <div className={styles.footer}>
          {qty === 0 ? (
            <>
              <span className={styles.price}>{formatPrice(product.price)}</span>
              <Button
                className={styles.addBtn}
                onClick={() => add(product.id)}
                aria-label={`Добавить в корзину: ${product.title}`}
              >
                <CartIcon width={17} height={17} />
                В корзину
              </Button>
            </>
          ) : (
            <Stepper
              className={styles.stepper}
              value={qty}
              onDecrement={() => decrement(product.id)}
              onIncrement={() => add(product.id)}
              center={formatPrice(product.price)}
              ariaLabel={`Количество блюда «${product.title}»`}
            />
          )}
        </div>
      </div>
    </article>
  )
}
