import { lazy, Suspense, useCallback, useEffect, useMemo, useState, type ComponentType } from 'react'
import { sections, type SectionId } from './config/sections'
import { UiContext, goToSection, type Overlay, type Ui } from './context/ui'
import { useScrollSpy } from './hooks/useScrollSpy'
import { useReveal } from './hooks/useReveal'
import { useParallax } from './hooks/useParallax'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Skills } from './sections/Skills'
import { Experience } from './sections/Experience'
import { Projects } from './sections/Projects'
import { Certifications } from './sections/Certifications'
import { Contact } from './sections/Contact'

const CommandPalette = lazy(() => import('./components/overlays/CommandPalette'))
const Terminal = lazy(() => import('./components/overlays/Terminal'))
const ResumeViewer = lazy(() => import('./components/overlays/ResumeViewer'))
const ProjectDetails = lazy(() => import('./components/overlays/ProjectDetails'))
const CertificateViewer = lazy(() => import('./components/overlays/CertificateViewer'))

// Keyed by SectionId: adding a section to the config without a component is a type error.
const views: Record<SectionId, ComponentType> = {
  home: Hero,
  about: About,
  skills: Skills,
  experience: Experience,
  projects: Projects,
  certifications: Certifications,
  contact: Contact,
}

export default function App() {
  const active = useScrollSpy()
  useReveal()
  useParallax()
  const [overlay, setOverlay] = useState<Overlay>(null)
  const [certQuery, setCertQuery] = useState({ q: '', nonce: 0 })

  const searchCertificates = useCallback((q: string) => {
    setOverlay(null)
    setCertQuery((c) => ({ q, nonce: c.nonce + 1 }))
    setTimeout(() => goToSection('certifications'), 0)
  }, [])
  const ui = useMemo<Ui>(() => ({ open: setOverlay, searchCertificates, certQuery }), [searchCertificates, certQuery])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOverlay((o) => (o?.type === 'palette' ? null : { type: 'palette' }))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const close = useCallback(() => setOverlay(null), [])

  return (
    <UiContext.Provider value={ui}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header active={active} />
      <main id="main">
        {sections.map((s) => {
          const View = views[s.id]
          return <View key={s.id} />
        })}
      </main>
      <Footer />
      <Suspense fallback={null}>
        {overlay?.type === 'palette' && <CommandPalette onClose={close} />}
        {overlay?.type === 'terminal' && <Terminal onClose={close} />}
        {overlay?.type === 'resume' && <ResumeViewer onClose={close} />}
        {overlay?.type === 'project' && <ProjectDetails id={overlay.id} onClose={close} />}
        {overlay?.type === 'certificate' && <CertificateViewer id={overlay.id} onClose={close} />}
      </Suspense>
    </UiContext.Provider>
  )
}
