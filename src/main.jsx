import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../style.css'
import App from './App.jsx'
import { lang } from './data/index.js'

document.documentElement.lang = lang

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
