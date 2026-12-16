const VERSION = '1.0.4'
const CACHE_PREFIX = 'anotador-truco-'
const CACHE_NAME = `${CACHE_PREFIX}${VERSION}`
const BASE = '/anotador-truco/'
// Replaced during `vite build` with the complete, hashed asset list.
const CORE_ASSETS = ['__PRECACHE_MANIFEST__']

async function precache() {
    const cache = await caches.open(CACHE_NAME)

    try {
        await cache.addAll(CORE_ASSETS)
    } catch (error) {
        // An incomplete cache must never become active. Keep the previous
        // version available and remove only this failed candidate.
        await caches.delete(CACHE_NAME)
        throw error
    }
}

self.addEventListener('install', (event) => {
    event.waitUntil(precache().then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) =>
                Promise.all(
                    keys
                        .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
                        .map((key) => caches.delete(key)),
                ),
            )
            .then(() => self.clients.claim()),
    )
})

self.addEventListener('message', (event) => {
    if (event.data?.type === 'SKIP_WAITING') self.skipWaiting()
})

function cacheResponse(request, response) {
    if (response.ok && new URL(request.url).origin === self.location.origin) {
        const copy = response.clone()
        // The response can be returned immediately, but the cache write must
        // remain part of the fetch lifecycle so it is not abandoned.
        return caches
            .open(CACHE_NAME)
            .then((cache) => cache.put(request, copy))
            .catch(() => undefined)
            .then(() => response)
    }
    return response
}

function isPrecachedResource(request) {
    const requestUrl = new URL(request.url)
    return (
        requestUrl.origin === self.location.origin &&
        CORE_ASSETS.some((asset) => new URL(asset, self.location.origin).href === requestUrl.href)
    )
}

function matchCached(request) {
    const options = isPrecachedResource(request) ? { ignoreVary: true } : undefined
    return caches.match(request, options)
}

function fetchResource(event) {
    return fetch(event.request)
        .then((response) => cacheResponse(event.request, response))
        .catch(() =>
            event.request.mode === 'navigate'
                ? caches.match(BASE, { ignoreVary: true })
                : Response.error(),
        )
}

self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return
    event.respondWith(matchCached(event.request).then((cached) => cached || fetchResource(event)))
})
