import { formatPrice, isCompletePhone } from './format'

export const DELIVERY_METHODS = {
  DELIVERY: 'delivery',
  PICKUP: 'pickup',
}

export const PAYMENT_METHODS = {
  ONLINE: 'online',
  CARD: 'card',
  CASH: 'cash',
}

export const TIME_MODES = {
  ASAP: 'asap',
  SCHEDULED: 'scheduled',
}

export const CALL_MODES = {
  NO_CALL: 'no-call',
  CALL: 'call',
}

export const ADDRESS_FIELDS = ['street', 'house', 'apartment', 'entrance', 'floor']

export const createInitialCheckoutValues = (address = '') => ({
  name: '',
  phone: '',
  deliveryMethod: DELIVERY_METHODS.DELIVERY,
  street: '',
  house: '',
  apartment: '',
  entrance: '',
  floor: '',
  comment: '',
  addressNote: address ?? '',
  payment: PAYMENT_METHODS.ONLINE,
  cashChangeFrom: '',
  timeMode: TIME_MODES.ASAP,
  scheduledTime: '',
  persons: '1',
  callMode: CALL_MODES.NO_CALL,
  consent: false,
})

export const isValidScheduledTime = (value) => {
  if (typeof value !== 'string' || !/^\d{2}:\d{2}$/.test(value)) return false
  const [hours, minutes] = value.split(':').map(Number)
  if (hours > 23 || minutes > 59) return false
  const totalMinutes = hours * 60 + minutes
  return totalMinutes >= 10 * 60 && totalMinutes <= 21 * 60
}

export const validateCheckout = (values, { totalPrice = 0 } = {}) => {
  const errors = {}

  if (!String(values.name ?? '').trim()) {
    errors.name = 'Укажите имя'
  }

  const phone = String(values.phone ?? '').trim()
  if (!phone) {
    errors.phone = 'Укажите телефон'
  } else if (!isCompletePhone(phone)) {
    errors.phone = 'Введите телефон полностью в формате +7 (999) 999-99-99'
  }

  if (values.deliveryMethod === DELIVERY_METHODS.DELIVERY) {
    if (!String(values.street ?? '').trim()) {
      errors.street = 'Укажите улицу'
    }
    if (!String(values.house ?? '').trim()) {
      errors.house = 'Укажите номер дома'
    }
  }

  if (values.payment === PAYMENT_METHODS.CASH) {
    const rawChange = String(values.cashChangeFrom ?? '').trim().replace(',', '.')
    if (rawChange !== '') {
      const changeFrom = Number(rawChange)
      if (!Number.isFinite(changeFrom) || changeFrom <= 0) {
        errors.cashChangeFrom = 'Укажите количество наличных положительным числом'
      } else if (changeFrom < totalPrice) {
        errors.cashChangeFrom = `Сдача не может быть меньше стоимости заказа (${formatPrice(totalPrice)})`
      }
    }
  }

  if (values.timeMode === TIME_MODES.SCHEDULED) {
    if (!values.scheduledTime) {
      errors.scheduledTime = 'Укажите время доставки'
    } else if (!isValidScheduledTime(values.scheduledTime)) {
      errors.scheduledTime = 'Выберите время в пределах 10:00–21:00'
    }
  }

  const persons = Number(values.persons)
  if (!Number.isInteger(persons) || persons < 1) {
    errors.persons = 'Число персон должно быть целым числом от 1'
  }

  if (!values.consent) {
    errors.consent = 'Нужно согласие на обработку персональных данных'
  }

  return errors
}

export const buildOrderPayload = (values, { totalPrice, items }) => {
  const delivery = values.deliveryMethod === DELIVERY_METHODS.DELIVERY
  return {
    customer: {
      name: String(values.name).trim(),
      phone: String(values.phone).trim(),
    },
    delivery: {
      method: values.deliveryMethod,
      address: delivery
        ? {
            street: String(values.street).trim(),
            house: String(values.house).trim(),
            apartment: String(values.apartment).trim(),
            entrance: String(values.entrance).trim(),
            floor: String(values.floor).trim(),
            comment: String(values.comment).trim(),
          }
        : null,
    },
    payment: {
      method: values.payment,
      changeFrom:
        values.payment === PAYMENT_METHODS.CASH && String(values.cashChangeFrom).trim() !== ''
          ? Number(String(values.cashChangeFrom).trim().replace(',', '.'))
          : null,
    },
    time: {
      mode: values.timeMode,
      scheduledTime: values.timeMode === TIME_MODES.SCHEDULED ? values.scheduledTime : null,
    },
    persons: Number(values.persons),
    callMode: values.callMode,
    consent: Boolean(values.consent),
    totalPrice,
    items,
  }
}
