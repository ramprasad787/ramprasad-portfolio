import { createContext, useContext } from 'react'

export type Overlay = { type: 'palette' } | { type: 'terminal' } | { type: 'resume' } | { type: 'certificate'; id: string } | { type: 'project'; id: string } | null

export interface Ui {
  open: (o: Overlay) => void
  /** Scroll to the certification explorer with a search applied. */
  searchCertificates: (query: string) => void
  certQuery: { q: string; nonce: number }
}

export const UiContext = createContext<Ui>({ open: () => {}, searchCertificates: () => {}, certQuery: { q: '', nonce: 0 } })
export const useUi = () => useContext(UiContext)

export function goToSection(id: string) {
  if (location.hash !== `#${id}`) history.pushState(null, '', `#${id}`)
  const el = document.getElementById(id)
  // A section that lays itself out its own way (the project gallery) can take over the scrolling.
  if (!window.dispatchEvent(new CustomEvent('portfolio:goto', { detail: id, cancelable: true }))) return
  el?.scrollIntoView() // smoothness comes from CSS, which honours reduced motion
  el?.focus({ preventScroll: true })
}
