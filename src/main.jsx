import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/poppins/300'
import '@fontsource/poppins/400'
import '@fontsource/poppins/500'
import '@fontsource/poppins/600'
import '@fontsource/poppins/700'
import '@fontsource/poppins/800'
import '@fontsource/bebas-neue/400'
import '@fontsource/big-shoulders-display/900'
import '@fontsource/comfortaa/700'
import '@fontsource/inter/400'
import '@fontsource/inter/500'
import '@fontsource/inter/600'
import './styles/tokens.css'
import './styles/global.css'
import App from './App.jsx'
import { keepDesktopScale } from './utils/desktopScale.js'

keepDesktopScale()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
