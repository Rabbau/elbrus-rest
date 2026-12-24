import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from '../ui/Icons'
import { MapPlaceholder } from '../ui/MapPlaceholder'
import styles from './Contacts.module.css'

const socials = ['ВКонтакте', 'Telegram', 'WhatsApp', 'Одноклассники']

const preventPlaceholder = (event) => event.preventDefault()

export function Contacts() {
  return (
    <section className={styles.contacts} id="contacts" aria-labelledby="contacts-title">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-eyebrow">Как нас найти</span>
            <h2 id="contacts-title" className="section-title">
              Контакты
            </h2>
          </div>
        </div>

        <div className={styles.grid}>
          <MapPlaceholder />

          <div className={styles.info}>
            <article className={styles.card}>
              <span className={styles.icon} aria-hidden="true">
                <PinIcon width={20} height={20} />
              </span>
              <div>
                <span className={styles.label}>Наш адрес</span>
                <p className={styles.value}>Москва, улица Корабельщиков, дом 69</p>
              </div>
            </article>

            <article className={styles.card}>
              <span className={styles.icon} aria-hidden="true">
                <PhoneIcon width={20} height={20} />
              </span>
              <div>
                <span className={styles.label}>Телефон</span>
                <p className={styles.value}>
                  <a href="tel:+79005553535">89005553535</a>
                </p>
              </div>
            </article>

            <article className={styles.card}>
              <span className={styles.icon} aria-hidden="true">
                <MailIcon width={20} height={20} />
              </span>
              <div>
                <span className={styles.label}>Почта</span>
                <p className={styles.value}>
                  <a href="mailto:elbrus@yandex.ru">elbrus@yandex.ru</a>
                </p>
              </div>
            </article>

            <article className={styles.card}>
              <span className={styles.icon} aria-hidden="true">
                <ClockIcon width={20} height={20} />
              </span>
              <div>
                <span className={styles.label}>Время работы</span>
                <p className={styles.value}>Ежедневно с 10:00 до 22:00</p>
              </div>
            </article>

            <div className={styles.socials}>
              <span className={styles.label}>Мы в соцсетях</span>
              <ul className={styles.socialList}>
                {socials.map((social) => (
                  <li key={social}>
                    <a
                      className={styles.socialLink}
                      href="#"
                      onClick={preventPlaceholder}
                      title="Ссылка появится позже"
                    >
                      {social}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
