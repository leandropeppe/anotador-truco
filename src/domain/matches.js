import { createMatch } from './match.js'

export function summarizeMatch(match) {
    if (!match?.winner) return null
    return {
        objective: match.objective,
        finalScores: { ...match.scores },
        winner: match.winner,
        finishedAt: match.updatedAt,
    }
}

export function startNewMatch(state, objective) {
    const previous = summarizeMatch(state.match)
    return {
        match: createMatch(objective),
        previousResults: previous ? [previous, ...state.previousResults] : state.previousResults,
    }
}
