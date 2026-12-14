import { publicPath } from './pwaConfig.js'

export function registerServiceWorker({
    isProduction = !import.meta.env?.DEV,
    navigatorObject = globalThis.navigator,
} = {}) {
    if (!isProduction || !navigatorObject?.serviceWorker) return Promise.resolve(null)
    return navigatorObject.serviceWorker
        .register(publicPath('sw.js'), { scope: publicPath('') })
        .then((registration) => {
            const windowObject = globalThis.window
            let reloading = false
            navigatorObject.serviceWorker.addEventListener?.('controllerchange', () => {
                if (reloading) return
                reloading = true
                windowObject?.location?.reload?.()
            })
            windowObject?.addEventListener('focus', () => registration.update?.())
            registration.update?.()
            return registration
        })
        .catch(() => null)
}
