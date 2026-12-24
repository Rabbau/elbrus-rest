import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Accordion } from './Accordion'

const items = [
  { id: 'one', title: 'Первый вопрос', content: <p>Ответ один</p> },
  { id: 'two', title: 'Второй вопрос', content: <p>Ответ два</p> },
  { id: 'three', title: 'Третий вопрос', content: <p>Ответ три</p> },
]

const getTrigger = (name) => screen.getByRole('button', { name })

describe('Accordion', () => {
  it('по умолчанию открыт ровно один пункт', () => {
    render(<Accordion items={items} />)

    expect(getTrigger('Первый вопрос')).toHaveAttribute('aria-expanded', 'true')
    expect(getTrigger('Второй вопрос')).toHaveAttribute('aria-expanded', 'false')
    expect(getTrigger('Третий вопрос')).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByText('Ответ один')).toBeVisible()
    expect(screen.getByText('Ответ два')).not.toBeVisible()
  })

  it('при открытии другого пункта предыдущий закрывается', async () => {
    const user = userEvent.setup()
    render(<Accordion items={items} />)

    await user.click(getTrigger('Второй вопрос'))

    expect(getTrigger('Первый вопрос')).toHaveAttribute('aria-expanded', 'false')
    expect(getTrigger('Второй вопрос')).toHaveAttribute('aria-expanded', 'true')
    expect(getTrigger('Третий вопрос')).toHaveAttribute('aria-expanded', 'false')

    const expanded = screen
      .getAllByRole('button')
      .filter((button) => button.getAttribute('aria-expanded') === 'true')
    expect(expanded).toHaveLength(1)
  })

  it('управляется стрелками, Home, End, Enter и Space', async () => {
    const user = userEvent.setup()
    render(<Accordion items={items} />)

    const first = getTrigger('Первый вопрос')
    const second = getTrigger('Второй вопрос')
    const third = getTrigger('Третий вопрос')

    first.focus()
    await user.keyboard('{ArrowDown}')
    expect(second).toHaveFocus()

    await user.keyboard('{ArrowDown}')
    expect(third).toHaveFocus()

    await user.keyboard('{ArrowDown}')
    expect(first).toHaveFocus()

    await user.keyboard('{ArrowUp}')
    expect(third).toHaveFocus()

    await user.keyboard('{Home}')
    expect(first).toHaveFocus()

    await user.keyboard('{End}')
    expect(third).toHaveFocus()

    await user.keyboard('{Enter}')
    expect(third).toHaveAttribute('aria-expanded', 'true')
    expect(first).toHaveAttribute('aria-expanded', 'false')

    second.focus()
    await user.keyboard(' ')
    expect(second).toHaveAttribute('aria-expanded', 'true')
    expect(third).toHaveAttribute('aria-expanded', 'false')
  })
})
