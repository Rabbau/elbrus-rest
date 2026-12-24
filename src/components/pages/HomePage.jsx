import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { categories, getCategoryProducts } from '../../data/menu'
import { Carousel } from '../catalog/Carousel'
import { ProductCard } from '../catalog/ProductCard'
import { CategoryNav } from '../layout/CategoryNav'
import { Hero } from './Hero'
import { About } from './About'
import { Contacts } from './Contacts'
import styles from './HomePage.module.css'

export function HomePage() {
  const { hash, key } = useLocation()

  useEffect(() => {
    if (!hash) return undefined
    const targetId = decodeURIComponent(hash.slice(1))
    if (!targetId) return undefined

    let secondFrame = 0
    const firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        const element = document.getElementById(targetId)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      })
    })

    return () => {
      window.cancelAnimationFrame(firstFrame)
      window.cancelAnimationFrame(secondFrame)
    }
  }, [hash, key])

  return (
    <>
      <Hero />
      <CategoryNav />

      <div className={styles.categories}>
        <div className="container">
          {categories.map((category) => {
            const categoryProducts = getCategoryProducts(category.id)
            return (
              <section
                key={category.id}
                id={category.id}
                className={styles.section}
                aria-labelledby={`${category.id}-title`}
              >
                <div className={styles.head}>
                  <h2 id={`${category.id}-title`} className={styles.title}>
                    {category.title}
                  </h2>
                  <span className={styles.count}>
                    {categoryProducts.length}{' '}
                    {categoryProducts.length === 1 ? 'блюдо' : categoryProducts.length < 5 ? 'блюда' : 'блюд'}
                  </span>
                </div>

                <Carousel ariaLabel={`Блюда категории «${category.title}»`}>
                  {categoryProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </Carousel>
              </section>
            )
          })}
        </div>
      </div>

      <About />
      <Contacts />
    </>
  )
}
