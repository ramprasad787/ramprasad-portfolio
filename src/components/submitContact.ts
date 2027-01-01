import { web3forms } from '../config/site'

export interface ContactValues { name: string; email: string; subject: string; message: string }
export type SubmitResult = { ok: true } | { ok: false; reason: string }

export async function submitContact(v: ContactValues, timeoutMs = 15000): Promise<SubmitResult> {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), timeoutMs)
  try {
    const res = await fetch(web3forms.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: web3forms.accessKey,
        from_name: 'Portfolio contact form',
        name: v.name.trim(),
        email: v.email.trim(),
        subject: `[Portfolio] ${v.subject.trim()}`,
        message: v.message.trim(),
        botcheck: false,
      }),
      signal: ctrl.signal,
    })
    const data: { success?: boolean } = await res.json().catch(() => ({}))
    if (res.ok && data.success === true) return { ok: true }
    if (res.status === 429) return { ok: false, reason: 'Too many messages were sent in a short time. Please try again later.' }
    return { ok: false, reason: 'The form service did not accept the message.' }
  } catch {
    return {
      ok: false,
      reason: ctrl.signal.aborted
        ? 'The request timed out, so delivery could not be confirmed.'
        : 'Network error: the message could not be sent. Check your connection.',
    }
  } finally {
    clearTimeout(timer)
  }
}
