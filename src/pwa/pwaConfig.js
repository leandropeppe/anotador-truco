export const APP_VERSION = '1.0.4'
export const PUBLIC_BASE = '/anotador-truco/'
export const CACHE_NAME = `anotador-truco-${APP_VERSION}`

export function publicPath(path = '') {
    return `${PUBLIC_BASE}${String(path).replace(/^\//, '')}`
}

export function cacheResources() {
    return [
        publicPath(''),
        publicPath('manifest.webmanifest'),
        publicPath('icon-192.png'),
        publicPath('icon-512.png'),
        publicPath('apple-touch-icon.png'),
    ]
}
