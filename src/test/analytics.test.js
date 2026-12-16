import { describe, expect, it, vi } from 'vitest'
import { initializeAnalytics } from '../analytics.js'

function createDocument() {
    const head = { appendChild: vi.fn() }
    return {
        createElement: vi.fn(() => ({ dataset: {} })),
        head,
        querySelector: vi.fn(() => null),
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

    it('no solicita Analytics durante el desarrollo local', () => {
        const documentObject = createDocument()
        const result = initializeAnalytics({
            windowObject: { location: { hostname: 'localhost' } },
            documentObject,
        })

        expect(result).toBe(false)
        expect(documentObject.createElement).not.toHaveBeenCalled()
        expect(documentObject.head.appendChild).not.toHaveBeenCalled()
    })
})
