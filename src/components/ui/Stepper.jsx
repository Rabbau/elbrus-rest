import styles from './Stepper.module.css'

export function Stepper({
  value,
  onDecrement,
  onIncrement,
  center,
  badge,
  max = 99,
  size = 'md',
  variant = 'pill',
  decrementLabel = 'Уменьшить количество',
  incrementLabel = 'Увеличить количество',
  ariaLabel,
  className = '',
}) {
  const isMax = value >= max
  const variantClass = variant === 'round' ? styles.round : styles.pill

  return (
    <div
      className={`${styles.stepper} ${variantClass} ${styles[size]} ${className}`.trim()}
      role="group"
      aria-label={ariaLabel}
    >
      <button
        type="button"
        className={styles.button}
        onClick={onDecrement}
        aria-label={decrementLabel}
      >
        <span aria-hidden="true">−</span>
      </button>

      <span className={styles.center} aria-live="polite">
        {center ?? value}
      </span>

      <button
        type="button"
        className={styles.button}
        onClick={onIncrement}
        disabled={isMax}
        aria-label={incrementLabel}
      >
        <span aria-hidden="true">+</span>
      </button>

      {badge !== undefined && badge !== null ? (
        <span className={styles.badge} aria-label={`Количество: ${badge}`}>
          {badge}
        </span>
      ) : null}
    </div>
  )
}
