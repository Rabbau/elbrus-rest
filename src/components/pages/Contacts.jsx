import {
  MailIcon,
  OkIcon,
  PinIcon,
  TelegramIcon,
  VkIcon,
  WhatsAppIcon,
} from '../ui/Icons'
import { MapPlaceholder } from '../ui/MapPlaceholder'
import styles from './Contacts.module.css'

const socials = [
  { name: 'ВКонтакте', Icon: VkIcon },
  { name: 'Telegram', Icon: TelegramIcon },
  { name: 'WhatsApp', Icon: WhatsAppIcon },
  { name: 'Одноклассники', Icon: OkIcon },
]

const preventPlaceholder = (event) => event.preventDefault()

export function Contacts() {
  return (
    <section className={styles.contacts} id="contacts" aria-labelledby="contacts-title">
      <div className={styles.mapBg} aria-hidden="true">
        <MapPlaceholder />
      </div>
      <div className={styles.shade} aria-hidden="true" />

      <div className={`container ${styles.container}`}>
        <div className={styles.card}>
          <h2 id="contacts-title" className={`bar-title ${styles.title}`}>
            Контакты
          </h2>

          <dl className={styles.infoList}>
            <div className={styles.infoRow}>
              <dt>
                <PinIcon width={17} height={17} />
                Наш адрес:
              </dt>
              <dd>Москва, улица Корабельщиков, дом 69</dd>
            </div>
            <div className={styles.infoRow}>
              <dt>
                <MailIcon width={17} height={17} />
                Наша почта:
              </dt>
              <dd>
                <a href="mailto:elbrus@yandex.ru">elbrus@yandex.ru</a>
              </dd>
            </div>
          </dl>

          <a
            className={`btn btn--primary ${styles.bookBtn}`}
            href="tel:+79005553535"
            title="Позвоните, чтобы забронировать стол"
          >
            Забронировать стол
          </a>

          <div className={styles.phoneBlock}>
            <a className={styles.phone} href="tel:+79005553535">
              +7 (900) 555-35-35
            </a>
            <p className={styles.phoneNote}>Звоните или оставьте заявку</p>
          </div>

          <p className={styles.hours}>Ежедневно с 08:00 до 21:00</p>

          <div className={styles.socials}>
            <span className={styles.socialsLabel}>Мы в соц сетях:</span>
            <ul className={styles.socialList}>
              {socials.map(({ name, Icon }) => (
                <li key={name}>
                  <a
                    className={styles.socialLink}
                    href="#"
                    onClick={preventPlaceholder}
                    aria-label={name}
                    title={`${name} — ссылка появится позже`}
                  >
                    <Icon width={19} height={19} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
