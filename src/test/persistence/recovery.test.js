import { describe, expect, it } from 'vitest'
import { loadState, saveState } from '../../persistence/storage.js'

describe('recuperación', () => {
    it('recupera el marcador que determina la bandeja de fósforos disponible', () => {
        const storage = {
            data: {},
            getItem(key) {
                return this.data[key] ?? null
            },
            setItem(key, value) {
                this.data[key] = value
            },
        }
        const state = {
            match: {
                id: 'match-2',
                objective: 15,
                scores: { nosotros: 2, ellos: 1 },
                status: 'activa',
                winner: null,
                startedAt: '2026-01-01T00:00:00.000Z',
                updatedAt: '2026-01-01T00:00:02.000Z',
                undoTurns: [],
                pendingTurn: null,
            },
            previousResults: [],
        }
        expect(saveState(state, storage).ok).toBe(true)
        expect(loadState(storage).match.scores).toEqual({ nosotros: 2, ellos: 1 })
    })

    it('conserva el turno pendiente sin snapshots ni historial anidado', () => {
        const storage = {
            data: {},
            getItem(key) {
                return this.data[key] ?? null
            },
            setItem(key, value) {
                this.data[key] = value
            },
        }
        const state = {
            match: {
                id: 'match-1',
                objective: 30,
                scores: { nosotros: 21, ellos: 10 },
                status: 'activa',
                winner: null,
                startedAt: '2026-01-01T00:00:00.000Z',
                updatedAt: '2026-01-01T00:00:02.000Z',
                undoTurns: [
                    {
                        before: { nosotros: 20, ellos: 10 },
                        after: { nosotros: 21, ellos: 10 },
                        startedAt: '2026-01-01T00:00:01.000Z',
                        closedAt: '2026-01-01T00:00:02.000Z',
                    },
                ],
                pendingTurn: {
                    before: { nosotros: 21, ellos: 10 },
                    after: { nosotros: 21, ellos: 10 },
                    startedAt: '2026-01-01T00:00:02.000Z',
                    lastModifiedAt: '2026-01-01T00:00:02.000Z',
                },
                moves: [{ huge: 'redundant' }],
                undoStack: [{ huge: 'redundant' }],
            },
            previousResults: [],
        }
        expect(saveState(state, storage).ok).toBe(true)
        const raw = storage.data['anotador-truco-state']
        expect(raw).not.toContain('redundant')
        expect(loadState(storage).match.pendingTurn).toMatchObject({
            before: { nosotros: 21, ellos: 10 },
        })
    })

    it('migra el formato anterior y elimina snapshots completos', () => {
        const storage = {
            data: {},
            getItem(key) {
                return this.data[key] ?? null
            },
            setItem(key, value) {
                this.data[key] = value
            },
        }
        storage.data['anotador-truco-state'] = JSON.stringify({
            version: 1,
            match: {
                id: 'legacy',
                objective: 15,
                scores: { nosotros: 2, ellos: 0 },
                status: 'activa',
                winner: null,
                updatedAt: '2026-01-01T00:00:02.000Z',
                moves: [{ registeredAt: '2026-01-01T00:00:01.000Z' }],
                undoStack: [
                    { scores: { nosotros: 0, ellos: 0 }, updatedAt: '2026-01-01T00:00:00.000Z' },
                ],
            },
            previousResults: [],
        })
        const state = loadState(storage)
        expect(state.version).toBe(2)
        expect(state.match.undoTurns[0]).toMatchObject({
            before: { nosotros: 0, ellos: 0 },
            after: { nosotros: 2, ellos: 0 },
        })
        expect(JSON.parse(storage.data['anotador-truco-state']).match.undoStack).toBeUndefined()
    })
})
