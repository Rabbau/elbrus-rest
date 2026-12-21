export const formatPrice = (value: number): string =>
  `${new Intl.NumberFormat('ru-RU').format(value)} ₽`

export const formatWeight = (weight: number, unit: 'г' | 'мл'): string =>
  `Вес: ${weight} ${unit}`
