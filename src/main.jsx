import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { registerServiceWorker } from './pwa/registerServiceWorker.js'

createRoot(document.getElementById('app')).render(
    <StrictMode>
        <App />
    </StrictMode>,
)

registerServiceWorker()
