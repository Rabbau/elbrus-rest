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
          <div className="page-head">
            <div>
              <h1 className="page-title">Корзина</h1>
              <p className="page-lead">
                Проверьте состав заказа. Количество можно изменить прямо здесь — итог
                пересчитается сразу.
              </p>
            </div>
            {totalCount > 0 ? (
              <Link className={styles.backToMenu} to="/#cold">
                <span aria-hidden="true">←</span> Продолжить выбор блюд
              </Link>
            ) : null}
          </div>

          {totalCount === 0 ? (
            <section className={styles.emptyState} aria-label="Пустая корзина">
              <h2 className={styles.emptyTitle}>В корзине пока пусто</h2>
              <p className={styles.emptyText}>
                Загляните в меню: там холодные и горячие закуски, супы, блюда на гриле и
                напитки. Добавьте то, что нравится, и возвращайтесь к оформлению.
              </p>
              <Button size="lg" onClick={goToMenu}>
                Перейти в меню
              </Button>
            </section>
          ) : (
            <>
              <div className={styles.layout}>
                <section className={styles.itemsColumn} aria-label="Блюда в корзине">
                  <div className={styles.itemsHead} aria-hidden="true">
                    <span>Блюдо</span>
                    <span>Количество и стоимость</span>
                  </div>

                  <ul className={styles.items}>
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
                          <p className={styles.itemMeta}>
                            {formatWeight(product.weightG)} · {formatPrice(product.price)} за шт.
                          </p>
                          <p className={styles.itemDescription}>{product.description}</p>
                          <button
                            type="button"
                            className={styles.remove}
                            onClick={() => handleRemove(productId, qty)}
                            aria-label={`Удалить «${product.title}» из корзины`}
                          >
                            Удалить
                          </button>
                        </div>

                        <div className={styles.controls}>
                          <Stepper
                            value={qty}
                            onDecrement={() => handleDecrement(productId, qty)}
                            onIncrement={() => add(productId)}
                            ariaLabel={`Количество блюда «${product.title}»`}
                          />
                          <span className={styles.lineTotal}>{formatPrice(lineTotal)}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>

                <aside className={styles.summary} aria-label="Итог заказа">
                  <h2 className={styles.summaryTitle}>Ваш заказ</h2>

                  <div className={styles.summaryRow}>
                    <span>Товары</span>
                    <span>{formatPrice(totalPrice)}</span>
                  </div>

                  {settings.freeDeliveryFrom > 0 ? (
                    <p className={styles.deliveryNote}>
                      {remainingForFreeDelivery > 0 ? (
                        <>
                          До бесплатной доставки осталось{' '}
                          <strong>{formatPrice(remainingForFreeDelivery)}</strong>
                        </>
                      ) : (
                        <>Доставка бесплатная</>
                      )}
                    </p>
                  ) : null}

                  <div className={styles.totalRow}>
                    <span>Итого</span>
                    <strong>{formatPrice(totalPrice)}</strong>
                  </div>

                  <p className={styles.countNote}>в корзине {formatItemsCount(totalCount)}</p>

                  {belowMinOrder ? (
                    <p className={styles.minOrderError} role="alert">
                      Минимальный заказ — {formatPrice(settings.minOrder)}. Добавьте блюд
                      ещё на {formatPrice(settings.minOrder - totalPrice)}.
                    </p>
                  ) : null}

                  <Button
                    size="lg"
                    block
                    onClick={() => navigate('/checkout')}
                    disabled={belowMinOrder}
                  >
                    Оформить заказ
                  </Button>

                  <p className={styles.summaryHint}>
                    Способ получения, адрес и оплату выберете на следующем шаге
                  </p>
                </aside>
              </div>

              <section className={styles.addons} aria-labelledby="addons-title">
                <div className={styles.addonsHead}>
                  <div>
                    <span className="section-eyebrow">Приятное дополнение</span>
                    <h2 id="addons-title" className={styles.addonsTitle}>
                      Добавить к заказу
                    </h2>
                  </div>
                  <span className={styles.addonsNote}>Напитки к вашему столу</span>
                </div>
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
