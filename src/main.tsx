import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import CompetitiveDirectorUI from './CompetitiveDirector.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CompetitiveDirectorUI></CompetitiveDirectorUI>
  </StrictMode>,
)
