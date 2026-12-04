import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/geist/index.css'
import '@fontsource-variable/geist-mono/index.css'
import '@fontsource-variable/bricolage-grotesque/index.css'
import './index.css'
import './pen.css'
import App from './App'
import { loadPortfolioData } from './data/content'
import { refreshSiteDocs } from './data/corpus'

const rootEl = document.getElementById('root')!

loadPortfolioData()
  .then(() => {
    refreshSiteDocs()
    createRoot(rootEl).render(
      <StrictMode>
        <App />
      </StrictMode>,
    )
  })
  .catch((err) => {
    console.error(err)
    rootEl.textContent = 'Unable to load portfolio data. Please refresh the page.'
  })
