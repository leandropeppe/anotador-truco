import { describe, expect, it } from 'vitest'
import { createMatch, applyMove } from '../../domain/match.js'
import { startNewMatch, summarizeMatch } from '../../domain/matches.js'

describe('resultados anteriores', () => {
    it('resume una partida finalizada y conserva el resultado al iniciar otra', () => {
        let match = createMatch(15)
        match = applyMove(match, 'nosotros', 'suma', 15).match
        const state = { match, previousResults: [] }
        const next = startNewMatch(state, 30)
        expect(next.match.scores).toEqual({ nosotros: 0, ellos: 0 })
        expect(next.previousResults[0]).toMatchObject({ winner: 'nosotros', objective: 15 })
        expect(summarizeMatch(next.match)).toBeNull()
    })
})
