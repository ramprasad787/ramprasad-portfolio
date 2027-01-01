import { useEffect } from 'react'

/**
 * Gentle scroll parallax for [data-parallax="<pixels>"] elements, using GSAP ScrollTrigger.
 * Loaded after first paint; off for reduced motion and small screens.
 */
export function useParallax(): void {
  useEffect(() => {
    let cancelled = false
    let revert: (() => void) | undefined
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
          const by = Number(el.dataset.parallax)
          const hero = el.closest('#home')
          gsap.fromTo(el, { y: hero ? 0 : by }, { y: -by, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: hero ? 'top top' : 'top bottom', end: 'bottom top', scrub: true } })
        })
      })
      revert = () => mm.revert()
    }).catch(() => {}) // the page is complete without it
    return () => {
      cancelled = true
      revert?.()
    }
  }, [])
}
