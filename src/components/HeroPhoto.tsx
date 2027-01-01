import { useEffect, useRef, type CSSProperties, type PointerEvent } from 'react'

// Drawn like an exploded architectural section: the layers of a full stack application behind the person who builds them.
const layers = [
  { name: 'Interface', tech: 'React.js' },
  { name: 'API', tech: 'Node.js, Express' },
  { name: 'Data', tech: 'MongoDB, MySQL' },
]

/**
 * The portrait is shown whole, flat and unfiltered. Depth comes from the planes behind it,
 * which shift by different amounts as the pointer moves and spread apart as the page scrolls.
 */
export function HeroPhoto() {
  const stack = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      stack.current?.style.setProperty('--spread', String(Math.min(1, window.scrollY / 500)))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    stack.current!.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
    stack.current!.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
  }
  const leave = () => {
    stack.current!.style.removeProperty('--px')
    stack.current!.style.removeProperty('--py')
  }

  return (
    <div className="photo" onPointerMove={move} onPointerLeave={leave}>
      <div ref={stack} className="photo__stack">
        <ul className="photo__layers" aria-label="Application layers I work across">
          {layers.map((l, i) => (
            <li key={l.name} className="layer" style={{ '--d': layers.length - i } as CSSProperties}>
              <span><b>{l.name}</b> {l.tech}</span>
            </li>
          ))}
        </ul>
        <figure className="photo__card">
          <picture>
            <source type="image/webp" srcSet="/images/ramprasad-v-portrait-480.webp 480w, /images/ramprasad-v-portrait-800.webp 800w, /images/ramprasad-v-portrait-1066.webp 1066w" sizes="(min-width: 900px) 360px, 70vw" />
            <img src="/images/ramprasad-v-portrait-800.jpg" width={1066} height={1418} alt="Ramprasad V in a navy suit and tie" {...{ fetchpriority: "high" }} />
          </picture>
        </figure>
      </div>
    </div>
  )
}
