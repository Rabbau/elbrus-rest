import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import styles from './Modal.module.css'

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

export function Modal({ open, onClose, title, children, footer, icon, centered = false }) {
  const dialogRef = useRef(null)
  const onCloseRef = useRef(onClose)
  const titleId = useId()

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return undefined

    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const dialog = dialogRef.current
    const getFocusable = () =>
      dialog ? Array.from(dialog.querySelectorAll(FOCUSABLE_SELECTOR)) : []

    const focusTimer = window.setTimeout(() => {
      const focusable = getFocusable()
      ;(focusable[0] ?? dialog)?.focus()
    }, 0)

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current?.()
        return
      }

      if (event.key !== 'Tab') return
      const focusable = getFocusable()
      if (focusable.length === 0) {
        event.preventDefault()
        dialog?.focus()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey) {
        if (active === first || !dialog?.contains(active)) {
          event.preventDefault()
          last.focus()
        }
      } else if (active === last || !dialog?.contains(active)) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus()
      }
    }
  }, [open])

  if (!open) return null

  const closeButton = (
    <button
      type="button"
      className={`${styles.close} ${centered ? styles.closeCorner : ''}`}
      onClick={onClose}
      aria-label="Закрыть модальное окно"
    >
      <span aria-hidden="true">×</span>
    </button>
  )

  return createPortal(
    <div
      className={styles.overlay}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        className={`${styles.dialog} ${centered ? styles.dialogCentered : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
      >
        {centered ? closeButton : null}

        <div className={`${styles.header} ${centered ? styles.headerCentered : ''}`}>
          {icon ? (
            <span className={styles.icon} aria-hidden="true">
              {icon}
            </span>
          ) : null}
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          {centered ? null : closeButton}
        </div>

        {children ? <div className={styles.body}>{children}</div> : null}
        {footer ? (
          <div className={`${styles.footer} ${centered ? styles.footerCentered : ''}`}>
            {footer}
          </div>
        ) : null}
      </div>
    </div>,
    document.body,
  )
}
