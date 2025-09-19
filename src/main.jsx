import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router } from 'react-router-dom'
import './index.css'
import MainPage from './mainPage.jsx'

createRoot(document.getElementById('root')).render(
  <Router>
    <StrictMode>
      <MainPage />
    </StrictMode>,
  </Router>
)
