import { describe, expect, it } from 'vitest'
import {
    createEmptyState,
    migrateStoredState,
    STORAGE_VERSION,
} from '../../persistence/migrations.js'

describe('recuperación offline', () => {
    it('mantiene marcador, turnos e historial al migrar estado', () => {
        const state = migrateStoredState({
            version: STORAGE_VERSION,
            match: {
                scores: { nosotros: 12, ellos: 8 },
                undoTurns: [
                    { before: { nosotros: 10, ellos: 8 }, after: { nosotros: 12, ellos: 8 } },
                ],
            },
            previousResults: [{ finalScores: { nosotros: 30, ellos: 28 }, winner: 'nosotros' }],
        })
        expect(state.match.scores).toEqual({ nosotros: 12, ellos: 8 })
        expect(state.match.undoTurns).toHaveLength(1)
        expect(state.previousResults).toHaveLength(1)
    })

    it('no inventa datos si el almacenamiento está vacío', () => {
        expect(createEmptyState()).toEqual({
            version: STORAGE_VERSION,
            match: null,
            previousResults: [],
        })
    })
})
