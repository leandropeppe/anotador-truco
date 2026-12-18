const PRODUCTION_HOST = 'leandropeppe.github.io'
const CLOUDFLARE_SRC = 'https://static.cloudflareinsights.com/beacon.min.js'
const CLOUDFLARE_TOKEN = 'f7598a8040dd48a5a91b811537cdf117'
const GOOGLE_ANALYTICS_SRC = 'https://www.googletagmanager.com/gtag/js?id=G-NFPJH5M7CV'
const GOOGLE_ANALYTICS_ID = 'G-NFPJH5M7CV'
const CONSENT_STORAGE_KEY = 'mato-y-voy.analytics-consent'

function isProduction(windowObject) {
    return windowObject?.location?.hostname === PRODUCTION_HOST
}

function getStorage(windowObject) {
    try {
        return windowObject?.localStorage
    } catch {
        return null
    }
}

export function getAnalyticsConsent({ windowObject = globalThis.window } = {}) {
    const value = getStorage(windowObject)?.getItem(CONSENT_STORAGE_KEY)
    return value === 'granted' || value === 'denied' ? value : null
}

export function setAnalyticsConsent(
    consent,
    { windowObject = globalThis.window, documentObject = globalThis.document } = {},
) {
    if (consent !== 'granted' && consent !== 'denied') return false
    getStorage(windowObject)?.setItem(CONSENT_STORAGE_KEY, consent)
    if (consent === 'granted') initializeGoogleAnalytics({ windowObject, documentObject })
    else if (typeof windowObject?.gtag === 'function') {
        windowObject.gtag('consent', 'update', { analytics_storage: 'denied' })
    }
    return true
}

export function initializeCloudflareAnalytics({
    windowObject = globalThis.window,
    documentObject = globalThis.document,
} = {}) {
    if (!isProduction(windowObject) || !documentObject?.createElement) return false
    if (documentObject.querySelector?.('script[data-cf-beacon]')) return false

    const script = documentObject.createElement('script')
    script.type = 'module'
    script.src = CLOUDFLARE_SRC
    script.dataset.cfBeacon = JSON.stringify({ token: CLOUDFLARE_TOKEN })
    documentObject.head?.appendChild(script)
    return true
}

export function initializeGoogleAnalytics({
    windowObject = globalThis.window,
    documentObject = globalThis.document,
} = {}) {
    if (
        !isProduction(windowObject) ||
        getAnalyticsConsent({ windowObject }) !== 'granted' ||
        !documentObject?.createElement
    ) {
        return false
    }
    if (documentObject.querySelector?.('script[data-google-analytics]')) return false

    const script = documentObject.createElement('script')
    script.async = true
    script.src = GOOGLE_ANALYTICS_SRC
    script.dataset.googleAnalytics = GOOGLE_ANALYTICS_ID
    documentObject.head?.appendChild(script)

    windowObject.dataLayer = windowObject.dataLayer || []
    windowObject.gtag =
        windowObject.gtag ||
        function gtag() {
            windowObject.dataLayer.push(arguments)
        }
    windowObject.gtag('js', new Date())
    windowObject.gtag('config', GOOGLE_ANALYTICS_ID, {
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
    })
    return true
}

export function initializeAnalytics(options = {}) {
    return initializeCloudflareAnalytics(options)
}
