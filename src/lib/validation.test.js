import { describe, expect, it } from 'vitest'
import {
  CALL_MODES,
  DELIVERY_METHODS,
  PAYMENT_METHODS,
  TIME_MODES,
  buildOrderPayload,
  createInitialCheckoutValues,
  isValidScheduledTime,
  validateCheckout,
} from './validation'

const makeValidValues = (overrides = {}) => ({
  ...createInitialCheckoutValues(),
  name: 'Алексей',
  phone: '+7 (900) 555-35-35',
  street: 'улица Корабельщиков',
  house: '69',
  persons: '2',
  consent: true,
  ...overrides,
})

const validate = (overrides = {}, context = { totalPrice: 1200 }) =>
  validateCheckout(makeValidValues(overrides), context)

describe('createInitialCheckoutValues', () => {
  it('задаёт значения по умолчанию по ТЗ', () => {
    const values = createInitialCheckoutValues()
    expect(values.deliveryMethod).toBe(DELIVERY_METHODS.DELIVERY)
    expect(values.payment).toBe(PAYMENT_METHODS.ONLINE)
    expect(values.timeMode).toBe(TIME_MODES.ASAP)
    expect(values.callMode).toBe(CALL_MODES.NO_CALL)
    expect(values.persons).toBe('1')
    expect(values.consent).toBe(false)
  })
})

describe('validateCheckout: обязательные поля', () => {
  it('корректно заполненная форма без ошибок', () => {
    expect(validate()).toEqual({})
  })

  it('требует имя', () => {
    expect(validate({ name: '' }).name).toBeTruthy()
    expect(validate({ name: '   ' }).name).toBeTruthy()
  })

  it('требует телефон и проверяет маску', () => {
    expect(validate({ phone: '' }).phone).toBeTruthy()
    expect(validate({ phone: '+7 (900) 555' }).phone).toBeTruthy()
    expect(validate({ phone: '89005553535' }).phone).toBeTruthy()
    expect(validate({ phone: '+7 (900) 555-35-35' }).phone).toBeUndefined()
  })

  it('требует улицу и номер дома при доставке', () => {
    const errors = validate({
      deliveryMethod: DELIVERY_METHODS.DELIVERY,
      street: ' ',
      house: '',
    })
    expect(errors.street).toBeTruthy()
    expect(errors.house).toBeTruthy()
  })

  it('не требует адрес при самовывозе и игнорирует пустые адресные поля', () => {
    const errors = validate({
      deliveryMethod: DELIVERY_METHODS.PICKUP,
      street: '',
      house: '',
      apartment: '',
      entrance: '',
      floor: '',
      comment: '',
    })
    expect(errors.street).toBeUndefined()
    expect(errors.house).toBeUndefined()
    expect(errors).toEqual({})
  })

  it('необязательные поля адреса и комментарий не вызывают ошибок', () => {
    expect(
      validate({
        apartment: '',
        entrance: '',
        floor: '',
        comment: '',
      }),
    ).toEqual({})
    expect(
      validate({
        apartment: '12',
        entrance: '2',
        floor: '5',
        comment: 'Позвонить за 10 минут',
      }),
    ).toEqual({})
  })
})

describe('validateCheckout: оплата', () => {
  it('онлайн и карта курьеру не требуют поля «Сдача с»', () => {
    expect(validate({ payment: PAYMENT_METHODS.ONLINE, cashChangeFrom: '' })).toEqual({})
    expect(validate({ payment: PAYMENT_METHODS.CARD, cashChangeFrom: '' })).toEqual({})
  })

  it('для наличных «Сдача с» может быть пустой', () => {
    expect(validate({ payment: PAYMENT_METHODS.CASH, cashChangeFrom: '' })).toEqual({})
  })

  it('для наличных «Сдача с» не меньше суммы заказа', () => {
    expect(
      validate({ payment: PAYMENT_METHODS.CASH, cashChangeFrom: '1199' }).cashChangeFrom,
    ).toBeTruthy()
    expect(
      validate({ payment: PAYMENT_METHODS.CASH, cashChangeFrom: '1200' }).cashChangeFrom,
    ).toBeUndefined()
    expect(
      validate({ payment: PAYMENT_METHODS.CASH, cashChangeFrom: '2000' }).cashChangeFrom,
    ).toBeUndefined()
  })

  it('отклоняет некорректное значение «Сдача с»', () => {
    expect(
      validate({ payment: PAYMENT_METHODS.CASH, cashChangeFrom: '-100' }).cashChangeFrom,
    ).toBeTruthy()
    expect(
      validate({ payment: PAYMENT_METHODS.CASH, cashChangeFrom: 'abc' }).cashChangeFrom,
    ).toBeTruthy()
    expect(
      validate({ payment: PAYMENT_METHODS.CASH, cashChangeFrom: '0' }).cashChangeFrom,
    ).toBeTruthy()
  })

  it('игнорирует «Сдача с» для безналичной оплаты', () => {
    expect(
      validate({
        payment: PAYMENT_METHODS.ONLINE,
        cashChangeFrom: '1',
      }).cashChangeFrom,
    ).toBeUndefined()
  })
})

describe('validateCheckout: время', () => {
  it('«В ближайшее время» не требует времени', () => {
    expect(
      validate({ timeMode: TIME_MODES.ASAP, scheduledTime: '' }).scheduledTime,
    ).toBeUndefined()
    expect(validate({ timeMode: TIME_MODES.ASAP, scheduledTime: '03:00' })).toEqual({})
  })

  it('«Ко времени» требует время в пределах 10:00–21:00', () => {
    expect(validate({ timeMode: TIME_MODES.SCHEDULED, scheduledTime: '' }).scheduledTime).toBeTruthy()
    expect(validate({ timeMode: TIME_MODES.SCHEDULED, scheduledTime: '09:59' }).scheduledTime).toBeTruthy()
    expect(validate({ timeMode: TIME_MODES.SCHEDULED, scheduledTime: '21:01' }).scheduledTime).toBeTruthy()
    expect(validate({ timeMode: TIME_MODES.SCHEDULED, scheduledTime: '10:00' }).scheduledTime).toBeUndefined()
    expect(validate({ timeMode: TIME_MODES.SCHEDULED, scheduledTime: '15:30' }).scheduledTime).toBeUndefined()
    expect(validate({ timeMode: TIME_MODES.SCHEDULED, scheduledTime: '21:00' }).scheduledTime).toBeUndefined()
  })

  it('isValidScheduledTime проверяет границы и формат', () => {
    expect(isValidScheduledTime('10:00')).toBe(true)
    expect(isValidScheduledTime('21:00')).toBe(true)
    expect(isValidScheduledTime('09:59')).toBe(false)
    expect(isValidScheduledTime('21:01')).toBe(false)
    expect(isValidScheduledTime('24:00')).toBe(false)
    expect(isValidScheduledTime('9:00')).toBe(false)
    expect(isValidScheduledTime('')).toBe(false)
  })
})

describe('validateCheckout: персоны и согласие', () => {
  it('персоны — целое число от 1', () => {
    expect(validate({ persons: '0' }).persons).toBeTruthy()
    expect(validate({ persons: '-2' }).persons).toBeTruthy()
    expect(validate({ persons: '1.5' }).persons).toBeTruthy()
    expect(validate({ persons: '' }).persons).toBeTruthy()
    expect(validate({ persons: 'abc' }).persons).toBeTruthy()
    expect(validate({ persons: '1' }).persons).toBeUndefined()
    expect(validate({ persons: '8' }).persons).toBeUndefined()
  })

  it('без согласия на обработку данных форма не проходит', () => {
    expect(validate({ consent: false }).consent).toBeTruthy()
    expect(validate({ consent: true }).consent).toBeUndefined()
  })

  it('собирает ошибки сразу по нескольким полям', () => {
    const errors = validate({
      name: '',
      phone: '',
      street: '',
      house: '',
      persons: '0',
      consent: false,
      payment: PAYMENT_METHODS.CASH,
      cashChangeFrom: '10',
    })
    expect(Object.keys(errors).sort()).toEqual(
      ['cashChangeFrom', 'consent', 'house', 'name', 'persons', 'phone', 'street'].sort(),
    )
  })
})

describe('buildOrderPayload', () => {
  it('для доставки сохраняет адрес, оплату и время', () => {
    const values = makeValidValues({
      street: ' улица Корабельщиков ',
      house: ' 69 ',
      apartment: ' 12 ',
      comment: ' Домофон 12 ',
      payment: PAYMENT_METHODS.CASH,
      cashChangeFrom: '2000',
      timeMode: TIME_MODES.SCHEDULED,
      scheduledTime: '18:30',
      callMode: CALL_MODES.CALL,
      persons: '3',
    })
    const items = [{ productId: 'cold-greek', qty: 2 }]
    const payload = buildOrderPayload(values, { totalPrice: 840, items })

    expect(payload).toMatchObject({
      customer: { name: 'Алексей', phone: '+7 (900) 555-35-35' },
      delivery: {
        method: DELIVERY_METHODS.DELIVERY,
        address: {
          street: 'улица Корабельщиков',
          house: '69',
          apartment: '12',
          entrance: '',
          floor: '',
          comment: 'Домофон 12',
        },
      },
      payment: { method: PAYMENT_METHODS.CASH, changeFrom: 2000 },
      time: { mode: TIME_MODES.SCHEDULED, scheduledTime: '18:30' },
      persons: 3,
      callMode: CALL_MODES.CALL,
      consent: true,
      totalPrice: 840,
      items,
    })
  })

  it('для самовывоза не отправляет адрес и сдачу для безналичной оплаты', () => {
    const values = makeValidValues({
      deliveryMethod: DELIVERY_METHODS.PICKUP,
      street: 'улица',
      house: '1',
      payment: PAYMENT_METHODS.ONLINE,
      cashChangeFrom: '5000',
      timeMode: TIME_MODES.ASAP,
      scheduledTime: '12:00',
    })
    const payload = buildOrderPayload(values, {
      totalPrice: 420,
      items: [{ productId: 'cold-greek', qty: 1 }],
    })

    expect(payload.delivery).toEqual({ method: DELIVERY_METHODS.PICKUP, address: null })
    expect(payload.payment).toEqual({ method: PAYMENT_METHODS.ONLINE, changeFrom: null })
    expect(payload.time).toEqual({ mode: TIME_MODES.ASAP, scheduledTime: null })
  })
})
