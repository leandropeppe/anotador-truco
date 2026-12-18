import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { initializeAnalytics } from './analytics.js'
import { registerServiceWorker } from './pwa/registerServiceWorker.js'
import AnalyticsConsent from './components/AnalyticsConsent.jsx'

createRoot(document.getElementById('app')).render(
    <StrictMode>
        <App />
        <AnalyticsConsent />
    </StrictMode>,
)

registerServiceWorker()
initializeAnalytics()
