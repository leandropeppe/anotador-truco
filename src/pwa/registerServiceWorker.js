import { publicPath } from './pwaConfig.js'

export function registerServiceWorker({
    isProduction = !import.meta.env?.DEV,
    navigatorObject = globalThis.navigator,
} = {}) {
    if (!isProduction || !navigatorObject?.serviceWorker) return Promise.resolve(null)
    return navigatorObject.serviceWorker
        .register(publicPath('sw.js'), { scope: publicPath('') })
        .then((registration) => {
            registration.update?.()
            const windowObject = globalThis.window
            windowObject?.addEventListener('focus', () => registration.update?.(), { once: true })
            return registration
        })
        .catch(() => null)
}
