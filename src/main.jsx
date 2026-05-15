import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@salesforce-ux/design-system-2/dist/css/bundled/slds2.cosmos.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
