import { useMemo } from 'react'
import { create } from 'zustand'
import { findProduct, isProductId } from '../data/menu'

export const CART_STORAGE_KEY = 'logos-cart-v1'
export const MAX_QTY = 99

const isPlainObject = (value) =>
  value !== null && typeof value === 'object' && !Array.isArray(value)

export const parseStoredCart = (raw, productExists = isProductId) => {
  if (typeof raw !== 'string' || raw.trim() === '') return {}

  let parsed
  try {
    parsed = JSON.parse(raw)
  } catch {
    return {}
  }

  if (!isPlainObject(parsed)) return {}

  const result = {}
  for (const [productId, value] of Object.entries(parsed)) {
    if (!productExists(productId)) continue
    if (typeof value !== 'number' || !Number.isFinite(value)) continue
    const qty = Math.floor(value)
    if (qty <= 0) continue
    result[productId] = Math.min(MAX_QTY, qty)
  }
  return result
}

export const readStoredCart = () => {
  if (typeof window === 'undefined') return {}
  try {
    return parseStoredCart(window.localStorage.getItem(CART_STORAGE_KEY))
  } catch {
    return {}
  }
}

const persistCart = (items) => {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  } catch (error) {
    void error
  }
}

export const useCartStore = create((set) => ({
  items: readStoredCart(),

  add: (productId) =>
    set((state) => {
      if (!isProductId(productId)) return state
      const current = state.items[productId] ?? 0
      if (current >= MAX_QTY) return state
      return { items: { ...state.items, [productId]: current + 1 } }
    }),

  decrement: (productId) =>
    set((state) => {
      const current = state.items[productId] ?? 0
      if (current <= 0) return state
      if (current === 1) {
        const next = { ...state.items }
        delete next[productId]
        return { items: next }
      }
      return { items: { ...state.items, [productId]: current - 1 } }
    }),

  setQty: (productId, qty) =>
    set((state) => {
      if (!isProductId(productId)) return state
      const numericQty = Number(qty)
      if (!Number.isFinite(numericQty)) return state
      const nextQty = Math.min(MAX_QTY, Math.max(0, Math.floor(numericQty)))
      if (nextQty <= 0) {
        if (!(productId in state.items)) return state
        const next = { ...state.items }
        delete next[productId]
        return { items: next }
      }
      if (state.items[productId] === nextQty) return state
      return { items: { ...state.items, [productId]: nextQty } }
    }),

  remove: (productId) =>
    set((state) => {
      if (!(productId in state.items)) return state
      const next = { ...state.items }
      delete next[productId]
      return { items: next }
    }),

  clear: () =>
    set((state) => (Object.keys(state.items).length === 0 ? state : { items: {} })),
}))

if (typeof window !== 'undefined') {
  useCartStore.subscribe((state, previousState) => {
    if (state.items !== previousState.items) {
      persistCart(state.items)
    }
  })

  window.addEventListener('storage', (event) => {
    if (event.key !== CART_STORAGE_KEY) return
    const items = parseStoredCart(event.newValue)
    const current = useCartStore.getState().items
    if (JSON.stringify(current) !== JSON.stringify(items)) {
      useCartStore.setState({ items })
    }
  })
}

export const selectCart = (itemsMap) => {
  const items = []
  let totalCount = 0
  let totalPrice = 0

  for (const [productId, qty] of Object.entries(itemsMap)) {
    const product = findProduct(productId)
    if (!product || qty <= 0) continue
    const lineTotal = product.price * qty
    items.push({ productId, product, qty, lineTotal })
    totalCount += qty
    totalPrice += lineTotal
  }

  return { items, totalCount, totalPrice }
}

export const useCart = () => {
  const itemsMap = useCartStore((state) => state.items)
  const add = useCartStore((state) => state.add)
  const decrement = useCartStore((state) => state.decrement)
  const setQty = useCartStore((state) => state.setQty)
  const remove = useCartStore((state) => state.remove)
  const clear = useCartStore((state) => state.clear)

  const cart = useMemo(() => selectCart(itemsMap), [itemsMap])

  return {
    ...cart,
    map: itemsMap,
    getQty: (productId) => itemsMap[productId] ?? 0,
    add,
    decrement,
    setQty,
    remove,
    clear,
  }
}
