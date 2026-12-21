import { useCallback, useState } from 'react'
import { CartProvider } from './store/cart'
import { categories, menuByCategory } from './data/menu'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/home/Hero'
import { CategoryNav } from './components/home/CategoryNav'
import { MenuSection } from './components/home/MenuSection'
import { About } from './components/home/About'
import { Contacts } from './components/home/Contacts'
import { CartDrawer } from './components/cart/CartDrawer'

function HomePage() {
  const [cartOpen, setCartOpen] = useState(false)
  const openCart = useCallback(() => setCartOpen(true), [])
  const closeCart = useCallback(() => setCartOpen(false), [])

  return (
    <>
      <Header onOpenCart={openCart} />
      <main>
        <Hero />
        <CategoryNav />
        <div id="menu" className="menu">
          {categories.map((category) => (
            <MenuSection key={category.id} category={category} items={menuByCategory(category.id)} />
          ))}
        </div>
        <About />
        <Contacts />
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={closeCart} />
    </>
  )
}

export default function App() {
  return (
    <CartProvider>
      <HomePage />
    </CartProvider>
  )
}
