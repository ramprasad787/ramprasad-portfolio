import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { CircleAlert, CircleCheck, Loader2, Send } from 'lucide-react'
import { submitContact, type ContactValues } from './submitContact'
import { site } from '../config/site'

type Status = { state: 'idle' | 'submitting' | 'success' } | { state: 'error'; reason: string }
type Errors = Partial<Record<keyof ContactValues, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const empty: ContactValues = { name: '', email: '', subject: '', message: '' }

function validate(v: ContactValues): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Please add a subject (at least 3 characters).'
  if (v.message.trim().length < 10) e.message = 'Please write a message (at least 10 characters).'
  return e
}

export function ContactForm() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>({ state: 'idle' })
  const [ready, setReady] = useState(false)
  const inflight = useRef(false)
  const botcheck = useRef<HTMLInputElement>(null)
  // Until React has hydrated, a click would reload the page and lose the message.
  useEffect(() => setReady(true), [])

  const bind = (k: keyof ContactValues) => ({
    id: `cf-${k}`,
    name: k,
    value: values[k],
    required: true,
    'aria-invalid': !!errors[k],
    'aria-describedby': errors[k] ? `cf-${k}-err` : undefined,
    onChange: (ev: { target: { value: string } }) => {
      setValues((s) => ({ ...s, [k]: ev.target.value }))
      if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }))
    },
  })

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    if (inflight.current) return
    const errs = validate(values)
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      setStatus({ state: 'idle' })
      document.getElementById(`cf-${first}`)?.focus()
      return
    }
    // Only bots tick the hidden box: drop the message without contacting the service.
    if (botcheck.current?.checked) {
      setValues(empty)
      setStatus({ state: 'success' })
      return
    }
    inflight.current = true
    setStatus({ state: 'submitting' })
    const result = await submitContact(values)
    inflight.current = false
    if (result.ok) {
      setValues(empty)
      setStatus({ state: 'success' })
    } else setStatus({ state: 'error', reason: result.reason })
  }

  const busy = status.state === 'submitting'

  return (
    <form className="form" onSubmit={onSubmit} noValidate aria-label="Contact form" aria-busy={busy}>
      <div className="form__row">
        <Field name="name" label="Name" error={errors.name}>
          <input {...bind('name')} type="text" autoComplete="name" maxLength={100} />
        </Field>
        <Field name="email" label="Email address" error={errors.email}>
          <input {...bind('email')} type="email" autoComplete="email" maxLength={200} />
        </Field>
      </div>
      <Field name="subject" label="Subject" error={errors.subject}>
        <input {...bind('subject')} type="text" maxLength={150} />
      </Field>
      <Field name="message" label="Message" error={errors.message}>
        <textarea {...bind('message')} rows={6} maxLength={4000} />
      </Field>

      <input ref={botcheck} type="checkbox" name="botcheck" className="form__hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="form__foot">
        <button type="submit" className="btn btn--light" disabled={!ready || busy}>
          {busy ? <><Loader2 size={17} className="spin" aria-hidden="true" /> Sending…</> : <>Send message <Send size={16} aria-hidden="true" /></>}
        </button>
        <div className={`form__status form__status--${status.state}`} role="status" aria-live="polite">
          {status.state === 'success' && (
            <p className="fade-in"><CircleCheck size={18} aria-hidden="true" /> Thank you, your message has been sent.</p>
          )}
          {status.state === 'error' && (
            <p className="fade-in">
              <CircleAlert size={18} aria-hidden="true" />
              <span>{status.reason} Your text is still in the form, or you can reach me on <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>.</span>
            </p>
          )}
        </div>
      </div>
    </form>
  )
}

function Field({ name, label, error, children }: { name: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div className={`field${error ? ' field--error' : ''}`}>
      <label htmlFor={`cf-${name}`}>{label}</label>
      {children}
      {error && <p id={`cf-${name}-err`} className="field__err">{error}</p>}
    </div>
  )
}
