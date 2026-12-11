import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { ModalContext } from '@/context/ModalContext'
import Modal from './Modal'

export default function ModalProvider({ children }: { children: ReactNode }) {
  const [text, setText] = useState<string | null>(null)

  const openModal = useCallback((message: string) => setText(message), [])
  const closeModal = useCallback(() => setText(null), [])
  const value = useMemo(() => ({ openModal }), [openModal])

  return (
    <ModalContext value={value}>
      {children}
      {text !== null && (
        <Modal onClose={closeModal} labelledBy="modalText">
          <p id="modalText">{text}</p>
        </Modal>
      )}
    </ModalContext>
  )
}
