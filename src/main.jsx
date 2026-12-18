import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { getMembers } from './services/members'
import { ensureSampleHistory } from './services/mealScans'

// Frontend preview: give the sample members a week of past meals to report on.
ensureSampleHistory(getMembers())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
