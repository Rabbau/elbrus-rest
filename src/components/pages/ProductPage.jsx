import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { categoryTitle, findProduct, getRelatedProducts } from '../../data/menu'
import { formatPrice, formatWeight } from '../../lib/format'
import { useCart } from '../../store/cartStore'
import { ProductCard } from '../catalog/ProductCard'
import { Button } from '../ui/Button'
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

            <div className={styles.meta}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Вес</span>
                <span className={styles.metaValue}>{formatWeight(product.weightG)}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Цена</span>
                <span className={styles.metaValue}>{formatPrice(product.price)}</span>
              </div>
            </div>

            {nutrition ? (
              <section className={styles.nutrition} aria-labelledby="nutrition-title">
                <h2 id="nutrition-title" className={styles.nutritionTitle}>
                  Пищевая ценность
                </h2>
                <dl className={styles.nutritionGrid}>
                  <div className={styles.nutritionItem}>
                    <dt>Белки</dt>
                    <dd>{nutrition.protein} г</dd>
                  </div>
                  <div className={styles.nutritionItem}>
                    <dt>Жиры</dt>
                    <dd>{nutrition.fat} г</dd>
                  </div>
                  <div className={styles.nutritionItem}>
                    <dt>Углеводы</dt>
                    <dd>{nutrition.carbs} г</dd>
                  </div>
                  <div className={styles.nutritionItem}>
                    <dt>Калорийность</dt>
                    <dd>{nutrition.kcal} ккал</dd>
                  </div>
                </dl>
              </section>
            ) : null}

            <div className={styles.buy}>
              {qty === 0 ? (
                <Button size="lg" onClick={() => add(product.id)} aria-label={`Добавить в корзину: ${product.title}`}>
                  В корзину
                </Button>
              ) : (
                <Stepper
                  size="lg"
                  value={qty}
                  onDecrement={() => decrement(product.id)}
                  onIncrement={() => add(product.id)}
                  center={formatPrice(product.price)}
                  badge={qty}
                  ariaLabel={`Количество блюда «${product.title}»`}
                />
              )}
              <span className={styles.buyNote}>
                {qty === 0
                  ? 'Добавьте блюдо в корзину, чтобы оформить заказ'
                  : `В корзине: ${qty} шт.`}
              </span>
            </div>
          </div>
        </article>

        <section className={styles.related} aria-labelledby="related-title">
          <div className={styles.relatedHead}>
            <h2 id="related-title" className={styles.relatedTitle}>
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
