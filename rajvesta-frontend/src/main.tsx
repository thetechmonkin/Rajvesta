import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import config from './config'
import App from './App.tsx'
import './styles/theme.css'

// Extend Window type to include appConfig
declare global {
  interface Window {
    appConfig: typeof config;
  }
}

window.appConfig = config

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
