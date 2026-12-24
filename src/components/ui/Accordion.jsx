import { useId, useRef, useState } from 'react'
import styles from './Accordion.module.css'

export function Accordion({ items, initialOpen = 0 }) {
  const [openIndex, setOpenIndex] = useState(initialOpen)
  const buttonRefs = useRef([])
  const baseId = useId()

  const focusButton = (index) => {
    const count = items.length
    const nextIndex = ((index % count) + count) % count
    buttonRefs.current[nextIndex]?.focus()
  }

  const handleKeyDown = (event, index) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        focusButton(index + 1)
        break
      case 'ArrowUp':
        event.preventDefault()
        focusButton(index - 1)
        break
      case 'Home':
        event.preventDefault()
        focusButton(0)
        break
      case 'End':
        event.preventDefault()
        focusButton(items.length - 1)
        break
      default:
        break
    }
  }

  return (
    <div className={styles.accordion}>
      {items.map((item, index) => {
        const isOpen = openIndex === index
        const triggerId = `${baseId}-trigger-${item.id}`
        const panelId = `${baseId}-panel-${item.id}`

        return (
          <div key={item.id} className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}>
            <h3 className={styles.heading}>
              <button
                ref={(element) => {
                  buttonRefs.current[index] = element
                }}
                id={triggerId}
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                <span className={styles.triggerText}>{item.title}</span>
                <span className={styles.chevron} aria-hidden="true" />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className={styles.panel}
              hidden={!isOpen}
            >
              <div className={styles.panelInner}>{item.content}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
