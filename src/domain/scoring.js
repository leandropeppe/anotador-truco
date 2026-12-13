export const TEAMS = ['nosotros', 'ellos']
export const OBJECTIVES = [15, 30]

export function isPositiveInteger(value) {
    return Number.isInteger(value) && value > 0
}

export function validateAmount(value) {
    if (!isPositiveInteger(value))
        return { valid: false, message: 'La cantidad debe ser un entero positivo.' }
    return { valid: true }
}

export function projectScore(score, objective) {
    if (objective === 30) {
        return { malas: Math.min(score, 15), buenas: Math.max(score - 15, 0), total: score }
    }
    return { malas: score, buenas: 0, total: score }
}

export function validateScoreOperation(score, operation, amount, objective) {
    const amountResult = validateAmount(amount)
    if (!amountResult.valid) return amountResult
    if (!OBJECTIVES.includes(objective))
        return { valid: false, message: 'El objetivo de la partida no es válido.' }
    const result =
        operation === 'suma' ? score + amount : operation === 'resta' ? score - amount : null
    if (result === null) return { valid: false, message: 'La operación no es válida.' }
    if (result < 0)
        return {
            valid: false,
            message: 'La cantidad no puede dejar el puntaje por debajo de cero.',
        }
    if (result > objective)
        return { valid: false, message: 'La cantidad excede los puntos restantes.' }
    return { valid: true, result }
}

export function winnerFor(scores, objective) {
    return TEAMS.find((team) => scores[team] === objective) ?? null
}
