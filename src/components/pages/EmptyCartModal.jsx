import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'

export function EmptyCartModal({ open, onClose, onGoMenu }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Корзина пуста"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Закрыть
          </Button>
          <Button onClick={onGoMenu}>Перейти в меню</Button>
        </>
      }
    >
      <p>
        В корзине пока нет товаров. Добавьте блюда из меню — приготовим их после подтверждения
        заказа и доставим горячими.
      </p>
    </Modal>
  )
}
