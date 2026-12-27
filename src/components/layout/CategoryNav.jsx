import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { categories } from '../../data/menu'
import { useCart } from '../../store/cartStore'
import styles from './CategoryNav.module.css'

export function CategoryNav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { totalCount } = useCart()
  const isHome = pathname === '/'
  const navRef = useRef(null)
  const listRef = useRef(null)
  const [activeId, setActiveId] = useState(isHome ? categories[0]?.id : null)
  const [stuck, setStuck] = useState(false)

  useEffect(() => {
    const updateStuck = () => {
      const nav = navRef.current
      if (!nav) return
      const nextStuck = window.scrollY > 0 && nav.getBoundingClientRect().top <= 0.5
      setStuck((previous) => (previous === nextStuck ? previous : nextStuck))
    }

    updateStuck()
    window.addEventListener('scroll', updateStuck, { passive: true })
    window.addEventListener('resize', updateStuck)

    return () => {
      window.removeEventListener('scroll', updateStuck)
      window.removeEventListener('resize', updateStuck)
    }
  }, [pathname])

  useEffect(() => {
    if (!isHome) return undefined

    const updateActive = () => {
      const navHeight = navRef.current?.offsetHeight ?? 79
      const sections = categories
        .map((category) => document.getElementById(category.id))
        .filter(Boolean)

      if (sections.length === 0) return

      let currentId = sections[0].id
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= navHeight + 24) {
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

      setActiveId((previous) => (previous === currentId ? previous : currentId))
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)

    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [isHome])

  useEffect(() => {
    const list = listRef.current
    if (!list || !activeId || list.scrollWidth <= list.clientWidth + 1) return
    if (typeof window.matchMedia !== 'function') return
    if (!window.matchMedia('(max-width: 1369px)').matches) return

    const activeLink = list.querySelector(`[data-category-id="${activeId}"]`)
    if (!activeLink) return

    const listRect = list.getBoundingClientRect()
    const linkRect = activeLink.getBoundingClientRect()
    const delta = linkRect.left - listRect.left - (listRect.width - linkRect.width) / 2
    list.scrollTo({ left: list.scrollLeft + delta, behavior: 'smooth' })
  }, [activeId])

  const handleClick = (event, categoryId) => {
    if (!isHome) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return

    event.preventDefault()
    const section = document.getElementById(categoryId)
    if (!section) return
    const navHeight = navRef.current?.offsetHeight ?? 79
    const top = section.getBoundingClientRect().top + window.scrollY - navHeight
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
    setActiveId(categoryId)
    window.history.replaceState(null, '', `#${categoryId}`)
  }

  return (
    <nav
      ref={navRef}
      id="menu"
      className={`${styles.nav} ${stuck ? styles.stuck : ''}`.trim()}
      aria-label="Категории меню"
    >
      <div className={styles.inner}>
        <div className={styles.list} ref={listRef}>
          {categories.map((category) => {
            const isActive = isHome && activeId === category.id
            return (
              <Link
                key={category.id}
                to={isHome ? `#${category.id}` : `/#${category.id}`}
                className={`${styles.link} ${isActive ? styles.linkActive : ''}`.trim()}
                data-category-id={category.id}
                aria-current={isActive ? 'true' : undefined}
                onClick={(event) => handleClick(event, category.id)}
              >
                {category.title}
              </Link>
            )
          })}
        </div>

        {stuck ? <span className={styles.fade} aria-hidden="true" /> : null}

        {stuck ? (
          <button
            type="button"
            className={styles.cartBtn}
            onClick={() => navigate('/cart')}
            aria-label={`Корзина, товаров: ${totalCount}`}
          >
            <span className={styles.cartLabel}>Корзина</span>
            <span className={styles.cartDivider} aria-hidden="true" />
            <span className={styles.cartBadge}>{totalCount}</span>
          </button>
        ) : null}
      </div>
    </nav>
  )
}
