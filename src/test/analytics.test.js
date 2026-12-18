import { describe, expect, it, vi } from 'vitest'
import {
    initializeAnalytics,
    initializeGoogleAnalytics,
    setAnalyticsConsent,
} from '../analytics.js'

function createDocument() {
    const head = { appendChild: vi.fn() }
    return {
        createElement: vi.fn(() => ({ dataset: {} })),
        head,
        querySelector: vi.fn(() => null),
    }
}

function createStorage() {
    const values = new Map()
    return {
        getItem: (key) => values.get(key) ?? null,
        setItem: (key, value) => values.set(key, value),
    }
}

describe('Cloudflare Web Analytics', () => {
    it('inyecta el beacon solamente en el host de producción', () => {
        const documentObject = createDocument()
        const result = initializeAnalytics({
            windowObject: { location: { hostname: 'leandropeppe.github.io' } },
            documentObject,
        })
        const script = documentObject.createElement.mock.results[0].value

        expect(result).toBe(true)
        expect(script.type).toBe('module')
        expect(script.src).toBe('https://static.cloudflareinsights.com/beacon.min.js')
        expect(script.dataset.cfBeacon).toContain('f7598a8040dd48a5a91b811537cdf117')
        expect(documentObject.head.appendChild).toHaveBeenCalledWith(script)
    })
})

describe('Google Analytics 4', () => {
    it('no solicita Analytics durante el desarrollo local', () => {
        const documentObject = createDocument()
        const windowObject = {
            location: { hostname: 'localhost' },
            localStorage: createStorage(),
        }

        expect(initializeAnalytics({ windowObject, documentObject })).toBe(false)
        expect(initializeGoogleAnalytics({ windowObject, documentObject })).toBe(false)
        expect(documentObject.createElement).not.toHaveBeenCalled()
    })

    it('no carga GA4 antes del consentimiento', () => {
        const documentObject = createDocument()
        const windowObject = {
            location: { hostname: 'leandropeppe.github.io' },
            localStorage: createStorage(),
        }

        expect(initializeGoogleAnalytics({ windowObject, documentObject })).toBe(false)
        expect(documentObject.head.appendChild).not.toHaveBeenCalled()
    })

    it('carga GA4 una sola vez y desactiva publicidad y personalización', () => {
        const documentObject = createDocument()
        let scriptAdded = false
        documentObject.querySelector.mockImplementation((selector) =>
            selector === 'script[data-google-analytics]' && scriptAdded ? {} : null,
        )
        documentObject.head.appendChild.mockImplementation(() => {
            scriptAdded = true
        })
        const windowObject = {
            location: { hostname: 'leandropeppe.github.io' },
            localStorage: createStorage(),
        }

        setAnalyticsConsent('granted', { windowObject, documentObject })
        expect(initializeGoogleAnalytics({ windowObject, documentObject })).toBe(false)
        expect(documentObject.head.appendChild).toHaveBeenCalledTimes(1)
        expect(windowObject.dataLayer[1][0]).toBe('config')
        expect(windowObject.dataLayer[1][1]).toBe('G-NFPJH5M7CV')
        expect(windowObject.dataLayer[1][2]).toMatchObject({
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
        })
    })

    it('revoca el consentimiento sin cargar el script', () => {
        const documentObject = createDocument()
        const gtag = vi.fn()
        const windowObject = {
            location: { hostname: 'leandropeppe.github.io' },
            localStorage: createStorage(),
            gtag,
        }

        setAnalyticsConsent('denied', { windowObject, documentObject })
        expect(gtag).toHaveBeenCalledWith('consent', 'update', { analytics_storage: 'denied' })
        expect(documentObject.head.appendChild).not.toHaveBeenCalled()
    })
})
