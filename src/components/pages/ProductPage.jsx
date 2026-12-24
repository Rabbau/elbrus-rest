import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { categoryTitle, findProduct, getRelatedProducts } from '../../data/menu'
import { formatPrice, formatWeight } from '../../lib/format'
import { useCart } from '../../store/cartStore'
import { ProductCard } from '../catalog/ProductCard'
import { Button } from '../ui/Button'
import { CartIcon } from '../ui/Icons'
import { Stepper } from '../ui/Stepper'
import { NotFoundPage } from './NotFoundPage'
import styles from './ProductPage.module.css'

export function ProductPage() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const product = findProduct(id)
  const { getQty, add, decrement } = useCart()

  if (!product) {
    return (
      <NotFoundPage
        title="Блюдо не найдено"
        description="Такого блюда нет в меню. Возможно, оно было удалено или ссылка устарела."
      />
    )
  }

  const qty = getQty(product.id)
  const related = getRelatedProducts(product.id, 4)
  const nutrition = product.nutrition

  const handleBack = () => {
    if (location.key !== 'default' && window.history.length > 1) {
      navigate(-1)
    } else {
      navigate('/')
    }
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <button className={styles.back} type="button" onClick={handleBack}>
          <span aria-hidden="true">←</span> Вернуться назад
        </button>

        <article className={styles.product}>
          <div className={styles.media}>
            <img
              className={styles.image}
              src={product.image}
              alt={product.title}
              width="800"
              height="600"
            />
          </div>

          <div className={styles.info}>
            <span className={styles.category}>{categoryTitle(product.categoryId)}</span>
            <h1 className={styles.title}>{product.title}</h1>
            <p className={styles.description}>{product.description}</p>
            <p className={styles.weightLine}>
              <span className={styles.weightLabel}>Вес:</span> {formatWeight(product.weightG)}
            </p>

            <div className={styles.buy}>
              <span className={styles.price}>{formatPrice(product.price)}</span>
              {qty === 0 ? (
                <Button
                  size="lg"
                  className={styles.cartBtn}
                  onClick={() => add(product.id)}
                  aria-label={`Добавить в корзину: ${product.title}`}
                >
                  <CartIcon width={19} height={19} />
                  В корзину
                </Button>
              ) : (
                <Stepper
                  variant="round"
                  size="lg"
                  value={qty}
                  onDecrement={() => decrement(product.id)}
                  onIncrement={() => add(product.id)}
                  center={`${qty} шт.`}
                  ariaLabel={`Количество блюда «${product.title}»`}
                />
              )}
            </div>

            <section className={styles.nutritionSection} aria-labelledby="nutrition-title">
              <h2 id="nutrition-title" className="visually-hidden">
                Пищевая ценность и вес
              </h2>
              <dl className={styles.nutritionRow}>
                <div className={styles.nutritionItem}>
                  <dt>Белки</dt>
                  <dd>{nutrition ? `${nutrition.protein} г` : '—'}</dd>
                </div>
                <div className={styles.nutritionItem}>
                  <dt>Жиры</dt>
                  <dd>{nutrition ? `${nutrition.fat} г` : '—'}</dd>
                </div>
                <div className={styles.nutritionItem}>
                  <dt>Углеводы</dt>
                  <dd>{nutrition ? `${nutrition.carbs} г` : '—'}</dd>
                </div>
                <div className={styles.nutritionItem}>
                  <dt>Ккал</dt>
                  <dd>{nutrition ? nutrition.kcal : '—'}</dd>
                </div>
                <div className={styles.nutritionItem}>
                  <dt>Вес</dt>
                  <dd>{formatWeight(product.weightG)}</dd>
                </div>
              </dl>
            </section>
          </div>
        </article>

        <section className={styles.related} aria-labelledby="related-title">
          <div className={styles.relatedHead}>
            <h2 id="related-title" className="bar-title">
              С этим товаром покупают
            </h2>
            <Link className={styles.allLink} to="/#cold">
              Смотреть всё меню
            </Link>
          </div>
          <div className={styles.grid}>
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
