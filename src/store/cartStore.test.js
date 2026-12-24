import { beforeEach, describe, expect, it } from 'vitest'
import {
  CART_STORAGE_KEY,
  MAX_QTY,
  parseStoredCart,
  readStoredCart,
  selectCart,
  useCartStore,
} from './cartStore'

const getState = () => useCartStore.getState()

describe('parseStoredCart', () => {
  it('игнорирует повреждённые данные и не-объекты', () => {
    expect(parseStoredCart(null)).toEqual({})
    expect(parseStoredCart('')).toEqual({})
    expect(parseStoredCart('{broken json')).toEqual({})
    expect(parseStoredCart('null')).toEqual({})
    expect(parseStoredCart('[]')).toEqual({})
    expect(parseStoredCart('"string"')).toEqual({})
    expect(parseStoredCart('42')).toEqual({})
  })

  it('игнорирует неизвестные id и некорректные количества', () => {
    const raw = JSON.stringify({
      'cold-greek': 2,
      'unknown-dish': 5,
      'cold-caesar': 0,
      'hot-goose': -3,
      'soup-borscht': '3',
      'fish-salmon': null,
      'meat-lamb': 1.9,
      'grill-pork': MAX_QTY + 50,
    })

    expect(parseStoredCart(raw)).toEqual({
      'cold-greek': 2,
      'meat-lamb': 1,
      'grill-pork': MAX_QTY,
    })
  })

  it('принимает пользовательскую функцию проверки id', () => {
    const raw = JSON.stringify({ a: 1, b: 2 })
    expect(parseStoredCart(raw, (id) => id === 'b')).toEqual({ b: 2 })
  })
})

describe('стор корзины', () => {
  beforeEach(() => {
    window.localStorage.clear()
    useCartStore.setState({ items: {} })
    window.localStorage.clear()
  })

  it('добавляет товар и увеличивает количество', () => {
    getState().add('cold-greek')
    getState().add('cold-greek')
    getState().add('soup-borscht')

    expect(getState().items).toEqual({ 'cold-greek': 2, 'soup-borscht': 1 })
  })

  it('игнорирует неизвестные id', () => {
    getState().add('unknown-dish')
    getState().setQty('unknown-dish', 3)
    expect(getState().items).toEqual({})
  })

  it('не позволяет превысить максимальное количество', () => {
    getState().setQty('cold-greek', MAX_QTY)
    getState().add('cold-greek')
    expect(getState().items['cold-greek']).toBe(MAX_QTY)

    getState().setQty('cold-greek', 1000)
    expect(getState().items['cold-greek']).toBe(MAX_QTY)
  })

  it('уменьшает количество, а при единице удаляет позицию', () => {
    getState().add('cold-greek')
    getState().add('cold-greek')

    getState().decrement('cold-greek')
    expect(getState().items).toEqual({ 'cold-greek': 1 })

    getState().decrement('cold-greek')
    expect(getState().items).toEqual({})
  })

  it('setQty(0) и отрицательное значение удаляют позицию', () => {
    getState().setQty('cold-greek', 3)
    getState().setQty('cold-greek', 0)
    expect(getState().items).toEqual({})

    getState().setQty('cold-greek', 3)
    getState().setQty('cold-greek', -5)
    expect(getState().items).toEqual({})

    getState().setQty('cold-greek', 3)
    getState().setQty('cold-greek', 'abc')
    expect(getState().items).toEqual({ 'cold-greek': 3 })
  })

  it('remove удаляет позицию, clear очищает корзину', () => {
    getState().add('cold-greek')
    getState().add('soup-borscht')

    getState().remove('cold-greek')
    expect(getState().items).toEqual({ 'soup-borscht': 1 })

    getState().clear()
    expect(getState().items).toEqual({})
  })

  it('сохраняет корзину в localStorage после изменений', () => {
    getState().add('cold-greek')
    getState().add('cold-greek')
    getState().add('soup-borscht')

    expect(JSON.parse(window.localStorage.getItem(CART_STORAGE_KEY))).toEqual({
      'cold-greek': 2,
      'soup-borscht': 1,
    })

    getState().remove('cold-greek')
    expect(JSON.parse(window.localStorage.getItem(CART_STORAGE_KEY))).toEqual({
      'soup-borscht': 1,
    })
  })

  it('readStoredCart читает сохранённую корзину и отбрасывает мусор', () => {
    window.localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify({ 'cold-greek': 2, 'unknown-dish': 4, 'hot-goose': -1 }),
    )

    expect(readStoredCart()).toEqual({ 'cold-greek': 2 })
  })
})

describe('selectCart', () => {
  it('считает сумму qty и итог по цене товара', () => {
    const cart = selectCart({
      'cold-greek': 2,
      'soup-borscht': 1,
      'unknown-dish': 7,
      'hot-goose': 0,
    })

    expect(cart.totalCount).toBe(3)
    expect(cart.totalPrice).toBe(1230)
    expect(cart.items).toHaveLength(2)
    expect(cart.items[0]).toMatchObject({
      productId: 'cold-greek',
      qty: 2,
      lineTotal: 840,
    })
  })

  it('возвращает пустую корзину с нулевыми итогами', () => {
    expect(selectCart({})).toEqual({ items: [], totalCount: 0, totalPrice: 0 })
  })
})
