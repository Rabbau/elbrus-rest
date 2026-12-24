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
          <pattern id={patternId} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0v40" fill="none" stroke="rgba(90,84,74,0.07)" strokeWidth="1" />
          </pattern>
        </defs>

        <rect width="800" height="560" fill="#c8c3b7" />

        <g fill="#dbd7cc" stroke="#c0bbb0" strokeWidth="1">
          <rect x="24" y="24" width="116" height="86" rx="4" />
          <rect x="160" y="24" width="122" height="86" rx="4" />
          <rect x="302" y="24" width="122" height="86" rx="4" />
          <rect x="444" y="24" width="122" height="86" rx="4" />
          <rect x="586" y="24" width="190" height="86" rx="4" />

          <rect x="24" y="140" width="116" height="118" rx="4" />
          <rect x="160" y="140" width="122" height="118" rx="4" />
          <rect x="302" y="140" width="122" height="118" rx="4" />
          <rect x="444" y="140" width="122" height="118" rx="4" />

          <rect x="24" y="294" width="116" height="102" rx="4" />
          <rect x="160" y="294" width="122" height="102" rx="4" />
          <rect x="302" y="294" width="122" height="102" rx="4" />
          <rect x="444" y="294" width="122" height="102" rx="4" />
          <rect x="586" y="294" width="190" height="102" rx="4" />

          <rect x="24" y="426" width="116" height="110" rx="4" />
          <rect x="160" y="426" width="122" height="110" rx="4" />
          <rect x="302" y="426" width="122" height="110" rx="4" />
        </g>

        <g fill="#cfc9bc">
          <rect x="40" y="42" width="42" height="26" rx="2" />
          <rect x="88" y="42" width="36" height="50" rx="2" />
          <rect x="178" y="46" width="52" height="24" rx="2" />
          <rect x="240" y="46" width="26" height="48" rx="2" />
          <rect x="320" y="42" width="50" height="28" rx="2" />
          <rect x="378" y="42" width="30" height="50" rx="2" />
          <rect x="462" y="42" width="54" height="26" rx="2" />
          <rect x="524" y="76" width="26" height="20" rx="2" />
          <rect x="40" y="160" width="40" height="38" rx="2" />
          <rect x="86" y="160" width="38" height="80" rx="2" />
          <rect x="178" y="162" width="54" height="34" rx="2" />
          <rect x="240" y="162" width="26" height="78" rx="2" />
          <rect x="320" y="162" width="50" height="40" rx="2" />
          <rect x="378" y="206" width="30" height="34" rx="2" />
          <rect x="462" y="162" width="50" height="38" rx="2" />
          <rect x="520" y="162" width="30" height="78" rx="2" />
          <rect x="40" y="314" width="46" height="30" rx="2" />
          <rect x="92" y="314" width="32" height="64" rx="2" />
          <rect x="178" y="316" width="50" height="42" rx="2" />
          <rect x="240" y="316" width="26" height="62" rx="2" />
          <rect x="320" y="316" width="52" height="32" rx="2" />
          <rect x="320" y="354" width="52" height="24" rx="2" />
          <rect x="462" y="316" width="54" height="34" rx="2" />
          <rect x="524" y="316" width="24" height="62" rx="2" />
          <rect x="40" y="446" width="48" height="36" rx="2" />
          <rect x="178" y="446" width="50" height="42" rx="2" />
          <rect x="320" y="446" width="44" height="36" rx="2" />
        </g>

        <rect x="586" y="140" width="190" height="118" rx="12" fill="#a9c0a0" stroke="#96ad8c" />
        <g fill="#8eaa84">
          <circle cx="616" cy="172" r="13" />
          <circle cx="646" cy="206" r="16" />
          <circle cx="694" cy="170" r="14" />
          <circle cx="734" cy="212" r="17" />
          <circle cx="610" cy="228" r="10" />
        </g>
        <text x="668" y="146" fill="#5e7a54" fontSize="11" fontFamily="Roboto, Arial, sans-serif">
          Парк
        </text>

        <g fill="none" stroke="#f2efe7" strokeLinecap="round">
          <path d="M-10 130H810" strokeWidth="9" />
          <path d="M-10 276H810" strokeWidth="22" />
          <path d="M150-10V570" strokeWidth="9" />
          <path d="M292-10V570" strokeWidth="9" />
          <path d="M434-10V570" strokeWidth="14" />
          <path d="M576-10V570" strokeWidth="9" />
          <path d="M-10 410H810" strokeWidth="9" />
        </g>
        <path d="M-10 276H810" fill="none" stroke="#d8d3c7" strokeWidth="2" strokeDasharray="14 12" />

        <path
          d="M-30 520C140 430 260 540 430 470S680 390 830 300"
          fill="none"
          stroke="#9db9c6"
          strokeWidth="54"
        />
        <path
          d="M-30 520C140 430 260 540 430 470S680 390 830 300"
          fill="none"
          stroke="#b6ced8"
          strokeWidth="34"
        />

        <rect width="800" height="560" fill={`url(#${patternId})`} />

        <g fill="#7a756b" fontSize="11" fontFamily="Roboto, Arial, sans-serif">
          <text x="34" y="270">ул. Корабельщиков</text>
          <text x="556" y="410" transform="rotate(-22 556 410)" fill="#587b89">
            Москва-река
          </text>
        </g>

        <circle cx="434" cy="276" r="58" fill="#658f6b" opacity="0.16" />
        <circle cx="434" cy="276" r="34" fill="#658f6b" opacity="0.24" />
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
