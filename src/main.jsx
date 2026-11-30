import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Polices hébergées avec le site (alphabet latin seulement) : plus de requête vers Google Fonts
import '@fontsource/lora/latin-400.css'
import '@fontsource/lora/latin-400-italic.css'
import '@fontsource/lora/latin-600.css'
import '@fontsource/lora/latin-700.css'
// Alphabet cyrillique pour la version russe : téléchargé seulement si la page en affiche
import '@fontsource/lora/cyrillic-400.css'
import '@fontsource/lora/cyrillic-400-italic.css'
import '@fontsource/lora/cyrillic-600.css'
import '@fontsource/lora/cyrillic-700.css'
import '../style.css'
import App from './App.jsx'
import { lang } from './data/index.js'

document.documentElement.lang = lang

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
