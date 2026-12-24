import styles from './Carousel.module.css'

export function Carousel({ children, ariaLabel, className = '' }) {
  return (
    <div
      className={`${styles.carousel} ${className}`.trim()}
      role="region"
      aria-label={ariaLabel}
      tabIndex={0}
    >
      <div className={styles.track}>{children}</div>
    </div>
  )
}
