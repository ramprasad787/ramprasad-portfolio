import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

/** Native modal <dialog>: focus trapping, Escape and focus restore come from the browser. */
export function Dialog({ label, title, onClose, className = '', children }: { label?: string; title: ReactNode; onClose: () => void; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current!
    const opener = document.activeElement as HTMLElement | null
    if (!d.open) d.showModal()
    d.querySelector<HTMLElement>('[data-autofocus]')?.focus()
    document.documentElement.classList.add('has-dialog')
    return () => {
      document.documentElement.classList.remove('has-dialog')
      if (d.open) d.close()
      opener?.focus({ preventScroll: true })
    }
  }, [])

  return (
    <dialog
      ref={ref}
      className={`dialog ${className}`}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="dialog__box">
        <div className="dialog__head">
          <div className="dialog__title">{title}</div>
          <button type="button" className="dialog__close" onClick={onClose} aria-label="Close">
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
