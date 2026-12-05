import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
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
import './index.css'
import App from './App.jsx'

// Hash routing for static previews (VITE_HASH_ROUTER=1), normal URLs otherwise
const Router = import.meta.env.VITE_HASH_ROUTER === '1' ? HashRouter : BrowserRouter

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
)
