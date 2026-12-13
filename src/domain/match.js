import { OBJECTIVES, TEAMS, validateScoreOperation, winnerFor } from './scoring.js'
import { createUniqueId } from './id.js'

export const TURN_WINDOW_MS = 5000
export const MAX_TURNS = 5
const nowIso = () => new Date().toISOString()
const scoreCopy = (scores) => ({ nosotros: scores.nosotros, ellos: scores.ellos })
const timeValue = (value) => Date.parse(value) || 0

function statusFor(scores, objective) {
    const winner = winnerFor(scores, objective)
    return { status: winner ? 'finalizada' : 'activa', winner }
}

function addClosedTurn(turns, turn) {
    return [...turns, turn].slice(-MAX_TURNS)
}

export function closePendingTurn(match, closedAt = match.pendingTurn?.lastModifiedAt) {
    if (!match.pendingTurn) return match
    const { before, after, startedAt, lastModifiedAt } = match.pendingTurn
    return {
        ...match,
        pendingTurn: null,
        undoTurns: addClosedTurn(match.undoTurns ?? [], {
            before,
            after,
            startedAt,
            closedAt: closedAt ?? lastModifiedAt,
        }),
    }
}

export function createMatch(objective, clock = nowIso) {
    if (!OBJECTIVES.includes(objective)) throw new Error('El objetivo debe ser 15 o 30.')
    const timestamp = clock()
    return {
        id: createUniqueId(),
        objective,
        scores: { nosotros: 0, ellos: 0 },
        status: 'activa',
        winner: null,
        startedAt: timestamp,
        updatedAt: timestamp,
        undoTurns: [],
        pendingTurn: null,
    }
}

export function applyMove(match, team, operation, amount, clock = nowIso) {
    if (!TEAMS.includes(team)) return { ok: false, message: 'El equipo no es válido.' }
    if (match.status === 'finalizada' && operation === 'suma')
        return {
            ok: false,
            message: 'La partida finalizó; puedes deshacer o restar para corregirla.',
        }
    const validation = validateScoreOperation(
        match.scores[team],
        operation,
        amount,
        match.objective,
    )
    if (!validation.valid) return { ok: false, message: validation.message }
    const timestamp = clock()
    const currentTurn = match.pendingTurn
    const turnIsOpen =
        currentTurn &&
        timeValue(timestamp) - timeValue(currentTurn.lastModifiedAt) <= TURN_WINDOW_MS
    const base = turnIsOpen ? match : closePendingTurn(match, timestamp)
    const scores = { ...base.scores, [team]: validation.result }
    const turn = turnIsOpen
        ? { ...currentTurn, after: scoreCopy(scores), lastModifiedAt: timestamp }
        : {
              before: scoreCopy(base.scores),
              after: scoreCopy(scores),
              startedAt: timestamp,
              lastModifiedAt: timestamp,
          }
    const { status, winner } = statusFor(scores, match.objective)
    const undoTurns = turnIsOpen ? base.undoTurns : base.undoTurns.slice(-(MAX_TURNS - 1))
    return {
        ok: true,
        match: {
            ...base,
            scores,
            status,
            winner,
            updatedAt: timestamp,
            undoTurns,
            pendingTurn: turn,
        },
    }
}

export function undoMatch(match, clock = nowIso) {
    const timestamp = clock()
    const turn = match.pendingTurn ?? match.undoTurns?.at(-1)
    if (!turn) return { ok: false, message: 'No hay turnos para revertir.' }
    const scores = scoreCopy(turn.before)
    const { status, winner } = statusFor(scores, match.objective)
    return {
        ok: true,
        match: {
            ...match,
            scores,
            status,
            winner,
            updatedAt: timestamp,
            pendingTurn: null,
            undoTurns: match.pendingTurn ? match.undoTurns : match.undoTurns.slice(0, -1),
        },
    }
}

export function canUndo(match) {
    return Boolean(match?.pendingTurn || match?.undoTurns?.length)
}
