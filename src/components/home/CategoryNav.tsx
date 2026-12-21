import { useEffect, useState } from 'react'
import { categories } from '../../data/menu'

export function CategoryNav() {
  const [active, setActive] = useState<string>(categories[0].id)

  useEffect(() => {
    const sections = categories
      .map((category) => document.getElementById(category.id))
      .filter((el): el is HTMLElement => Boolean(el))

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target.id) setActive(visible[0].target.id)
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <nav className="catnav" aria-label="Категории меню">
      <div className="container catnav__inner">
        {categories.map((category) => (
          <a
            key={category.id}
            href={`#${category.id}`}
            className={`catnav__link${active === category.id ? ' catnav__link--active' : ''}`}
            aria-current={active === category.id ? 'true' : undefined}
            onClick={() => setActive(category.id)}
          >
            {category.title}
          </a>
        ))}
      </div>
    </nav>
  )
}
