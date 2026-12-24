import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { CategoryNav } from './CategoryNav'
import { Footer } from './Footer'

export function Layout() {
  const { pathname, hash, key } = useLocation()
  const isHome = pathname === '/'

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }
  }, [pathname, hash, key])

  return (
    <>
      <Header />
      {!isHome ? <CategoryNav /> : null}
      <main id="top">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
