import categoriesJson from './categories.json'
import productsJson from './products.json'
import settingsJson from './settings.json'

const basePath = import.meta.env.BASE_URL

export const categories = [...categoriesJson].sort((a, b) => a.order - b.order)
export const products = productsJson.map((product) => ({
  ...product,
  image: `${basePath}${product.image.replace(/^\//, '')}`,
}))
export const settings = settingsJson

const categoryById = new Map(categories.map((category) => [category.id, category]))
const productById = new Map(products.map((product) => [product.id, product]))
const productsByCategory = new Map(
  categories.map((category) => [
    category.id,
    products.filter((product) => product.categoryId === category.id),
  ]),
)

export const isProductId = (id) => typeof id === 'string' && productById.has(id)

export const findProduct = (id) => productById.get(id)

export const findCategory = (id) => categoryById.get(id)

export const getCategoryProducts = (categoryId) => productsByCategory.get(categoryId) ?? []

export const getRelatedProducts = (productId, limit = 4) => {
  const product = findProduct(productId)
  if (!product) return []

  const related = (product.relatedIds ?? [])
    .map((id) => findProduct(id))
    .filter((item) => Boolean(item) && item.id !== productId)

  const unique = []
  const seen = new Set()
  for (const item of related) {
    if (!seen.has(item.id)) {
      seen.add(item.id)
      unique.push(item)
    }
  }

  if (unique.length < limit) {
    for (const item of products) {
      if (unique.length >= limit) break
      if (item.id !== productId && !seen.has(item.id)) {
        seen.add(item.id)
        unique.push(item)
      }
    }
  }

  return unique.slice(0, limit)
}

export const categoryTitle = (categoryId) => categoryById.get(categoryId)?.title ?? ''
