import { useId } from 'react'
import { PinIcon } from './Icons'
import styles from './MapPlaceholder.module.css'

export function MapPlaceholder({ className = '' }) {
  const patternId = `map-grid-${useId().replace(/:/g, '')}`

  return (
    <div
      className={`${styles.map} ${className}`.trim()}
      role="img"
      aria-label="Заглушка карты: ресторан LOGOS, Москва, улица Корабельщиков, дом 69"
    >
      <svg viewBox="0 0 800 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id={patternId} width="64" height="64" patternUnits="userSpaceOnUse">
            <path d="M64 0H0v64" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="800" height="560" fill="#302e2d" />
        <rect width="800" height="560" fill={`url(#${patternId})`} />

        <path d="M-20 440C170 360 300 470 440 392s210-156 390-86v280H-20Z" fill="#2b3530" opacity="0.7" />
        <path
          d="M-30 382C150 300 320 420 480 330s220-180 380-128"
          fill="none"
          stroke="#3d4a43"
          strokeWidth="34"
          strokeLinecap="round"
          opacity="0.9"
        />
        <path
          d="M655-20c-80 140-30 250 50 360s90 150 40 250"
          fill="none"
          stroke="#403c3a"
          strokeWidth="28"
          strokeLinecap="round"
        />
        <path
          d="M100 620C200 450 340 420 470 330s270-150 340-290"
          fill="none"
          stroke="#46413f"
          strokeWidth="20"
          strokeLinecap="round"
        />
        <path
          d="M-20 140 300 350l220 190M820 130 560 290 320 140"
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="3"
          strokeDasharray="10 12"
        />
        <path
          d="M260 0 390 560M0 280 800 220"
          fill="none"
          stroke="rgba(255,255,255,0.09)"
          strokeWidth="10"
        />
        <circle cx="560" cy="270" r="92" fill="#5d8a63" opacity="0.08" />
        <circle cx="560" cy="270" r="52" fill="#5d8a63" opacity="0.1" />
      </svg>

      <div className={styles.pin}>
        <span className={styles.pinIcon}>
          <PinIcon width={22} height={22} />
        </span>
        <span className={styles.pinLabel}>
          <strong>LOGOS</strong>
          <span>Москва, ул. Корабельщиков, 69</span>
        </span>
      </div>

      <span className={styles.note}>Схема расположения</span>
    </div>
  )
}
