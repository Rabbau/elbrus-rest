import { describe, expect, it } from 'vitest'
import {
  extractPhoneDigits,
  formatItemsCount,
  formatPersons,
  formatPhoneInput,
  formatPrice,
  formatWeight,
  isCompletePhone,
  pluralize,
} from './format'

const normalizeSpaces = (value) => value.replace(/\u00a0/g, ' ')

describe('formatPrice', () => {
  it('форматирует цены в формате «1 640 ₽»', () => {
    expect(normalizeSpaces(formatPrice(1640))).toBe('1 640 ₽')
    expect(normalizeSpaces(formatPrice(420))).toBe('420 ₽')
    expect(normalizeSpaces(formatPrice(0))).toBe('0 ₽')
  })

  it('округляет дробные значения и безопасно обрабатывает мусор', () => {
    expect(normalizeSpaces(formatPrice(199.6))).toBe('200 ₽')
    expect(formatPrice('abc')).toBe('0 ₽')
    expect(formatPrice(undefined)).toBe('0 ₽')
  })
})

describe('formatWeight', () => {
  it('добавляет граммы', () => {
    expect(normalizeSpaces(formatWeight(250))).toBe('250 г')
    expect(normalizeSpaces(formatWeight(1250))).toBe('1 250 г')
  })
})

describe('pluralize и подписи количества', () => {
  it('правильно склоняет товары', () => {
    expect(formatItemsCount(0)).toBe('0 товаров')
    expect(formatItemsCount(1)).toBe('1 товар')
    expect(formatItemsCount(2)).toBe('2 товара')
    expect(formatItemsCount(4)).toBe('4 товара')
    expect(formatItemsCount(5)).toBe('5 товаров')
    expect(formatItemsCount(11)).toBe('11 товаров')
    expect(formatItemsCount(21)).toBe('21 товар')
    expect(formatItemsCount(22)).toBe('22 товара')
    expect(formatItemsCount(25)).toBe('25 товаров')
    expect(formatItemsCount(101)).toBe('101 товар')
    expect(formatItemsCount(111)).toBe('111 товаров')
  })

  it('правильно склоняет персон', () => {
    expect(formatPersons(1)).toBe('1 персона')
    expect(formatPersons(2)).toBe('2 персоны')
    expect(formatPersons(5)).toBe('5 персон')
    expect(pluralize(3, ['год', 'года', 'лет'])).toBe('года')
  })
})

describe('телефонная маска', () => {
  it('извлекает 11 цифр и заменяет ведущую 8 на 7', () => {
    expect(extractPhoneDigits('8 (900) 555-35-35')).toBe('79005553535')
    expect(extractPhoneDigits('9005553535')).toBe('79005553535')
    expect(extractPhoneDigits('+7 900 555 35 35')).toBe('79005553535')
    expect(extractPhoneDigits('')).toBe('')
    expect(extractPhoneDigits('abc')).toBe('')
  })

  it('ограничивает номер 11 цифрами', () => {
    expect(extractPhoneDigits('+7 (900) 555-35-35 999')).toBe('79005553535')
    expect(extractPhoneDigits('79999999999999')).toBe('79999999999')
  })

  it('форматирует номер по маске +7 (999) 999-99-99', () => {
    expect(formatPhoneInput('')).toBe('')
    expect(formatPhoneInput('7')).toBe('+7')
    expect(formatPhoneInput('7900')).toBe('+7 (900)')
    expect(formatPhoneInput('7900555')).toBe('+7 (900) 555')
    expect(formatPhoneInput('79005553535')).toBe('+7 (900) 555-35-35')
    expect(formatPhoneInput('8 900 555 35 35')).toBe('+7 (900) 555-35-35')
    expect(formatPhoneInput('+7 (900) 555-35-35')).toBe('+7 (900) 555-35-35')
  })

  it('считает номер полным только при совпадении с маской', () => {
    expect(isCompletePhone('+7 (900) 555-35-35')).toBe(true)
    expect(isCompletePhone('+7 (900) 555-35-3')).toBe(false)
    expect(isCompletePhone('8 900 555 35 35')).toBe(false)
    expect(isCompletePhone('')).toBe(false)
  })
})
