import { MailIcon, OkIcon, PhoneIcon, PinIcon, TgIcon, VkIcon, WhatsAppIcon } from '../../icons'

const socials = [
  { label: 'ВКонтакте', icon: VkIcon, href: '#' },
  { label: 'Telegram', icon: TgIcon, href: '#' },
  { label: 'WhatsApp', icon: WhatsAppIcon, href: '#' },
  { label: 'Одноклассники', icon: OkIcon, href: '#' },
]

export function Contacts() {
  return (
    <section className="contacts" id="contacts">
      <div className="contacts__map" aria-hidden="true">
        <svg viewBox="0 0 1440 620" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="map-grid" width="120" height="120" patternUnits="userSpaceOnUse">
              <path d="M120 0H0v120" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="1440" height="620" fill="url(#map-grid)" opacity="0.35" />
          <path
            d="M-40 430C240 360 380 480 640 400s360-240 560-150 240 210 360 140"
            fill="none"
            stroke="currentColor"
            strokeWidth="14"
            opacity="0.28"
          />
          <path
            d="M980-20c-60 180 40 320 180 420s220 200 120 300"
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            opacity="0.22"
          />
          <path
            d="M180 640c120-200 320-260 520-320s400-140 520-300"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            opacity="0.25"
          />
          <circle cx="1080" cy="320" r="120" fill="currentColor" opacity="0.08" />
        </svg>
      </div>

      <div className="container contacts__inner">
        <div className="section__head">
          <h2 className="section__title">Контакты</h2>
        </div>

        <div className="contacts__grid">
          <div className="contact-card">
            <div className="contact-card__row">
              <span className="contact-card__icon">
                <PinIcon />
              </span>
              <div>
                <span className="contact-card__label">Наш адрес:</span>
                <p className="contact-card__value">Москва, улица Корабельщиков, дом 69</p>
              </div>
            </div>
            <div className="contact-card__row">
              <span className="contact-card__icon">
                <MailIcon />
              </span>
              <div>
                <span className="contact-card__label">Наша почта:</span>
                <p className="contact-card__value">
                  <a href="mailto:elbrus@yandex.ru">elbrus@yandex.ru</a>
                </p>
              </div>
            </div>
          </div>

          <div className="contact-card contact-card--right">
            <p className="contact-card__label">Звоните или оставляйте заявку</p>
            <a className="contact-card__phone" href="tel:+79999999999">
              <PhoneIcon width={18} height={18} />
              +7 (999) 999-99-99
            </a>
            <div className="contact-card__socials">
              <span className="contact-card__label">Мы в соц сетях:</span>
              <ul className="socials">
                {socials.map(({ label, icon: Icon, href }) => (
                  <li key={label}>
                    <a className="socials__link" href={href} aria-label={label}>
                      <Icon width={18} height={18} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="contacts__pin" aria-hidden="true">
          <span className="contacts__pin-dot" />
          <span className="contacts__pin-text">Мы здесь</span>
        </div>
      </div>
    </section>
  )
}
