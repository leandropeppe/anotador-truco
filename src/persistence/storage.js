import { createEmptyState, migrateStoredState, STORAGE_VERSION } from './migrations.js'

export const STORAGE_KEY = 'anotador-truco-state'

function getDefaultStorage() {
    try {
        return typeof window === 'undefined' ? null : window.localStorage
    } catch {
        return null
    }
}

export function saveState(state, storage = getDefaultStorage()) {
    try {
        if (!storage || typeof storage.setItem !== 'function')
            throw new Error('LocalStorage no disponible')
        const compactState = migrateStoredState({ ...state, version: STORAGE_VERSION })
        if (!compactState) throw new Error('El estado no tiene un formato válido')
        const serialized = JSON.stringify(compactState)
        if (typeof serialized !== 'string') throw new Error('El estado no se pudo serializar')
        storage.setItem(STORAGE_KEY, serialized)
        if (typeof storage.getItem !== 'function' || storage.getItem(STORAGE_KEY) !== serialized)
            throw new Error('La escritura no pudo verificarse')
        return { ok: true }
    } catch (error) {
        console.error('No se pudo guardar el estado de la partida:', error)
        return { ok: false, message: 'No se pudo conservar el estado en este dispositivo.' }
    }
}

export function loadState(storage = getDefaultStorage()) {
    try {
        if (!storage || typeof storage.getItem !== 'function') return createEmptyState()
        const raw = storage.getItem(STORAGE_KEY)
        if (!raw) return createEmptyState()
        const parsed = JSON.parse(raw)
        const state = migrateStoredState(parsed) ?? createEmptyState()
        if (parsed.version !== STORAGE_VERSION) saveState(state, storage)
        return state
    } catch {
        return createEmptyState()
    }
}
