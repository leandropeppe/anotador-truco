import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const manifest = JSON.parse(readFileSync('public/manifest.webmanifest', 'utf8'))

describe('contrato del manifest PWA', () => {
    it('declara identidad instalable y alcance público', () => {
        expect(manifest.name).toBe('Mato y Voy')
        expect(manifest.short_name).toBe('Mato y Voy')
        expect(manifest.display).toBe('standalone')
        expect(manifest.scope).toBe('/anotador-truco/')
        expect(manifest.start_url).toBe('/anotador-truco/')
        expect(manifest.icons).toEqual(
            expect.arrayContaining([
                expect.objectContaining({ sizes: '192x192', type: 'image/png' }),
                expect.objectContaining({ sizes: '512x512', type: 'image/png' }),
            ]),
        )
    })

    it('incluye metadatos web y de Apple', () => {
        const html = readFileSync('index.html', 'utf8')
        expect(html).toContain('rel="manifest"')
        expect(html).toContain('apple-touch-icon.png')
        expect(html).toContain('viewport-fit=cover')
        expect(html).toContain('<title>Mato y Voy</title>')
        expect(html).toContain('apple-mobile-web-app-title" content="Mato y Voy"')
    })
})
