import { useId } from 'react'
import styles from './Input.module.css'

export function Input({
  label,
  error,
  hint,
  required = false,
  multiline = false,
  rows = 3,
  id,
  className = '',
  wrapperClassName = '',
  ...props
}) {
  const generatedId = useId()
  const inputId = id ?? `input-${generatedId}`
  const errorId = `${inputId}-error`
  const hintId = `${inputId}-hint`
  const descriptionId = error ? errorId : hint ? hintId : undefined
  const controlProps = {
    id: inputId,
    className: `${styles.input} ${multiline ? styles.textarea : ''} ${error ? styles.inputError : ''} ${className}`
      .trim()
      .replace(/\s+/g, ' '),
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': descriptionId,
    'aria-required': required || undefined,
    ...props,
  }

  return (
    <div className={`${styles.field} ${wrapperClassName}`.trim()}>
      {label ? (
        <label className={styles.label} htmlFor={inputId}>
          {label}
          {required ? (
            <span className={styles.required} aria-hidden="true">
              {' '}
              *
            </span>
          ) : null}
        </label>
      ) : null}

      {multiline ? (
        <textarea rows={rows} {...controlProps} />
      ) : (
        <input {...controlProps} />
      )}

      {error ? (
        <p id={errorId} className={styles.error} role="alert">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      ) : null}
    </div>
  )
}
