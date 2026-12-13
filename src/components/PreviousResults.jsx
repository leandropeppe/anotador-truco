export default function PreviousResults({ results }) {
    if (!results.length) return null
    return (
        <section aria-labelledby="previous-title" className="previous-results">
            <h2 id="previous-title">Resultados anteriores</h2>
            <ul>
                {results.map((result, index) => (
                    <li key={`${result.finishedAt}-${index}`}>
                        A {result.objective}: ganó{' '}
                        {result.winner === 'nosotros' ? 'Nosotros' : 'Ellos'} (
                        {result.finalScores.nosotros}-{result.finalScores.ellos}) ·{' '}
                        {new Date(result.finishedAt).toLocaleDateString('es-AR')}
                    </li>
                ))}
            </ul>
        </section>
    )
}
