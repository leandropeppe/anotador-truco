import { useCallback, useEffect, useState } from 'react'
import {
    applyMove,
    closePendingTurn,
    createMatch,
    TURN_WINDOW_MS,
    undoMatch,
} from '../domain/match.js'
import { startNewMatch } from '../domain/matches.js'
import { loadState, saveState } from '../persistence/storage.js'

export function useMatch() {
    const [state, setState] = useState(() => loadState())
    const [message, setMessage] = useState('')
    const pendingTurn = state.match?.pendingTurn

    useEffect(() => {
        if (!pendingTurn) return undefined
        const elapsed = Date.now() - Date.parse(pendingTurn.lastModifiedAt)
        const remaining = Math.max(0, TURN_WINDOW_MS - elapsed)
        const timer = setTimeout(() => {
            setState((current) => {
                if (current.match?.pendingTurn?.lastModifiedAt !== pendingTurn.lastModifiedAt)
                    return current
                const next = {
                    ...current,
                    match: closePendingTurn(current.match, new Date().toISOString()),
                }
                const result = saveState(next)
                if (!result.ok) setMessage(result.message)
                return result.ok ? next : current
            })
        }, remaining)
        return () => clearTimeout(timer)
    }, [pendingTurn])

    const persist = useCallback((next) => {
        const result = saveState(next)
        if (!result.ok) {
            setMessage(result.message)
            return false
        }
        setState(next)
        setMessage('')
        return true
    }, [])

    const start = useCallback(
        (objective) => persist({ ...state, match: createMatch(objective) }),
        [persist, state],
    )
    const score = useCallback(
        (team, operation, amount) => {
            const result = applyMove(state.match, team, operation, amount)
            if (!result.ok) return setMessage(result.message)
            persist({ ...state, match: result.match })
        },
        [persist, state],
    )
    const undo = useCallback(() => {
        const result = undoMatch(state.match)
        if (!result.ok) return setMessage(result.message)
        persist({ ...state, match: result.match })
    }, [persist, state])
    const newMatch = useCallback(
        (objective) => persist(startNewMatch(state, objective)),
        [persist, state],
    )

    return { ...state, message, start, score, undo, newMatch }
}
