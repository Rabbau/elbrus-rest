import { useId } from 'react'
import styles from './RadioGroup.module.css'

export function RadioGroup({ name, value, onChange, options, legend, error, columns = 1 }) {
  const groupId = useId()
  const errorId = `${groupId}-error`

  return (
    <fieldset
      className={styles.root}
      aria-describedby={error ? errorId : undefined}
      style={{ '--columns': columns }}
    >
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.options}>
        {options.map((option) => {
          const optionId = `${groupId}-${option.value}`
          const checked = value === option.value
          return (
            <label
              key={option.value}
              htmlFor={optionId}
              className={`${styles.option} ${checked ? styles.optionChecked : ''}`}
            >
              <input
                id={optionId}
                className={styles.input}
                type="radio"
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => onChange(option.value)}
              />
              <span className={styles.dot} aria-hidden="true" />
              <span className={styles.text}>
                <span className={styles.label}>{option.label}</span>
                {option.hint ? <span className={styles.hint}>{option.hint}</span> : null}
              </span>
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
