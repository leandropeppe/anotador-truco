import { describe, expect, it } from 'vitest'
import { projectScore, validateScoreOperation } from '../../domain/scoring.js'

describe('reglas de puntuación', () => {
    it('acepta sumas y restas válidas dentro del objetivo', () => {
        expect(validateScoreOperation(4, 'suma', 3, 15)).toEqual({ valid: true, result: 7 })
        expect(validateScoreOperation(4, 'resta', 2, 15)).toEqual({ valid: true, result: 2 })
    })
    it('rechaza cantidades no positivas, puntajes negativos y excesivos', () => {
        expect(validateScoreOperation(4, 'suma', 0, 15).valid).toBe(false)
        expect(validateScoreOperation(4, 'resta', 5, 15).valid).toBe(false)
        expect(validateScoreOperation(14, 'suma', 2, 15).valid).toBe(false)
    })
    it('proyecta malas y buenas sin duplicar la fuente de verdad', () => {
        expect(projectScore(21, 30)).toEqual({ malas: 15, buenas: 6, total: 21 })
        expect(projectScore(6, 15)).toEqual({ malas: 6, buenas: 0, total: 6 })
    })
})
