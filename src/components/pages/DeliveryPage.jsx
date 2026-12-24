import { settings } from '../../data/menu'
import { formatPrice } from '../../lib/format'
import { Accordion } from '../ui/Accordion'
import { ClockIcon, PinIcon, RouteIcon, WalletIcon } from '../ui/Icons'
import { MapPlaceholder } from '../ui/MapPlaceholder'
import styles from './DeliveryPage.module.css'

const minOrderText =
  settings.minOrder > 0 ? formatPrice(settings.minOrder) : 'Без минимального заказа'

const accordionItems = [
  {
    id: 'time',
    title: 'Сколько ждать доставку?',
    content: (
      <>
        <p>
          Обычно доставка занимает около {settings.deliveryMinutes} минут с момента подтверждения
          заказа. Время может увеличиться в часы высокой нагрузки — оператор предупредит заранее.
        </p>
        <p>
          Если нужен заказ ко времени, выберите «Ко времени» при оформлении и укажите удобное
          время в пределах с 10:00 до 21:00.
        </p>
      </>
    ),
  },
  {
    id: 'cost',
    title: 'Сколько стоит доставка?',
    content: (
      <>
        <p>
          При заказе от {formatPrice(settings.freeDeliveryFrom)} доставка бесплатная. Для заказов
          на меньшую стоимость доставка не прибавляется к итогу в корзине — её уточнит оператор
          при подтверждении заказа.
        </p>
      </>
    ),
  },
  {
    id: 'zone',
    title: 'Куда вы доставляете?',
    content: (
      <>
        <p>
          Доставка работает по городу. Точную зону доставки для вашего адреса уточняет оператор
          при подтверждении заказа. Если адрес окажется за пределами зоны, мы сообщим об этом и
          предложим самовывоз.
        </p>
      </>
    ),
  },
  {
    id: 'min-order',
    title: 'Есть ли минимальный заказ?',
    content: (
      <>
        {settings.minOrder > 0 ? (
          <p>
            Минимальный заказ — {formatPrice(settings.minOrder)}. Если стоимость блюд в корзине
            меньше, оформить заказ не получится.
          </p>
        ) : (
          <p>
            Минимальный заказ сейчас не установлен — оформить доставку или самовывоз можно без
            ограничений по стоимости.
          </p>
        )}
      </>
    ),
  },
  {
    id: 'payment',
    title: 'Как можно оплатить заказ?',
    content: (
      <>
        <ul>
          <li>Онлайн на сайте после подтверждения заказа оператором.</li>
          <li>Банковской картой курьеру при получении.</li>
          <li>Наличными курьеру при получении.</li>
        </ul>
        <p>
          При выборе оплаты наличными можно заранее указать в форме, с какой купюры потребуется
          сдача.
        </p>
      </>
    ),
  },
  {
    id: 'pickup',
    title: 'Как забрать заказ самовывозом?',
    content: (
      <>
        <p>
          Выберите «Самовывоз» при оформлении заказа. Забрать заказ можно по адресу: Москва, улица
          Корабельщиков, дом 69. Когда заказ будет готов, мы сообщим об этом по телефону.
        </p>
      </>
    ),
  },
]

const facts = [
  {
    icon: RouteIcon,
    label: 'Время доставки',
    value: `Около ${settings.deliveryMinutes} минут`,
    note: 'Ориентировочно, с момента подтверждения',
  },
  {
    icon: WalletIcon,
    label: 'Бесплатная доставка',
    value: `от ${formatPrice(settings.freeDeliveryFrom)}`,
    note: 'Стоимость доставки не входит в итог корзины',
  },
  {
    icon: ClockIcon,
    label: 'График работы',
    value: 'Ежедневно с 10:00 до 22:00',
    note: 'Доставка ко времени — с 10:00 до 21:00',
  },
  {
    icon: PinIcon,
    label: 'Самовывоз',
    value: 'ул. Корабельщиков, 69',
    note: 'Москва, ресторан LOGOS',
  },
]

export function DeliveryPage() {
  return (
    <div className={`page ${styles.page}`}>
      <div className="container">
        <div className="page-head">
          <div>
            <span className="section-eyebrow">Условия сервиса</span>
            <h1 className="page-title">Доставка</h1>
            <p className="page-lead">
              Привозим заказы горячими и аккуратно упакованными. Ниже — условия доставки,
              самовывоза и ответы на частые вопросы.
            </p>
          </div>
        </div>

        <div className={styles.topGrid}>
          <MapPlaceholder />

          <div className={styles.facts}>
            {facts.map(({ icon: Icon, label, value, note }) => (
              <article key={label} className={styles.factCard}>
                <span className={styles.factIcon} aria-hidden="true">
                  <Icon width={21} height={21} />
                </span>
                <div className={styles.factBody}>
                  <span className={styles.factLabel}>{label}</span>
                  <strong className={styles.factValue}>{value}</strong>
                  <span className={styles.factNote}>{note}</span>
                </div>
              </article>
            ))}

            <div className={styles.minOrderBanner}>
              <span className={styles.minOrderLabel}>Минимальный заказ</span>
              <strong className={styles.minOrderValue}>{minOrderText}</strong>
            </div>
          </div>
        </div>

        <section className={styles.faq} aria-labelledby="delivery-faq-title">
          <div className={styles.faqHead}>
            <div>
              <span className="section-eyebrow">Полезно знать</span>
              <h2 id="delivery-faq-title" className="section-title">
                Вопросы о доставке
              </h2>
            </div>
          </div>

          <Accordion items={accordionItems} />
        </section>
      </div>
    </div>
  )
}
