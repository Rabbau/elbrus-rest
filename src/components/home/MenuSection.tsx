import type { Category, MenuItem } from '../../types/menu'
import { ProductCard } from './ProductCard'

interface MenuSectionProps {
  category: Category
  items: MenuItem[]
}

export function MenuSection({ category, items }: MenuSectionProps) {
  return (
    <section className="section menu-section" id={category.id}>
      <div className="container">
        <div className="section__head">
          <h2 className="section__title">{category.title}</h2>
        </div>
        <div className="cards-grid">
          {items.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
