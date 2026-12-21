export type CategorySlug =
  | 'cold'
  | 'hot'
  | 'meat'
  | 'soups'
  | 'fish'
  | 'grill'
  | 'signature'
  | 'drinks'

export type DishTone = 'meat' | 'fish' | 'soup' | 'salad' | 'grill' | 'drink' | 'hot'

export interface Category {
  id: CategorySlug
  title: string
}

export interface MenuItem {
  id: string
  categoryId: CategorySlug
  title: string
  description: string
  weight: number
  weightUnit: 'г' | 'мл'
  price: number
  /** Путь к фотографии блюда. Пока не задан — рисуем тёмную заглушку */
  image?: string
  /** Оттенок тёмной заглушки, пока нет фото */
  tone: DishTone
}

export interface CartLine {
  itemId: string
  qty: number
}
