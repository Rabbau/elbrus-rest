import aboutImage from '../../assets/about-us.png'
import { BoltIcon, FlameIcon, HatIcon, LeafIcon } from '../ui/Icons'
import styles from './About.module.css'

const features = [
  { icon: LeafIcon, title: 'Свежайшие продукты' },
  { icon: BoltIcon, title: 'Быстрая доставка' },
  { icon: HatIcon, title: 'Лучшие повара' },
  { icon: FlameIcon, title: 'Уютная атмосфера' },
]

export function About() {
  return (
    <section className={styles.about} id="about" aria-labelledby="about-title">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.content}>
            <span className="section-eyebrow">О ресторане</span>
            <h2 id="about-title" className="bar-title">
              Наше кафе
            </h2>
            <p className={styles.text}>
              Мы расположены в одном из самых живописных мест города — на берегу реки, это ваш
              оазис в черте города, куда можно сбежать от шумного и пыльного мегаполиса. Мы
              действительно уникальные, ведь всё продумано до мелочей: проект построен из дикого
              закарпатского сруба, камин в основном зале ресторана и панорамные окна с видом на
              реку, уютные беседки на берегу и лучшая видовая веранда, шатёр с посадкой на 200
              человек, сказочный детский домик и бассейн.
            </p>

            <ul className={styles.features}>
              {features.map(({ icon: Icon, title }) => (
                <li key={title} className={styles.feature}>
                  <span className={styles.featureIcon} aria-hidden="true">
                    <Icon width={22} height={22} />
                  </span>
                  <span className={styles.featureTitle}>{title}</span>
                </li>
              ))}
            </ul>

            <a className={`btn btn--primary ${styles.menuBtn}`} href="#cold">
              Посмотреть меню
            </a>
          </div>

          <figure className={styles.media}>
            <img
              src={aboutImage}
              alt="Запечённая утка с яблоками — фирменное блюдо ресторана"
              width="1360"
              height="608"
            />
          </figure>
        </div>
      </div>
    </section>
  )
}
