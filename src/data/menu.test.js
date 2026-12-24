import { describe, expect, it } from 'vitest'
import {
  categories,
  categoryTitle,
  findCategory,
  findProduct,
  getCategoryProducts,
  getRelatedProducts,
  isProductId,
  products,
  settings,
} from './menu'

const imageFiles = import.meta.glob('/public/images/*.{svg,png}')

const CATEGORY_IDS = [
  'cold',
  'hot',
  'meat',
  'soups',
  'fish',
  'grill',
  'signature',
  'drinks',
]

describe('данные меню', () => {
  it('содержит 8 категорий в заданном порядке', () => {
    expect(categories.map((category) => category.id)).toEqual(CATEGORY_IDS)
    expect(categories.map((category) => category.order)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8,
    ])
    for (const id of CATEGORY_IDS) {
      expect(findCategory(id)).toBeTruthy()
      expect(categoryTitle(id)).not.toBe('')
    }
  })

  it('содержит по 4 уникальных блюда в каждой категории', () => {
    expect(products).toHaveLength(32)
    const ids = new Set(products.map((product) => product.id))
    expect(ids.size).toBe(products.length)

    for (const category of categories) {
      const items = getCategoryProducts(category.id)
      expect(items).toHaveLength(4)
      expect(items.every((item) => item.categoryId === category.id)).toBe(true)
    }
  })

  it('у каждого блюда заполнены поля контракта и существующее фото', () => {
    for (const product of products) {
      expect(product.title).toBeTruthy()
      expect(product.description).toBeTruthy()
      expect(product.price).toBeGreaterThan(0)
      expect(product.weightG).toBeGreaterThan(0)
      expect(product.nutrition).toEqual({
        protein: expect.any(Number),
        fat: expect.any(Number),
        carbs: expect.any(Number),
        kcal: expect.any(Number),
      })
      expect(product.image).toMatch(/^\/images\//)
      expect(imageFiles[`/public${product.image}`]).toBeTypeOf('function')
    }
  })

  it('relatedIds содержит 4 существующих блюда и не ссылается на само блюдо', () => {
    for (const product of products) {
      expect(product.relatedIds).toHaveLength(4)
      for (const id of product.relatedIds) {
        expect(id).not.toBe(product.id)
        expect(findProduct(id)).toBeTruthy()
      }

      const related = getRelatedProducts(product.id)
      expect(related).toHaveLength(4)
      expect(related.every((item) => item.id !== product.id)).toBe(true)
    }
  })

  it('возвращает 404-признак для неизвестного id', () => {
    expect(isProductId('cold-greek')).toBe(true)
    expect(isProductId('unknown-dish')).toBe(false)
    expect(isProductId(undefined)).toBe(false)
    expect(findProduct('unknown-dish')).toBeUndefined()
    expect(getRelatedProducts('unknown-dish')).toEqual([])
  })

  it('пороги берутся из settings', () => {
    expect(settings).toEqual({
      freeDeliveryFrom: 400,
      minOrder: 0,
      deliveryMinutes: 60,
    })
  })
})
