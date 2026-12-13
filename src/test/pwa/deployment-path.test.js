import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('artefactos de distribución', () => {
    it('configura la base de producción sin romper desarrollo', () => {
        expect(readFileSync('vite.config.js', 'utf8')).toContain("'/anotador-truco/'")
        expect(readFileSync('vite.config.js', 'utf8')).toContain("command === 'build'")
    })

    it('mantiene los artefactos públicos requeridos', () => {
        for (const file of [
            'public/manifest.webmanifest',
            'public/sw.js',
            'public/icon-192.png',
            'public/icon-512.png',
            'public/apple-touch-icon.png',
        ])
            expect(existsSync(file)).toBe(true)
    })
})
