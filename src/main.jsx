import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { initializeAnalytics } from './analytics.js'
import { registerServiceWorker } from './pwa/registerServiceWorker.js'

createRoot(document.getElementById('app')).render(
    <StrictMode>
        <App />
    </StrictMode>,
)

registerServiceWorker()
initializeAnalytics()
