/**
 * The ONE source of truth for page order.
 * Navigation, section numbers, the command palette and the terminal are all
 * derived from this list. To reorder, add or remove a section, edit it here
 * (and register the component in src/App.tsx — TypeScript will insist).
 */
export const sections = [
  { id: 'home', label: 'Home', numbered: true },
  { id: 'about', label: 'About', numbered: true },
  { id: 'skills', label: 'Skills', numbered: true },
  { id: 'projects', label: 'Projects', numbered: true },
  { id: 'experience', label: 'Experience', numbered: true },
  { id: 'certifications', label: 'Certifications', numbered: true },
  { id: 'contact', label: 'Contact', numbered: true },
] as const

export type SectionId = (typeof sections)[number]['id']

/** "01", "02" … counted over numbered sections only; '' for unnumbered ones. */
export function sectionNumber(id: SectionId): string {
  const i = sections.filter((s) => s.numbered).findIndex((s) => s.id === id)
  return i < 0 ? '' : String(i + 1).padStart(2, '0')
}
