import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { Dialog } from '../Dialog'
import { goToSection } from '../../context/ui'
import { sections } from '../../config/sections'
import { site } from '../../config/site'
import { skillGroups } from '../../data/skills'
import { projects } from '../../data/projects'
import { education } from '../../data/education'
import { internships } from '../../data/experience'

const commands: Record<string, { help: string; run: () => string[] }> = {
  about: { help: 'who I am', run: () => [`${site.name}, ${site.designation}`, site.tagline, `Based in ${site.location}`] },
  skills: { help: 'technologies by area', run: () => skillGroups.map((g) => `${g.title}: ${g.items.join(', ')}`) },
  experience: { help: 'internships', run: () => internships.map((i) => `${i.organization}: ${i.role} (${i.period})`) },
  projects: { help: 'what I have built', run: () => projects.map((p) => `${p.name} [${p.stack.join(', ')}]`) },
  education: { help: 'academic background', run: () => education.map((e) => `${e.level}, ${e.institution}${e.period ? ` (${e.period})` : ''}${e.score ? `: ${e.score}` : ''}`) },
  contact: { help: 'how to reach me', run: () => ['Use the contact form (type "open contact"),', `or LinkedIn: ${site.linkedin}`] },
}
const helpText = () => [
  ...Object.entries(commands).map(([k, c]) => `${k.padEnd(12)}${c.help}`),
  'open <id>   go to a section', 'clear       clear the screen', 'exit        close the terminal',
]

interface Entry { cmd?: string; out: string[] }

export default function Terminal({ onClose }: { onClose: () => void }) {
  const [log, setLog] = useState<Entry[]>([{ out: ['Type "help" to see the available commands.'] }])
  const [input, setInput] = useState('')
  const history = useRef<string[]>([])
  const at = useRef(0)
  const screen = useRef<HTMLDivElement>(null)

  useEffect(() => {
    screen.current?.scrollTo(0, screen.current.scrollHeight)
  }, [log])

  const run = (raw: string) => {
    const cmd = raw.trim()
    if (!cmd) return
    history.current.push(cmd)
    at.current = history.current.length
    setInput('')
    const [name, arg] = cmd.toLowerCase().split(/\s+/)
    if (name === 'clear') return setLog([])
    if (name === 'exit') return onClose()
    let out: string[]
    if (name === 'help') out = helpText()
    else if (name === 'open') {
      const s = sections.find((x) => x.id === arg) ?? (['education', 'achievements'].includes(arg) ? { id: arg } : undefined)
      if (s) {
        onClose()
        setTimeout(() => goToSection(s.id), 0)
        return
      }
      out = [`Sections: ${sections.map((x) => x.id).join(', ')}`]
    } else out = commands[name]?.run() ?? [`Unknown command: ${name}. Type "help".`]
    setLog((l) => [...l, { cmd, out }])
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
    e.preventDefault()
    at.current = Math.max(0, Math.min(history.current.length, at.current + (e.key === 'ArrowUp' ? -1 : 1)))
    setInput(history.current[at.current] ?? '')
  }

  return (
    <Dialog label="Developer terminal" title="ramprasad@portfolio" onClose={onClose} className="dialog--terminal">
      <div className="term__screen" ref={screen} role="log" aria-live="polite" tabIndex={0}>
        {log.map((e, i) => (
          <div key={i}>
            {e.cmd && <p className="term__cmd">$ {e.cmd}</p>}
            {e.out.map((line, j) => <p key={j}>{line}</p>)}
          </div>
        ))}
      </div>
      <div className="term__quick">
        {['help', ...Object.keys(commands)].map((c) => <button key={c} type="button" onClick={() => run(c)}>{c}</button>)}
      </div>
      <form className="term__prompt" onSubmit={(e: FormEvent) => { e.preventDefault(); run(input) }}>
        <label htmlFor="term-input" aria-hidden="true">$</label>
        <input id="term-input" data-autofocus aria-label="Terminal command" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={onKey} autoComplete="off" autoCapitalize="off" spellCheck={false} />
      </form>
    </Dialog>
  )
}
