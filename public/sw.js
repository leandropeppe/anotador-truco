const VERSION = '1.0.1'
const CACHE_PREFIX = 'anotador-truco-'
const CACHE_NAME = `${CACHE_PREFIX}${VERSION}`
const BASE = '/anotador-truco/'
const CORE_ASSETS = [
    BASE,
    `${BASE}manifest.webmanifest`,
    `${BASE}icon-192.png`,
    `${BASE}icon-512.png`,
    `${BASE}apple-touch-icon.png`,
]

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches
            .open(CACHE_NAME)
            .then((cache) => cache.addAll(CORE_ASSETS))
            .then(() => self.skipWaiting()),
    )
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
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy))
    }
    return response
}

function fetchResource(event) {
    return fetch(event.request)
        .then((response) => cacheResponse(event.request, response))
        .catch(() => (event.request.mode === 'navigate' ? caches.match(BASE) : Response.error()))
}

self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return
    event.respondWith(caches.match(event.request).then((cached) => cached || fetchResource(event)))
})
