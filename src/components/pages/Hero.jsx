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
      <div className={styles.overlay} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.content}>
          <h1 id="hero-title" className={styles.title}>
            <span className={styles.titleLead}>Доставка</span>
            <span className={styles.titleMain}>вкуснейших блюд</span>
            <span className={styles.titleTail}>за 60 минут</span>
          </h1>
          <span className={styles.accentLine} aria-hidden="true" />
          <a className={styles.cta} href="#cold" onClick={scrollToMenu}>
            Ещё не пробовал?
          </a>
        </div>
      </div>
    </section>
  )
}
