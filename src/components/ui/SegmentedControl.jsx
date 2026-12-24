import { useId } from 'react'
import styles from './SegmentedControl.module.css'

export function SegmentedControl({ name, value, onChange, options, legend, error }) {
  const groupId = useId()
  const errorId = `${groupId}-error`

  return (
    <fieldset className={styles.root} aria-describedby={error ? errorId : undefined}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.options} style={{ '--segments': options.length }}>
        {options.map((option) => {
          const optionId = `${groupId}-${option.value}`
          return (
            <label
              key={option.value}
              htmlFor={optionId}
              className={`${styles.option} ${value === option.value ? styles.optionActive : ''}`}
            >
              <input
                id={optionId}
                className={styles.input}
                type="radio"
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={() => onChange(option.value)}
              />
              <span className={styles.optionLabel}>{option.label}</span>
              {option.hint ? <span className={styles.optionHint}>{option.hint}</span> : null}
            </label>
          )
        })}
      </div>
      {error ? (
        <p id={errorId} className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
    </fieldset>
  )
}
