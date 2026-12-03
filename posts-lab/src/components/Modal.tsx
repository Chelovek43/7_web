import type { ReactNode } from 'react'

interface Props {
  open: boolean
  onClose: () => void
  children: ReactNode
}

export function Modal({ open, onClose, children }: Props) {
  if (!open) return null

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={onClose}
    >
      <div 
        className="bg-base-100 rounded-box w-full max-w-lg p-6 shadow-xl"
        onClick={e => e.stopPropagation()} // Останавливаем клик, чтобы окно не закрывалось при клике внутри него
      >
        {children}
      </div>
    </div>
  )
}