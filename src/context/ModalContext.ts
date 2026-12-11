import { createContext, useContext } from 'react'

interface ModalContextValue {
  openModal: (text: string) => void
}

export const ModalContext = createContext<ModalContextValue | null>(null)

export function useModal() {
  const ctx = useContext(ModalContext)
  if (!ctx) throw new Error('useModal must be used inside <ModalProvider>')
  return ctx
}
