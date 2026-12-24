import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { settings } from '../../data/menu'
import {
  formatItemsCount,
  formatPersons,
  formatPhoneInput,
  formatPrice,
} from '../../lib/format'
import {
  CALL_MODES,
  DELIVERY_METHODS,
  PAYMENT_METHODS,
  TIME_MODES,
  buildOrderPayload,
  createInitialCheckoutValues,
  validateCheckout,
} from '../../lib/validation'
import { useCart } from '../../store/cartStore'
import { Button } from '../ui/Button'
import { Checkbox } from '../ui/Checkbox'
import { ClockIcon } from '../ui/Icons'
import { Input } from '../ui/Input'
import { RadioGroup } from '../ui/RadioGroup'
import { SegmentedControl } from '../ui/SegmentedControl'
import styles from './CheckoutPage.module.css'

const FIELD_IDS = {
  name: 'checkout-name',
  phone: 'checkout-phone',
  street: 'checkout-street',
  house: 'checkout-house',
  cashChangeFrom: 'checkout-cash-change',
  scheduledTime: 'checkout-time',
  persons: 'checkout-persons',
  consent: 'checkout-consent',
}

const FIELD_ORDER = [
  'name',
  'phone',
  'street',
  'house',
  'cashChangeFrom',
  'scheduledTime',
  'persons',
  'consent',
]

const PAYMENT_LABELS = {
  [PAYMENT_METHODS.ONLINE]: 'Оплата онлайн',
  [PAYMENT_METHODS.CARD]: 'Курьеру картой',
  [PAYMENT_METHODS.CASH]: 'Наличными',
}

const DELIVERY_OPTIONS = [
  { value: DELIVERY_METHODS.DELIVERY, label: 'Доставка' },
  { value: DELIVERY_METHODS.PICKUP, label: 'Самовывоз' },
]

const PAYMENT_OPTIONS = [
  { value: PAYMENT_METHODS.ONLINE, label: 'Оплата онлайн' },
  { value: PAYMENT_METHODS.CARD, label: 'Курьеру картой' },
  { value: PAYMENT_METHODS.CASH, label: 'Наличными' },
]

const TIME_OPTIONS = [
  {
    value: TIME_MODES.ASAP,
    label: 'В ближайшее время',
    hint: `В течение ${settings.deliveryMinutes} минут`,
  },
  { value: TIME_MODES.SCHEDULED, label: 'Ко времени', hint: 'С 10:00 до 21:00' },
]

const CALL_OPTIONS = [
  { value: CALL_MODES.NO_CALL, label: 'Не перезванивать' },
  { value: CALL_MODES.CALL, label: 'Потребуется звонок оператора' },
]

const makeOrderNumber = () => {
  const now = new Date()
  const date = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('')
  const random = Math.floor(1000 + Math.random() * 9000)
  return `LG-${date}-${random}`
}

const formatAddress = (address) => {
  if (!address) return ''
  const street = address.street.trim()
  const streetText = /^(ул\.|улица)/i.test(street) ? street : `ул. ${street}`
  const parts = [streetText, `д. ${address.house}`]
  if (address.apartment) parts.push(`кв. ${address.apartment}`)
  if (address.entrance) parts.push(`подъезд ${address.entrance}`)
  if (address.floor) parts.push(`этаж ${address.floor}`)
  return parts.join(', ')
}

function OrderConfirmation({ order, onHome, onMenu }) {
  const isDelivery = order.delivery.method === DELIVERY_METHODS.DELIVERY

  return (
    <section className={styles.confirmation} aria-labelledby="confirmation-title">
      <span className={styles.confirmMark} aria-hidden="true">
        <svg viewBox="0 0 32 32" width="34" height="34">
          <path
            d="M7 16.5 13.2 22.5 25 10"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      <span className="section-eyebrow">Заказ принят</span>
      <h1 id="confirmation-title" className="page-title">
        Спасибо за заказ!
      </h1>
      <p className={styles.confirmText}>
        Мы получили заказ и свяжемся с вами по телефону {order.customer.phone}, чтобы подтвердить
        детали.
      </p>

      <div className={styles.orderNumber}>
        <span>Номер заказа</span>
        <strong>{order.number}</strong>
      </div>

      <dl className={styles.confirmDetails}>
        <div>
          <dt>Стоимость заказа</dt>
          <dd>{formatPrice(order.totalPrice)}</dd>
        </div>
        <div>
          <dt>Получение</dt>
          <dd>
            {isDelivery
              ? `Доставка: ${formatAddress(order.delivery.address)}`
              : 'Самовывоз: ул. Корабельщиков, 69'}
          </dd>
        </div>
        <div>
          <dt>Оплата</dt>
          <dd>{PAYMENT_LABELS[order.payment.method]}</dd>
        </div>
        <div>
          <dt>Время</dt>
          <dd>
            {order.time.mode === TIME_MODES.SCHEDULED
              ? `Ко времени, ${order.time.scheduledTime}`
              : `В ближайшее время, до ${settings.deliveryMinutes} минут`}
          </dd>
        </div>
        <div>
          <dt>Персоны</dt>
          <dd>{formatPersons(order.persons)}</dd>
        </div>
      </dl>

      <div className={styles.confirmActions}>
        <Button size="lg" onClick={onHome}>
          На главную
        </Button>
        <Button size="lg" variant="secondary" onClick={onMenu}>
          В меню
        </Button>
      </div>
    </section>
  )
}

export function CheckoutPage() {
  const { items, totalCount, totalPrice, clear } = useCart()
  const navigate = useNavigate()
  const [values, setValues] = useState(() => createInitialCheckoutValues())
  const [errors, setErrors] = useState({})
  const [order, setOrder] = useState(null)

  if (!order && totalCount === 0) {
    return <Navigate to="/cart" replace />
  }

  const isDelivery = values.deliveryMethod === DELIVERY_METHODS.DELIVERY
  const isCash = values.payment === PAYMENT_METHODS.CASH
  const isScheduled = values.timeMode === TIME_MODES.SCHEDULED
  const personsValue = Number.parseInt(values.persons, 10) || 1

  const updateField = (field, value) => {
    setValues((previous) => ({ ...previous, [field]: value }))
    setErrors((previous) => {
      if (!previous[field]) return previous
      const next = { ...previous }
      delete next[field]
      return next
    })
  }

  const updateDeliveryMethod = (value) => {
    setValues((previous) => ({ ...previous, deliveryMethod: value }))
    setErrors((previous) => {
      const next = { ...previous }
      delete next.street
      delete next.house
      return next
    })
  }

  const updatePayment = (value) => {
    setValues((previous) => ({ ...previous, payment: value }))
    setErrors((previous) => {
      const next = { ...previous }
      delete next.cashChangeFrom
      return next
    })
  }

  const updateTimeMode = (value) => {
    setValues((previous) => ({ ...previous, timeMode: value }))
    setErrors((previous) => {
      const next = { ...previous }
      delete next.scheduledTime
      return next
    })
  }

  const changePersons = (delta) => {
    const current = Number.parseInt(values.persons, 10)
    const base = Number.isInteger(current) && current >= 1 ? current : 1
    updateField('persons', String(Math.max(1, base + delta)))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateCheckout(values, { totalPrice })
    setErrors(nextErrors)

    const firstInvalidField = FIELD_ORDER.find((field) => nextErrors[field])
    if (firstInvalidField) {
      document.getElementById(FIELD_IDS[firstInvalidField])?.focus()
      return
    }

    const createdOrder = {
      number: makeOrderNumber(),
      ...buildOrderPayload(values, { totalPrice, items }),
      createdAt: new Date().toISOString(),
    }

    setOrder(createdOrder)
    clear()
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
  }

  if (order) {
    return (
      <div className={`page ${styles.page}`}>
        <div className="container">
          <OrderConfirmation
            order={order}
            onHome={() => navigate('/')}
            onMenu={() => navigate('/#cold')}
          />
        </div>
      </div>
    )
  }

  return (
    <div className={`page ${styles.page}`}>
      <div className="container">
        <div className={styles.wrap}>
          <Link className={styles.backLink} to="/cart">
            <span aria-hidden="true">←</span> В корзину
          </Link>

          <h1 className={`bar-title ${styles.pageTitle}`}>Оформление заказа</h1>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <section className={styles.block} aria-labelledby="checkout-contacts-title">
              <h2 id="checkout-contacts-title" className={styles.blockTitle}>
                <span className={styles.stepNumber}>1.</span> Контактная информация
              </h2>

              <div className={styles.twoCols}>
                <Input
                  id={FIELD_IDS.name}
                  name="name"
                  label="Имя"
                  required
                  autoComplete="given-name"
                  placeholder="Как к вам обращаться"
                  value={values.name}
                  onChange={(event) => updateField('name', event.target.value)}
                  error={errors.name}
                />
                <Input
                  id={FIELD_IDS.phone}
                  name="phone"
                  label="Телефон"
                  required
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+7 (999) 999-99-99"
                  value={values.phone}
                  onChange={(event) => updateField('phone', formatPhoneInput(event.target.value))}
                  error={errors.phone}
                  hint={errors.phone ? undefined : 'Формат: +7 (999) 999-99-99'}
                />
              </div>
            </section>

            <section className={styles.block} aria-labelledby="checkout-delivery-title">
              <h2 id="checkout-delivery-title" className={styles.blockTitle}>
                <span className={styles.stepNumber}>2.</span> Доставка
              </h2>

              <SegmentedControl
                name="deliveryMethod"
                legend="Способ получения"
                value={values.deliveryMethod}
                onChange={updateDeliveryMethod}
                options={DELIVERY_OPTIONS}
              />

              {isDelivery ? (
                <>
                  <p className={styles.deliveryClock}>
                    <ClockIcon width={17} height={17} />
                    Доставим через {settings.deliveryMinutes} минут
                  </p>

                  <div className={styles.addressGroup}>
                    <h3 className={styles.groupTitle}>Адрес доставки:</h3>

                    <div className={styles.twoCols}>
                      <Input
                        id={FIELD_IDS.street}
                        name="street"
                        label="Укажите улицу"
                        required
                        autoComplete="address-line1"
                        placeholder="Например, улица Корабельщиков"
                        value={values.street}
                        onChange={(event) => updateField('street', event.target.value)}
                        error={errors.street}
                      />
                      <Input
                        id={FIELD_IDS.house}
                        name="house"
                        label="Номер дома"
                        required
                        autoComplete="address-line2"
                        placeholder="Например, 69"
                        value={values.house}
                        onChange={(event) => updateField('house', event.target.value)}
                        error={errors.house}
                      />
                    </div>

                    <div className={styles.threeCols}>
                      <Input
                        name="apartment"
                        label="№ квартиры/офиса"
                        inputMode="numeric"
                        placeholder="Необязательно"
                        value={values.apartment}
                        onChange={(event) => updateField('apartment', event.target.value)}
                      />
                      <Input
                        name="entrance"
                        label="Подъезд"
                        inputMode="numeric"
                        placeholder="Необязательно"
                        value={values.entrance}
                        onChange={(event) => updateField('entrance', event.target.value)}
                      />
                      <Input
                        name="floor"
                        label="Этаж"
                        inputMode="numeric"
                        placeholder="Необязательно"
                        value={values.floor}
                        onChange={(event) => updateField('floor', event.target.value)}
                      />
                    </div>

                    <Input
                      name="comment"
                      label="Комментарий"
                      multiline
                      rows={2}
                      placeholder="Домофон, пожелания к заказу и другие детали"
                      value={values.comment}
                      onChange={(event) => updateField('comment', event.target.value)}
                    />
                  </div>
                </>
              ) : (
                <div className={styles.pickupNote}>
                  <strong>Самовывоз.</strong> Заберите заказ по адресу: Москва, улица
                  Корабельщиков, дом 69. Мы сообщим, когда заказ будет готов.
                </div>
              )}
            </section>

            <section className={styles.block} aria-labelledby="checkout-payment-title">
              <h2 id="checkout-payment-title" className={styles.blockTitle}>
                <span className={styles.stepNumber}>3.</span> Оплатить
              </h2>

              <SegmentedControl
                name="payment"
                legend="Способ оплаты"
                value={values.payment}
                onChange={updatePayment}
                options={PAYMENT_OPTIONS}
              />

              {isCash ? (
                <div className={styles.inlineField}>
                  <Input
                    id={FIELD_IDS.cashChangeFrom}
                    name="cashChangeFrom"
                    label="Сдача с"
                    type="number"
                    min="0"
                    step="1"
                    inputMode="decimal"
                    placeholder="Например, 2000"
                    value={values.cashChangeFrom}
                    onChange={(event) => updateField('cashChangeFrom', event.target.value)}
                    error={errors.cashChangeFrom}
                    hint={
                      errors.cashChangeFrom
                        ? undefined
                        : `Не менее стоимости заказа — ${formatPrice(totalPrice)}. Поле необязательно.`
                    }
                  />
                </div>
              ) : null}
            </section>

            <section className={styles.block} aria-labelledby="checkout-time-title">
              <h2 id="checkout-time-title" className={styles.blockTitle}>
                <span className={styles.stepNumber}>4.</span> Когда доставить
              </h2>

              <div className={styles.twoCols}>
                <div className={styles.stack}>
                  <RadioGroup
                    name="timeMode"
                    legend="Время доставки"
                    value={values.timeMode}
                    onChange={updateTimeMode}
                    options={TIME_OPTIONS}
                  />

                  {isScheduled ? (
                    <Input
                      id={FIELD_IDS.scheduledTime}
                      name="scheduledTime"
                      label="Укажите время"
                      required
                      type="time"
                      min="10:00"
                      max="21:00"
                      value={values.scheduledTime}
                      onChange={(event) => updateField('scheduledTime', event.target.value)}
                      error={errors.scheduledTime}
                      hint={errors.scheduledTime ? undefined : 'Доступно с 10:00 до 21:00'}
                    />
                  ) : null}
                </div>

                <div className={styles.stack}>
                  <div className={styles.personsField}>
                    <label className={styles.personsLabel} htmlFor={FIELD_IDS.persons}>
                      Кол-во персон
                    </label>
                    <div className={styles.personsControl}>
                      <button
                        type="button"
                        className={styles.personsBtn}
                        onClick={() => changePersons(-1)}
                        disabled={personsValue <= 1}
                        aria-label="Уменьшить количество персон"
                      >
                        <span aria-hidden="true">−</span>
                      </button>
                      <input
                        id={FIELD_IDS.persons}
                        name="persons"
                        className={styles.personsInput}
                        type="number"
                        min="1"
                        step="1"
                        inputMode="numeric"
                        value={values.persons}
                        onChange={(event) => updateField('persons', event.target.value)}
                        aria-invalid={errors.persons ? 'true' : undefined}
                        aria-describedby={errors.persons ? `${FIELD_IDS.persons}-error` : undefined}
                      />
                      <button
                        type="button"
                        className={styles.personsBtn}
                        onClick={() => changePersons(1)}
                        aria-label="Увеличить количество персон"
                      >
                        <span aria-hidden="true">+</span>
                      </button>
                    </div>
                    {errors.persons ? (
                      <p
                        id={`${FIELD_IDS.persons}-error`}
                        className={styles.fieldError}
                        role="alert"
                      >
                        {errors.persons}
                      </p>
                    ) : null}
                  </div>

                  <RadioGroup
                    name="callMode"
                    legend="Звонок оператора"
                    value={values.callMode}
                    onChange={(value) => updateField('callMode', value)}
                    options={CALL_OPTIONS}
                  />
                </div>
              </div>
            </section>

            <section className={styles.submitBar} aria-label="Подтверждение заказа">
              <div className={styles.consentRow}>
                <Checkbox
                  id={FIELD_IDS.consent}
                  name="consent"
                  checked={values.consent}
                  onChange={(checked) => updateField('consent', checked)}
                  error={errors.consent}
                  label="Я согласен на обработку персональных данных"
                />
                <a
                  className={styles.privacyLink}
                  href="#"
                  onClick={(event) => event.preventDefault()}
                  title="Политика конфиденциальности появится позже"
                >
                  Политика конфиденциальности
                </a>
              </div>

              <div className={styles.submitRow}>
                <div className={styles.totalBlock}>
                  <span className={styles.totalLabel}>Итого:</span>
                  <strong className={styles.totalValue}>{formatPrice(totalPrice)}</strong>
                  <span className={styles.totalMeta}>
                    в корзине {formatItemsCount(totalCount)}
                  </span>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className={styles.submitBtn}
                  disabled={!values.consent}
                >
                  Оформить заказ
                </Button>
              </div>

              {!values.consent ? (
                <p className={styles.disabledHint}>
                  Отметьте согласие на обработку данных, чтобы продолжить
                </p>
              ) : null}
            </section>
          </form>
        </div>
      </div>
    </div>
  )
}
