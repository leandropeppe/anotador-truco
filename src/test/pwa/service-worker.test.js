import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const worker = readFileSync('public/sw.js', 'utf8')

describe('contrato del Service Worker', () => {
    it('instala una caché versionada y precarga el shell', () => {
        expect(worker).toContain("addEventListener('install'")
        expect(worker).toContain('caches.open(CACHE_NAME)')
        expect(worker).toContain('cache.addAll(CORE_ASSETS)')
        expect(worker).toContain("'/anotador-truco/'")
    })

    it('activa de forma atómica y solo elimina cachés administradas', () => {
        expect(worker).toContain('key.startsWith(CACHE_PREFIX)')
        expect(worker).toContain('self.clients.claim()')
        expect(worker).not.toContain('localStorage')
        expect(worker).not.toContain('static.cloudflareinsights.com')
        expect(worker).not.toContain('googletagmanager.com')
        expect(worker).not.toContain('G-NFPJH5M7CV')
    })

    it('resuelve navegación offline y conserva recursos de la versión activa', () => {
        expect(worker).toContain("event.request.mode === 'navigate'")
        expect(worker).toContain('caches.match(BASE, { ignoreVary: true })')
        expect(worker).toContain('response.clone()')
    })
})
