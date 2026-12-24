import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { categories } from '../../data/menu'
import styles from './CategoryNav.module.css'

export function CategoryNav() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const navRef = useRef(null)
  const [activeId, setActiveId] = useState(isHome ? categories[0]?.id : null)

  useEffect(() => {
    if (!isHome) return undefined

    const updateActive = () => {
      const navHeight = navRef.current?.offsetHeight ?? 60
      const sections = categories
        .map((category) => document.getElementById(category.id))
        .filter(Boolean)

      if (sections.length === 0) return

      let currentId = sections[0].id
      for (const section of sections) {
        if (section.getBoundingClientRect().top - navHeight <= 24) {
          currentId = section.id
        } else {
          break
        }
      }

      const scrolledToBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (scrolledToBottom) {
        currentId = sections[sections.length - 1].id
      }

      setActiveId(currentId)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)

    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [isHome])

  const handleClick = (event, categoryId) => {
    if (!isHome) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return

    event.preventDefault()
    const section = document.getElementById(categoryId)
    if (!section) return
    section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setActiveId(categoryId)
    window.history.replaceState(null, '', `#${categoryId}`)
  }

  return (
    <nav ref={navRef} id="menu" className={styles.nav} aria-label="Категории меню">
      <div className={styles.inner}>
        <div className={styles.list}>
          {categories.map((category) => {
            const isActive = isHome && activeId === category.id
            return (
              <Link
                key={category.id}
                to={isHome ? `#${category.id}` : `/#${category.id}`}
                className={`${styles.link} ${isActive ? styles.linkActive : ''}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={(event) => handleClick(event, category.id)}
              >
                {category.title}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
