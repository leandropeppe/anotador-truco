import { describe, expect, it, vi, afterEach } from 'vitest'
import { createUniqueId } from '../../domain/id.js'

describe('identificadores únicos', () => {
    afterEach(() => vi.unstubAllGlobals())

    it('usa crypto.randomUUID cuando está disponible', () => {
        const randomUUID = vi.fn(() => 'uuid-nativo')
        vi.stubGlobal('crypto', { randomUUID, getRandomValues: vi.fn() })

        expect(createUniqueId()).toBe('uuid-nativo')
        expect(randomUUID).toHaveBeenCalledOnce()
    })

    it('genera un UUID v4 con crypto.getRandomValues como alternativa', () => {
        const getRandomValues = vi.fn((bytes) => {
            bytes.fill(0xab)
            return bytes
        })
        vi.stubGlobal('crypto', { getRandomValues })

        const id = createUniqueId()

        expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        expect(getRandomValues).toHaveBeenCalledOnce()
    })
})
