import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { getCategoryProducts, settings } from '../../data/menu'
import { formatItemsCount, formatPrice, formatWeight } from '../../lib/format'
import { useCart } from '../../store/cartStore'
import { Carousel } from '../catalog/Carousel'
import { ProductCard } from '../catalog/ProductCard'
import { Button } from '../ui/Button'
import { Stepper } from '../ui/Stepper'
import { EmptyCartModal } from './EmptyCartModal'
import styles from './CartPage.module.css'

const addons = getCategoryProducts('drinks')

export function CartPage() {
  const location = useLocation()
  return <CartContent key={location.key} />
}

function CartContent() {
  const { items, totalCount, totalPrice, add, decrement, remove } = useCart()
  const navigate = useNavigate()
  const [isModalOpen, setIsModalOpen] = useState(totalCount === 0)

  const goToMenu = () => {
    setIsModalOpen(false)
    navigate('/#cold')
  }

  const handleDecrement = (productId, qty) => {
    if (qty === 1 && totalCount === 1) {
      setIsModalOpen(true)
    }
    decrement(productId)
  }

  const handleRemove = (productId, qty) => {
    if (totalCount - qty === 0) {
      setIsModalOpen(true)
    }
    remove(productId)
  }

  const belowMinOrder = settings.minOrder > 0 && totalPrice < settings.minOrder
  const remainingForFreeDelivery = Math.max(0, settings.freeDeliveryFrom - totalPrice)

  return (
    <>
      <div className={`page ${styles.page}`}>
        <div className="container">
          <Link className={styles.backLink} to="/#cold">
            <span aria-hidden="true">←</span> К выбору блюда
          </Link>

          <div className={styles.head}>
            <h1 className="bar-title">Корзина</h1>
            {totalCount > 0 ? (
              <span className={styles.count}>в корзине {formatItemsCount(totalCount)}</span>
            ) : null}
          </div>

          {totalCount === 0 ? (
            <section className={styles.emptyState} aria-label="Пустая корзина">
              <h2 className={styles.emptyTitle}>В корзине пока пусто</h2>
              <p className={styles.emptyText}>
                Загляните в меню: там холодные и горячие закуски, супы, блюда на гриле и напитки.
                Добавьте то, что нравится, и возвращайтесь к оформлению.
              </p>
              <Button size="lg" onClick={goToMenu}>
                Перейти в меню
              </Button>
            </section>
          ) : (
            <>
              <ul className={styles.items} aria-label="Блюда в корзине">
                {items.map(({ productId, product, qty, lineTotal }) => (
                  <li key={productId} className={styles.item}>
                    <Link
                      to={`/product/${productId}`}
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

                    <div className={styles.info}>
                      <Link to={`/product/${productId}`} className={styles.itemTitle}>
                        {product.title}
                      </Link>
                      <p className={styles.itemDescription}>{product.description}</p>
                      <p className={styles.itemMeta}>
                        {formatWeight(product.weightG)} · {formatPrice(product.price)} за шт.
                      </p>
                    </div>

                    <div className={styles.controls}>
                      <Stepper
                        variant="round"
                        size="sm"
                        value={qty}
                        onDecrement={() => handleDecrement(productId, qty)}
                        onIncrement={() => add(productId)}
                        ariaLabel={`Количество блюда «${product.title}»`}
                      />
                      <span className={styles.lineTotal}>{formatPrice(lineTotal)}</span>
                      <button
                        type="button"
                        className={styles.remove}
                        onClick={() => handleRemove(productId, qty)}
                        aria-label={`Удалить «${product.title}» из корзины`}
                      >
                        <span aria-hidden="true">×</span>
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <aside className={styles.summary} aria-label="Итог заказа">
                <div className={styles.totalRow}>
                  <span>Итого:</span>
                  <strong>{formatPrice(totalPrice)}</strong>
                </div>

                {settings.freeDeliveryFrom > 0 ? (
                  <p className={styles.deliveryNote}>
                    {remainingForFreeDelivery > 0
                      ? `До бесплатной доставки не хватает: ${formatPrice(remainingForFreeDelivery)}`
                      : 'Доставка бесплатная'}
                  </p>
                ) : null}

                <p className={styles.minOrderNote}>
                  Минимальная сумма заказа:{' '}
                  {settings.minOrder > 0 ? formatPrice(settings.minOrder) : 'не установлена'}
                </p>

                {belowMinOrder ? (
                  <p className={styles.minOrderError} role="alert">
                    Минимальный заказ — {formatPrice(settings.minOrder)}. Добавьте блюд ещё на{' '}
                    {formatPrice(settings.minOrder - totalPrice)}.
                  </p>
                ) : null}

                <div className={styles.summaryActions}>
                  <Button size="lg" onClick={() => navigate('/checkout')} disabled={belowMinOrder}>
                    Оформить заказ
                  </Button>
                </div>
              </aside>

              <section className={styles.addons} aria-labelledby="addons-title">
                <h2 id="addons-title" className={`bar-title ${styles.addonsTitle}`}>
                  Добавить к заказу
                </h2>
                <Carousel ariaLabel="Напитки, которые можно добавить к заказу">
                  {addons.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </Carousel>
              </section>
            </>
          )}
        </div>
      </div>

      <EmptyCartModal
        open={isModalOpen && totalCount === 0}
        onClose={() => setIsModalOpen(false)}
        onGoMenu={goToMenu}
      />
    </>
  )
}
