import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'
import { CartIcon } from '../ui/Icons'

export function EmptyCartModal({ open, onClose, onGoMenu }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Корзина пуста"
      centered
      icon={<CartIcon width={30} height={30} />}
      footer={
        <Button size="lg" onClick={onGoMenu}>
          Посмотреть меню
        </Button>
      }
    />
  )
}
