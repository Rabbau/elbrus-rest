export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">Ресторан «Эльбрус»</p>
          <h1 className="hero__title">
            <span className="hero__script">Доставка</span>
            <span className="hero__caps">вкуснейших</span>
            <span className="hero__row">
              <span className="hero__caps">блюд</span>
              <span className="hero__script hero__script--accent">за 60 минут</span>
            </span>
          </h1>
          <a className="hero__cta" href="#menu">
            Ещё не проголодался?
            <span className="hero__cta-arrow" aria-hidden="true">
              →
            </span>
          </a>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__glow" />
          <div className="hero__plate">
            <span className="hero__dish">🦆</span>
          </div>
          <div className="hero__leaf hero__leaf--one" />
          <div className="hero__leaf hero__leaf--two" />
          <div className="hero__leaf hero__leaf--three" />
          <div className="hero__tag">
            <span className="hero__tag-number">60</span>
            <span className="hero__tag-text">
              минут
              <br />
              доставка
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
