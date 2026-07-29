import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { LeagueProvider } from './LeagueContext.tsx'
import { initSentry } from './observability'

initSentry();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LeagueProvider>
      <App />
    </LeagueProvider>
  </StrictMode>,
)
