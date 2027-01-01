import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/sora'
import '@fontsource-variable/manrope'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/layout.css'
import './styles/sections.css'
import './styles/projects.css'
import './styles/certificates.css'
import './styles/contact.css'
import './styles/overlays.css'
import App from './App'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)
// The production build is pre-rendered to static HTML (see scripts/prerender.mjs) and hydrated here.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
