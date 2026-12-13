export default function MatchResult({ match, onNewMatch }) {
    if (match.status !== 'finalizada') return null
    return (
        <section className="result-card" aria-labelledby="result-title">
            <h2 id="result-title">Partida finalizada</h2>
            <p>
                Ganó {match.winner === 'nosotros' ? 'Nosotros' : 'Ellos'} con{' '}
                {match.scores[match.winner]} puntos.
            </p>
            <button type="button" onClick={onNewMatch}>
                Nueva partida
            </button>
        </section>
    )
}
