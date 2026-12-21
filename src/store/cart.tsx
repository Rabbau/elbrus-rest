import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import type { ReactNode } from 'react'
import type { CartLine } from '../types/menu'
import { findMenuItem } from '../data/menu'

const STORAGE_KEY = 'elbrus-cart-v1'

type CartState = Record<string, number>

type CartAction =
  | { type: 'add'; itemId: string }
  | { type: 'decrement'; itemId: string }
  | { type: 'setQty'; itemId: string; qty: number }
  | { type: 'remove'; itemId: string }
  | { type: 'clear' }

function readInitialState(): CartState {
  if (typeof window === 'undefined') return {}
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return {}
    const state: CartState = {}
    for (const [itemId, qty] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof qty === 'number' && Number.isFinite(qty) && qty > 0 && findMenuItem(itemId)) {
        state[itemId] = Math.min(99, Math.floor(qty))
      }
    }
    return state
  } catch {
    return {}
  }
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'add': {
      const current = state[action.itemId] ?? 0
      if (current >= 99) return state
      return { ...state, [action.itemId]: current + 1 }
    }
    case 'decrement': {
      const current = state[action.itemId] ?? 0
      if (current <= 1) {
        const next = { ...state }
        delete next[action.itemId]
        return next
      }
      return { ...state, [action.itemId]: current - 1 }
    }
    case 'setQty': {
      const qty = Math.min(99, Math.max(0, Math.floor(action.qty)))
      if (qty <= 0) {
        const next = { ...state }
        delete next[action.itemId]
        return next
      }
      return { ...state, [action.itemId]: qty }
    }
    case 'remove': {
      if (!(action.itemId in state)) return state
      const next = { ...state }
      delete next[action.itemId]
      return next
    }
    case 'clear':
      return {}
  }
}

interface CartContextValue {
  items: CartLine[]
  totalCount: number
  totalPrice: number
  getQty: (itemId: string) => number
  add: (itemId: string) => void
  decrement: (itemId: string) => void
  remove: (itemId: string) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, readInitialState)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // localStorage может быть недоступен (приватный режим, квоты) — корзина просто не сохранится
    }
  }, [state])

  const value = useMemo<CartContextValue>(() => {
    const items: CartLine[] = Object.entries(state).map(([itemId, qty]) => ({ itemId, qty }))
    let totalCount = 0
    let totalPrice = 0
    for (const line of items) {
      totalCount += line.qty
      totalPrice += (findMenuItem(line.itemId)?.price ?? 0) * line.qty
    }
    return {
      items,
      totalCount,
      totalPrice,
      getQty: (itemId) => state[itemId] ?? 0,
      add: (itemId) => dispatch({ type: 'add', itemId }),
      decrement: (itemId) => dispatch({ type: 'decrement', itemId }),
      remove: (itemId) => dispatch({ type: 'remove', itemId }),
      clear: () => dispatch({ type: 'clear' }),
    }
  }, [state])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
