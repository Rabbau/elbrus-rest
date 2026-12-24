const priceFormatter = new Intl.NumberFormat('ru-RU')

export const formatPrice = (value) => `${priceFormatter.format(Math.round(Number(value) || 0))} ₽`

export const formatWeight = (weightG) => `${weightFormatter(weightG)} г`

const weightFormatter = (value) => priceFormatter.format(Number(value) || 0)

export const pluralize = (count, forms) => {
  const abs = Math.abs(Math.trunc(Number(count) || 0))
  const mod10 = abs % 10
  const mod100 = abs % 100
  if (mod10 === 1 && mod100 !== 11) return forms[0]
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return forms[1]
  return forms[2]
}

export const formatItemsCount = (count) =>
  `${count} ${pluralize(count, ['товар', 'товара', 'товаров'])}`

export const formatPersons = (count) =>
  `${count} ${pluralize(count, ['персона', 'персоны', 'персон'])}`

export const extractPhoneDigits = (value) => {
  let digits = String(value ?? '').replace(/\D/g, '')
  if (!digits) return ''
  if (digits.startsWith('8')) digits = `7${digits.slice(1)}`
  if (!digits.startsWith('7')) digits = `7${digits}`
  return digits.slice(0, 11)
}

export const formatPhoneInput = (value) => {
  const digits = extractPhoneDigits(value)
  if (!digits) return ''
  const rest = digits.slice(1)
  let result = '+7'
  if (rest.length > 0) result += ` (${rest.slice(0, 3)}`
  if (rest.length >= 3) result += ')'
  if (rest.length > 3) result += ` ${rest.slice(3, 6)}`
  if (rest.length > 6) result += `-${rest.slice(6, 8)}`
  if (rest.length > 8) result += `-${rest.slice(8, 10)}`
  return result
}

export const isCompletePhone = (value) =>
  /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/.test(String(value ?? '').trim())
