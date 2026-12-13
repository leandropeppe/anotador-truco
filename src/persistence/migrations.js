import { MAX_TURNS } from '../domain/match.js'

export const STORAGE_VERSION = 2

const teams = (scores) => ({
    nosotros: Number(scores?.nosotros) || 0,
    ellos: Number(scores?.ellos) || 0,
})
const validTurn = (turn) =>
    turn?.before && turn?.after
        ? {
              before: teams(turn.before),
              after: teams(turn.after),
              startedAt: turn.startedAt,
              closedAt: turn.closedAt,
          }
        : null

function migrateLegacyMatch(match) {
    if (!match || typeof match !== 'object') return null
    const moves = Array.isArray(match.moves) ? match.moves : []
    const snapshots = Array.isArray(match.undoStack) ? match.undoStack : []
    const legacyTurns = snapshots
        .map((snapshot, index) => {
            const next = snapshots[index + 1]
            const before = teams(snapshot?.scores)
            const after = teams(next?.scores ?? match.scores)
            const timestamp = moves[index]?.registeredAt ?? snapshot?.updatedAt ?? match.updatedAt
            return { before, after, startedAt: timestamp, closedAt: timestamp }
        })
        .filter((turn) => turn.before && turn.after)
    return compactMatch({ ...match, undoTurns: legacyTurns.slice(-MAX_TURNS), pendingTurn: null })
}

function compactMatch(match) {
    if (!match || typeof match !== 'object') return null
    const scores = teams(match.scores)
    const winner = match.winner === 'nosotros' || match.winner === 'ellos' ? match.winner : null
    const pendingTurn = validTurn(match.pendingTurn)
    return {
        id: match.id,
        objective: match.objective,
        scores,
        status: match.status === 'finalizada' ? 'finalizada' : 'activa',
        winner,
        startedAt: match.startedAt,
        updatedAt: match.updatedAt,
        undoTurns: (match.undoTurns ?? []).map(validTurn).filter(Boolean).slice(-MAX_TURNS),
        pendingTurn: pendingTurn
            ? { ...pendingTurn, lastModifiedAt: match.pendingTurn.lastModifiedAt }
            : null,
    }
}

export function migrateStoredState(value) {
    if (!value || typeof value !== 'object') return null
    if (value.version === STORAGE_VERSION)
        return {
            version: STORAGE_VERSION,
            match: compactMatch(value.match),
            previousResults: Array.isArray(value.previousResults)
                ? value.previousResults.map((result) => ({
                      objective: result.objective,
                      finalScores: teams(result.finalScores),
                      winner: result.winner,
                      finishedAt: result.finishedAt,
                  }))
                : [],
        }
    if (value.version === 1) {
        return migrateStoredState({
            version: STORAGE_VERSION,
            match: migrateLegacyMatch(value.match),
            previousResults: value.previousResults,
        })
    }
    return null
}

export function createEmptyState() {
    return { version: STORAGE_VERSION, match: null, previousResults: [] }
}
