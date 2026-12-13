import { describe, expect, it, vi } from 'vitest'
import { registerServiceWorker } from '../../pwa/registerServiceWorker.js'

describe('registro del Service Worker', () => {
    it('no registra en desarrollo', async () => {
        const serviceWorker = { register: vi.fn() }
        await registerServiceWorker({ isProduction: false, navigatorObject: { serviceWorker } })
        expect(serviceWorker.register).not.toHaveBeenCalled()
    })

    it('registra en producción con la base pública', async () => {
        const register = vi.fn().mockResolvedValue({})
        await registerServiceWorker({
            isProduction: true,
            navigatorObject: { serviceWorker: { register } },
        })
        expect(register).toHaveBeenCalledWith('/anotador-truco/sw.js', {
            scope: '/anotador-truco/',
        })
    })

    it('no bloquea navegadores sin soporte', async () => {
        await expect(
            registerServiceWorker({ isProduction: true, navigatorObject: {} }),
        ).resolves.toBeNull()
    })
})
