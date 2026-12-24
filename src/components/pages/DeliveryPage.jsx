import { settings } from '../../data/menu'
import { formatPrice } from '../../lib/format'
import { Accordion } from '../ui/Accordion'
import { MapPlaceholder } from '../ui/MapPlaceholder'
import styles from './DeliveryPage.module.css'

const accordionItems = [
  {
    id: 'change',
    title: 'Сдача у курьеров',
    content: (
      <p>
        При оплате наличными курьеру можно заранее указать в форме оформления заказа, с какой
        купюры потребуется сдача. Если сумма не указана, уточните её у оператора при подтверждении
        заказа.
      </p>
    ),
  },
  {
    id: 'missing',
    title: 'Вам что-то не довезли?',
    content: (
      <p>
        Проверьте состав заказа и свяжитесь с нами по телефону{' '}
        <a href="tel:+79005553535">+7 (900) 555-35-35</a> или почте{' '}
        <a href="mailto:elbrus@yandex.ru">elbrus@yandex.ru</a>. Мы проверим заказ и решим вопрос.
      </p>
    ),
  },
  {
    id: 'taste',
    title: 'Не понравился продукт?',
    content: (
      <p>
        Расскажите, что именно не понравилось, по телефону или на почту — передадим отзыв на кухню
        и постараемся всё исправить. Возможность замены или возврата уточнит оператор.
      </p>
    ),
  },
  {
    id: 'feedback',
    title: 'Если появились замечания',
    content: (
      <p>
        Нам важно ваше мнение. Напишите на{' '}
        <a href="mailto:elbrus@yandex.ru">elbrus@yandex.ru</a> или позвоните по телефону{' '}
        <a href="tel:+79005553535">+7 (900) 555-35-35</a> — ответим и учтём пожелания. Также можно
        оставить отзыв в наших сообществах в соцсетях.
      </p>
    ),
  },
  {
    id: 'payment',
    title: 'Оплата Visa, MasterCard и МИР',
    content: (
      <p>
        К оплате принимаются банковские карты Visa, MasterCard и МИР. Оплата онлайн доступна на
        сайте после подтверждения заказа, также можно оплатить картой курьеру при получении.
      </p>
    ),
  },
  {
    id: 'requisites',
    title: 'Реквизиты',
    content: (
      <p>
        Реквизиты организации уточняются и будут опубликованы позже. По вопросам документов
        напишите на <a href="mailto:elbrus@yandex.ru">elbrus@yandex.ru</a>.
      </p>
    ),
  },
]

export function DeliveryPage() {
  const minOrderText =
    settings.minOrder > 0 ? formatPrice(settings.minOrder) : 'не установлена'

  return (
    <div className={`page ${styles.page}`}>
      <div className="container">
        <h1 className={`bar-title ${styles.pageTitle}`}>Условия доставки</h1>

        <div className={styles.topGrid}>
          <div className={styles.faq}>
            <Accordion items={accordionItems} />
          </div>
          <div className={styles.mapWrap}>
            <MapPlaceholder />
          </div>
        </div>

        <div className={styles.info}>
          <p>
            <span className={styles.infoLabel}>График работы доставки:</span> с 10:00 до 21:00
          </p>
          <p>
            <span className={styles.infoLabel}>График работы кафе:</span> с 08:00 до 21:00
          </p>
          <p>
            <span className={styles.infoLabel}>Минимальная сумма заказа:</span> {minOrderText}
          </p>
          {settings.freeDeliveryFrom > 0 ? (
            <p className={styles.infoNote}>
              Доставка бесплатная при заказе от {formatPrice(settings.freeDeliveryFrom)}. Для
              заказов на меньшую сумму стоимость доставки уточнит оператор при подтверждении
              заказа.
            </p>
          ) : null}
        </div>
      </div>
    </div>
  )
}
