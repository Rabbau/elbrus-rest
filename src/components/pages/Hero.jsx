import styles from './Hero.module.css'

const scrollToMenu = (event) => {
  event.preventDefault()
  const menu = document.getElementById('cold')
  if (!menu) return
  menu.scrollIntoView({ behavior: 'smooth', block: 'start' })
  window.history.replaceState(null, '', '#cold')
}

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
        <div className={styles.content}>
          <h1 id="hero-title" className={styles.title}>
            Доставка вкуснейших блюд <span>за 60 минут</span>
          </h1>
          <a className={styles.cta} href="#cold" onClick={scrollToMenu}>
            Ещё не проголодался?
          </a>
        </div>
        <div className={styles.visual} aria-hidden="true" />
      </div>
    </section>
  )
}
