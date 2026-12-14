import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const BASE = '/anotador-truco/'

function pwaPrecachePlugin() {
    let precacheManifest = null

    return {
        name: 'anotador-truco-pwa-precache',
        apply: 'build',
        generateBundle(_, bundle) {
            const generatedAssets = Object.keys(bundle)
                .filter((fileName) => fileName !== 'sw.js')
                .filter((fileName) => /\.(?:html|js|css)$/i.test(fileName))
                .map((fileName) => `${BASE}${fileName}`)

            const publicAssets = [
                `${BASE}manifest.webmanifest`,
                `${BASE}icon-192.png`,
                `${BASE}icon-512.png`,
                `${BASE}apple-touch-icon.png`,
            ]
            precacheManifest = JSON.stringify([
                ...new Set([`${BASE}`, ...generatedAssets, ...publicAssets]),
            ])
        },
        writeBundle(options) {
            const serviceWorkerPath = resolve(options.dir ?? 'dist', 'sw.js')
            const source = readFileSync(serviceWorkerPath, 'utf8')

            writeFileSync(
                serviceWorkerPath,
                source.replace("['__PRECACHE_MANIFEST__']", precacheManifest),
            )
        },
    }
}

export default defineConfig(({ command }) => ({
    plugins: [react(), pwaPrecachePlugin()],
    base: command === 'build' ? BASE : '/',
    test: {
        environment: 'jsdom',
        setupFiles: './src/test/setup.js',
        globals: true,
    },
}))
