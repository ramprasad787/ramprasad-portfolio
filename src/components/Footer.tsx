import { ArrowUp } from 'lucide-react'
import { site } from '../config/site'
import { useUi } from '../context/ui'

export function Footer() {
  const { open } = useUi()
  return (
    <footer className="footer">
      <div className="container footer__bar">
        <p>© {__BUILD_YEAR__} {site.name}. Built with React and Vite.</p>
        <button type="button" className="footer__link footer__hint" onClick={() => open({ type: 'palette' })}>
          Press <kbd>Ctrl</kbd> <kbd>K</kbd> to search
        </button>
        <a href="#home" className="footer__link">
          Back to top <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
