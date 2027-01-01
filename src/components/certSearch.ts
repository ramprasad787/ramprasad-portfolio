import { categories, type Certificate } from '../data/certificates'

/** Every word of the query must appear somewhere in the certificate's text. */
export function matches(c: Certificate, query: string): boolean {
  const cat = categories.find((x) => x.id === c.category)!
  const hay = `${c.title} ${c.issuer} ${cat.label} ${cat.short} ${c.credentialId ?? ''}`.toLowerCase()
  return query.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.includes(w))
}
