import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { CART_STORAGE_KEY, useCartStore } from '../../store/cartStore'
import { CheckoutPage } from './CheckoutPage'

const renderCheckout = () =>
  render(
    <MemoryRouter initialEntries={['/checkout']}>
      <Routes>
        <Route path="/cart" element={<div>Страница корзины</div>} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/" element={<div>Главная</div>} />
      </Routes>
    </MemoryRouter>,
  )

const seedCart = () => {
  useCartStore.setState({ items: { 'cold-greek': 2 } })
}

describe('CheckoutPage', () => {
  beforeEach(() => {
    window.localStorage.clear()
    useCartStore.setState({ items: {} })
  })

  it('перенаправляет в корзину, если корзина пуста', () => {
    renderCheckout()
    expect(screen.getByText('Страница корзины')).toBeInTheDocument()
  })

  it('показывает ошибки обязательных полей и фокусирует первое невалидное', async () => {
    const user = userEvent.setup({ pointerEventsCheck: 0 })
    seedCart()
    renderCheckout()

    const submit = screen.getByRole('button', { name: 'Оформить заказ' })
    expect(submit).toBeDisabled()

    await user.click(screen.getByRole('checkbox'))
    expect(submit).toBeEnabled()
    await user.click(submit)

    expect(screen.getByText('Укажите имя', { exact: false })).toBeInTheDocument()
    const nameInput = screen.getByLabelText(/^Имя/)
    expect(nameInput).toHaveAttribute('aria-invalid', 'true')
    await waitFor(() => expect(nameInput).toHaveFocus())
  })

  it('переключает способ получения и оплаты, скрывая лишние поля', async () => {
    const user = userEvent.setup({ pointerEventsCheck: 0 })
    seedCart()
    renderCheckout()

    expect(screen.getByLabelText(/^Укажите улицу/)).toBeInTheDocument()
    await user.click(screen.getByRole('radio', { name: 'Самовывоз' }))
    expect(screen.queryByLabelText(/^Укажите улицу/)).not.toBeInTheDocument()
    expect(screen.queryByLabelText(/^Номер дома/)).not.toBeInTheDocument()

    await user.click(screen.getByRole('radio', { name: /Наличными/ }))
    expect(screen.getByLabelText(/^Сдача с/)).toBeInTheDocument()

    await user.click(screen.getByRole('radio', { name: /^Ко времени/ }))
    expect(
      screen.getByLabelText(/^Укажите время/, { selector: 'input[type="time"]' }),
    ).toBeInTheDocument()
  })

  it('оформляет заказ: показывает номер, очищает корзину и localStorage', async () => {
    const user = userEvent.setup({ pointerEventsCheck: 0 })
    seedCart()
    renderCheckout()

    await user.type(screen.getByLabelText(/^Имя/), 'Алексей')
    await user.type(screen.getByLabelText(/^Телефон/), '9005553535')
    expect(screen.getByLabelText(/^Телефон/)).toHaveValue('+7 (900) 555-35-35')

    await user.type(screen.getByLabelText(/^Укажите улицу/), 'улица Корабельщиков')
    await user.type(screen.getByLabelText(/^Номер дома/), '69')
    await user.click(screen.getByRole('checkbox'))
    await user.click(screen.getByRole('button', { name: 'Оформить заказ' }))

    expect(screen.getByText('Спасибо за заказ!')).toBeInTheDocument()
    expect(screen.getByText(/^LG-\d{8}-\d{4}$/)).toBeInTheDocument()
    expect(screen.getByText('Доставка: улица Корабельщиков, д. 69')).toBeInTheDocument()
    expect(useCartStore.getState().items).toEqual({})
    expect(JSON.parse(window.localStorage.getItem(CART_STORAGE_KEY))).toEqual({})
  })

  it('не отправляет форму с неполным телефоном и временем вне графика', async () => {
    const user = userEvent.setup({ pointerEventsCheck: 0 })
    seedCart()
    renderCheckout()

    await user.type(screen.getByLabelText(/^Имя/), 'Алексей')
    await user.type(screen.getByLabelText(/^Телефон/), '900555')
    await user.type(screen.getByLabelText(/^Укажите улицу/), 'улица Корабельщиков')
    await user.type(screen.getByLabelText(/^Номер дома/), '69')
    await user.click(screen.getByRole('radio', { name: /^Ко времени/ }))
    const timeInput = screen.getByLabelText(/^Укажите время/, {
      selector: 'input[type="time"]',
    })
    await user.type(timeInput, '09:00')
    await user.click(screen.getByRole('checkbox'))
    await user.click(screen.getByRole('button', { name: 'Оформить заказ' }))

    expect(screen.queryByText(/Спасибо за заказ/)).not.toBeInTheDocument()
    expect(useCartStore.getState().items).toEqual({ 'cold-greek': 2 })
    expect(screen.getAllByRole('alert').length).toBeGreaterThanOrEqual(2)
  })
})
