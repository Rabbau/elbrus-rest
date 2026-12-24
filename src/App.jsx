import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { HomePage } from './components/pages/HomePage'
import { ProductPage } from './components/pages/ProductPage'
import { CartPage } from './components/pages/CartPage'
import { CheckoutPage } from './components/pages/CheckoutPage'
import { DeliveryPage } from './components/pages/DeliveryPage'
import { NotFoundPage } from './components/pages/NotFoundPage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/delivery" element={<DeliveryPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
