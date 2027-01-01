import { useEffect, useState } from 'react'
import { sections, type SectionId } from '../config/sections'

/**
 * Active section = the last one whose top has passed a line 40% down the viewport.
 */
export function useScrollSpy(): SectionId {
  const [active, setActive] = useState<SectionId>('home')

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const line = window.innerHeight * 0.4
      let current: SectionId = sections[0].id
      for (const s of sections) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top <= line) current = s.id
      }
      if (max > 0 && window.scrollY >= max - 2) current = sections[sections.length - 1].id
      setActive(current)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    // Expanding lists changes page height without a scroll event.
    const ro = new ResizeObserver(schedule)
    ro.observe(document.body)
    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return active
}
