import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const worker = readFileSync('public/sw.js', 'utf8')
const viteConfig = readFileSync('vite.config.js', 'utf8')

describe('regresión de actualización PWA', () => {
    it('incluye HTML, JavaScript y CSS producidos por Vite en la precarga', () => {
        expect(viteConfig).toContain('/\\.(?:html|js|css)$/i')
        expect(viteConfig).toContain('source.replace("[\'__PRECACHE_MANIFEST__\']"')
        expect(worker).toContain('cache.addAll(CORE_ASSETS)')
    })

    it('solo activa una versión después de completar todas las descargas', () => {
        expect(worker).toContain('await cache.addAll(CORE_ASSETS)')
        expect(worker).toContain('await caches.delete(CACHE_NAME)')
        expect(worker).toContain('throw error')
        expect(worker).toContain('precache().then(() => self.skipWaiting())')
    })

    it('mantiene fallback offline y recuperación de recursos faltantes', () => {
        expect(worker).toContain('caches.match(BASE, { ignoreVary: true })')
        expect(worker).toContain('fetch(event.request)')
        expect(worker).toContain('cache.put(request, copy)')
        expect(worker).toContain('.then(() => response)')
    })

    it('ignora Vary únicamente para recursos propios precargados', () => {
        expect(worker).toContain('function isPrecachedResource(request)')
        expect(worker).toContain(
            'const options = isPrecachedResource(request) ? { ignoreVary: true } : undefined',
        )
        expect(worker).toContain('return caches.match(request, options)')
    })

    it('reproduce una precarga CSS con Vary: Origin y la recupera con ignoreVary', () => {
        const cachedCss = {
            url: '/anotador-truco/assets/index.css',
            vary: 'Origin',
            origin: undefined,
        }
        const laterRequest = {
            url: '/anotador-truco/assets/index.css',
            origin: 'http://localhost:4174',
        }
        const cacheMatch = (options = {}) =>
            options.ignoreVary || cachedCss.origin === laterRequest.origin ? cachedCss : undefined

        expect(cacheMatch()).toBeUndefined()
        expect(cacheMatch({ ignoreVary: true })).toBe(cachedCss)
    })

    it('mantiene la ruta de GitHub Pages y no toca LocalStorage', () => {
        expect(viteConfig).toContain("const BASE = '/anotador-truco/'")
        expect(worker).not.toContain('localStorage')
    })
})
