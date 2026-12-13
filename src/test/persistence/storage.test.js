import { describe, expect, it } from 'vitest'
import { loadState, saveState, STORAGE_KEY } from '../../persistence/storage.js'

const memoryStorage = () => ({
    data: {},
    getItem(key) {
        return this.data[key] ?? null
    },
    setItem(key, value) {
        this.data[key] = value
    },
})

describe('persistencia', () => {
    it('serializa y recupera el estado versionado', () => {
        const storage = memoryStorage()
        const state = { match: null, previousResults: [] }
        expect(saveState(state, storage).ok).toBe(true)
        expect(JSON.parse(storage.data[STORAGE_KEY]).version).toBe(2)
        expect(loadState(storage).previousResults).toEqual([])
    })
    it('recupera un estado seguro frente a datos inválidos o escritura interrumpida', () => {
        const storage = memoryStorage()
        storage.data[STORAGE_KEY] = '{no-json'
        expect(loadState(storage).match).toBeNull()
        const failing = {
            getItem: () => null,
            setItem: () => {
                throw new Error('fallo')
            },
        }
        expect(saveState({ match: null, previousResults: [] }, failing).ok).toBe(false)
    })
})
