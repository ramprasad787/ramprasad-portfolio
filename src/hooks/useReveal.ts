import { useEffect } from 'react'

/**
 * Scroll reveals for [data-reveal] elements. Content is visible by default; the hidden
 * start state is only switched on here, and only for elements still below the fold,
 * so nothing can stay invisible if scripts fail.
 */
export function useReveal(): void {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.setAttribute('data-reveal', 'in')
          io.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -6% 0px' },
    )
    for (const el of els) {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.setAttribute('data-reveal', 'wait')
        io.observe(el)
      }
    }
    const showAll = () => els.forEach((el) => el.setAttribute('data-reveal', 'in'))
    window.addEventListener('beforeprint', showAll)
    return () => {
      io.disconnect()
      window.removeEventListener('beforeprint', showAll)
    }
  }, [])
}
