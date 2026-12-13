export default function GameSetup({ onStart }) {
    return (
        <section className="setup-card" aria-labelledby="setup-title">
            <h1 id="setup-title">Anotador de truco</h1>
            <p>Elegí el objetivo para comenzar la partida.</p>
            <form
                onSubmit={(event) => {
                    event.preventDefault()
                    onStart(Number(new FormData(event.currentTarget).get('objective')))
                }}
            >
                <fieldset>
                    <legend>Objetivo</legend>
                    {[15, 30].map((objective) => (
                        <label key={objective} className="choice">
                            <input
                                type="radio"
                                name="objective"
                                value={objective}
                                defaultChecked={objective === 15}
                            />
                            {objective} puntos
                        </label>
                    ))}
                </fieldset>
                <button type="submit" className="primary-button">
                    Comenzar partida
                </button>
            </form>
        </section>
    )
}
