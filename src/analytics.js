const PRODUCTION_HOST = 'leandropeppe.github.io'
const ANALYTICS_SRC = 'https://static.cloudflareinsights.com/beacon.min.js'
const ANALYTICS_TOKEN = 'f7598a8040dd48a5a91b811537cdf117'

export function initializeAnalytics({
    windowObject = globalThis.window,
    documentObject = globalThis.document,
} = {}) {
    if (windowObject?.location?.hostname !== PRODUCTION_HOST || !documentObject?.createElement) {
        return false
    }
    if (documentObject.querySelector?.('script[data-cf-beacon]')) return false

    const script = documentObject.createElement('script')
    script.type = 'module'
    script.src = ANALYTICS_SRC
    script.dataset.cfBeacon = JSON.stringify({ token: ANALYTICS_TOKEN })
    documentObject.head?.appendChild(script)
    return true
}
