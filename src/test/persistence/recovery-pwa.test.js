import { describe, expect, it } from 'vitest'
import { migrateStoredState } from '../../persistence/migrations.js'

describe('compatibilidad durante actualización PWA', () => {
    it('conserva como máximo los últimos cinco turnos y el historial', () => {
        const turns = Array.from({ length: 7 }, (_, i) => ({
            before: { nosotros: i, ellos: 0 },
            after: { nosotros: i + 1, ellos: 0 },
        }))
        const state = migrateStoredState({
            version: 2,
            match: { scores: { nosotros: 7, ellos: 0 }, undoTurns: turns },
            previousResults: [{ finalScores: { nosotros: 30, ellos: 20 }, winner: 'nosotros' }],
        })
        expect(state.match.undoTurns).toHaveLength(5)
        expect(state.previousResults[0].winner).toBe('nosotros')
    })
})
