import { useState } from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Modal } from './Modal'

function ModalHarness() {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button type="button" onClick={() => setOpen(true)}>
        Открыть корзину
      </button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Корзина пуста"
        footer={
          <button type="button" onClick={() => setOpen(false)}>
            Перейти в меню
          </button>
        }
      >
        <p>В корзине пока нет товаров.</p>
      </Modal>
    </div>
  )
}

describe('Modal', () => {
  it('открывается, переносит фокус в диалог и закрывается по крестику', async () => {
    const user = userEvent.setup()
    render(<ModalHarness />)

    await user.click(screen.getByRole('button', { name: 'Открыть корзину' }))
    expect(screen.getByRole('dialog', { name: 'Корзина пуста' })).toBeInTheDocument()

    const closeButton = screen.getByRole('button', { name: 'Закрыть модальное окно' })
    await waitFor(() => expect(closeButton).toHaveFocus())

    await user.click(closeButton)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Открыть корзину' })).toHaveFocus()
  })

  it('закрывается по Escape', async () => {
    const user = userEvent.setup()
    render(<ModalHarness />)

    await user.click(screen.getByRole('button', { name: 'Открыть корзину' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('закрывается по клику на фон, но не по клику внутри окна', async () => {
    const user = userEvent.setup()
    render(<ModalHarness />)

    await user.click(screen.getByRole('button', { name: 'Открыть корзину' }))
    const dialog = screen.getByRole('dialog')
    const overlay = dialog.parentElement

    await user.click(screen.getByText('В корзине пока нет товаров.'))
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    await user.click(overlay)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('удерживает фокус внутри окна при Tab и Shift+Tab', async () => {
    const user = userEvent.setup()
    render(<ModalHarness />)
    await user.click(screen.getByRole('button', { name: 'Открыть корзину' }))

    const closeButton = screen.getByRole('button', { name: 'Закрыть модальное окно' })
    const footerButton = screen.getByRole('button', { name: 'Перейти в меню' })
    await waitFor(() => expect(closeButton).toHaveFocus())

    await user.tab({ shift: true })
    expect(footerButton).toHaveFocus()

    await user.tab()
    expect(closeButton).toHaveFocus()
  })
})
