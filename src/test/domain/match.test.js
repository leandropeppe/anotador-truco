import { describe, expect, it } from 'vitest'
import { applyMove, canUndo, createMatch, undoMatch } from '../../domain/match.js'

const at = (seconds) => () => `2026-01-01T00:00:${String(seconds).padStart(2, '0')}.000Z`

describe('turnos de anotación', () => {
    it('trata un punto de arrastre como una suma normal del turno', () => {
        let match = createMatch(15, at(0))
        match = applyMove(match, 'ellos', 'suma', 1, at(0)).match
        match = applyMove(match, 'nosotros', 'suma', 1, at(4)).match
        expect(match.scores).toEqual({ nosotros: 1, ellos: 1 })
        expect(match.pendingTurn).toMatchObject({
            before: { nosotros: 0, ellos: 0 },
            after: { nosotros: 1, ellos: 1 },
        })
    })

    it('agrupa sumas y restas de ambos equipos dentro de cinco segundos', () => {
        let match = createMatch(30, at(0))
        match = applyMove(match, 'nosotros', 'suma', 1, at(0)).match
        match = applyMove(match, 'ellos', 'suma', 2, at(3)).match
        match = applyMove(match, 'nosotros', 'resta', 1, at(5)).match
        expect(match.scores).toEqual({ nosotros: 0, ellos: 2 })
        expect(match.pendingTurn).toMatchObject({
            before: { nosotros: 0, ellos: 0 },
            after: { nosotros: 0, ellos: 2 },
        })
        expect(match.undoTurns).toHaveLength(0)
    })

    it('separa los turnos después de cinco segundos de inactividad', () => {
        let match = createMatch(15, at(0))
        match = applyMove(match, 'nosotros', 'suma', 6, at(0)).match
        match = applyMove(match, 'nosotros', 'suma', 1, at(6)).match
        expect(match.undoTurns).toHaveLength(1)
        expect(match.undoTurns[0]).toMatchObject({
            before: { nosotros: 0, ellos: 0 },
            after: { nosotros: 6, ellos: 0 },
        })
        expect(match.pendingTurn).toMatchObject({
            before: { nosotros: 6, ellos: 0 },
            after: { nosotros: 7, ellos: 0 },
        })
    })

    it('deshace el turno pendiente y luego hasta cinco turnos cerrados', () => {
        let match = createMatch(15, at(0))
        for (let index = 0; index < 7; index += 1)
            match = applyMove(match, 'nosotros', 'suma', 1, at(index * 6)).match
        expect(match.undoTurns).toHaveLength(4)
        expect(canUndo(match)).toBe(true)
        match = undoMatch(match, at(50)).match
        expect(match.scores.nosotros).toBe(6)
        for (let index = 0; index < 4; index += 1) match = undoMatch(match, at(51 + index)).match
        expect(match.scores.nosotros).toBe(2)
        expect(canUndo(match)).toBe(false)
    })

    it('permite deshacer una victoria sin crear otro turno', () => {
        let match = createMatch(15, at(0))
        match = applyMove(match, 'nosotros', 'suma', 15, at(1)).match
        expect(match.status).toBe('finalizada')
        match = undoMatch(match, at(2)).match
        expect(match.scores).toEqual({ nosotros: 0, ellos: 0 })
        expect(match.status).toBe('activa')
        expect(match.pendingTurn).toBeNull()
        expect(match.undoTurns).toHaveLength(0)
    })
})
