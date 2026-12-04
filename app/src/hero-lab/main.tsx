import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/geist/index.css'
import '@fontsource-variable/geist-mono/index.css'
import '@fontsource-variable/bricolage-grotesque/index.css'
import '../index.css'
import './hero-lab.css'
import { HeroLab } from './HeroLab'
import { loadPortfolioData } from '../data/content'

// Prototype playground entry. Served at /hero-lab/ by `npm run dev`; not part of the production build.
const rootEl = document.getElementById('root')!

loadPortfolioData()
  .then(() => {
    createRoot(rootEl).render(
      <StrictMode>
        <HeroLab />
      </StrictMode>,
    )
  })
  .catch((err) => {
    console.error(err)
    rootEl.textContent = 'Unable to load portfolio data.'
  })
