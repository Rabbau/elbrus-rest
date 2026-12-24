import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { CategoryNav } from './CategoryNav'
import { Footer } from './Footer'
import { UpArrowIcon } from '../ui/Icons'
import styles from './Layout.module.css'

export function Layout() {
  const { pathname, hash, key } = useLocation()
  const isHome = pathname === '/'
  const [showUpButton, setShowUpButton] = useState(false)

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }
  }, [pathname, hash, key])

  useEffect(() => {
    const updateVisibility = () => {
      setShowUpButton(window.scrollY > 480)
    }

    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [pathname])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <Header />
      {!isHome ? <CategoryNav /> : null}
      <main id="top">
        <Outlet />
      </main>
      <Footer />
      {showUpButton ? (
        <button
          type="button"
          className={styles.upBtn}
          onClick={scrollToTop}
          aria-label="Наверх"
          title="Наверх"
        >
          <UpArrowIcon width={20} height={20} />
        </button>
      ) : null}
    </>
  )
}
