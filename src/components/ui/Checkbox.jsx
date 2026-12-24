import { useId } from 'react'
import styles from './Checkbox.module.css'

export function Checkbox({ label, checked, onChange, error, id, name }) {
  const generatedId = useId()
  const inputId = id ?? `checkbox-${generatedId}`
  const errorId = `${inputId}-error`

  return (
    <div className={styles.root}>
      <label className={styles.label} htmlFor={inputId}>
        <input
          id={inputId}
          name={name}
          className={styles.input}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errorId : undefined}
        />
        <span className={styles.box} aria-hidden="true">
          <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
            <path
              d="M2.5 8.5 6.2 12 13.5 4.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className={styles.text}>{label}</span>
      </label>
      {error ? (
        <p id={errorId} className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
