import { BoltIcon, FlameIcon, HatIcon, LeafIcon } from '../../icons'

const features = [
  { icon: LeafIcon, title: 'Свежайшие продукты' },
  { icon: BoltIcon, title: 'Быстрая доставка' },
  { icon: HatIcon, title: 'Лучшие повара' },
  { icon: FlameIcon, title: 'Уютная атмосфера' },
]

export function About() {
  return (
    <section className="about" id="about">
      <div className="about__bg" aria-hidden="true">
        <span className="about__dish">🍗</span>
      </div>
      <div className="container about__inner">
        <div className="about__content">
          <div className="section__head section__head--light">
            <h2 className="section__title">Наше кафе</h2>
          </div>
          <p className="about__text">
            Мы расположены в одном из самых живописных мест города — на берегу реки, это
            ваш оазис в черте города, куда можно сбежать от шумного и пыльного мегаполиса.
            Мы, действительно уникальные, ведь все продумано до мелочей: проект построен
            из дикого закарпатского сруба, камин в основном зале ресторана и панорамные
            окна с видом на реку, уютные беседки на берегу реки и лучшая видовая терраса,
            шатер с посадкой на 200 человек, сказочный детский домик и бассейн.
          </p>
          <a className="btn btn--outline about__btn" href="#menu">
            Посмотреть меню
          </a>
        </div>

        <ul className="about__features">
          {features.map(({ icon: Icon, title }) => (
            <li key={title} className="feature">
              <Icon className="feature__icon" width={44} height={44} strokeWidth={1.4} />
              <span className="feature__title">{title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
