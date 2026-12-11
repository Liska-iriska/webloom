import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import css from './Modal.module.css'

interface ModalProps {
  onClose: () => void
  labelledBy: string
  children: ReactNode
}

export default function Modal({ onClose, labelledBy, children }: ModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  // Escape + блокування скролу
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  // фокус на кнопку закриття, після закриття — повернути назад (як lastFocus у main.js)
  useEffect(() => {
    const lastFocus = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    return () => lastFocus?.focus?.()
  }, [])

  const handleBackdropClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose()
  }

  return createPortal(
    <div className={css.backdrop} onClick={handleBackdropClick}>
      <div
        className={css.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
      >
        <button
          ref={closeRef}
          type="button"
          className={css.close}
          aria-label="Close"
          onClick={onClose}
        >
          <svg width={32} height={32} aria-hidden="true">
            <use href="/sprite.svg#icon-close" />
          </svg>
        </button>
        {children}
      </div>
    </div>,
    document.body,
  )
}
