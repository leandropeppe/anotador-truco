import { useState } from 'react'
import ObjectiveSelector from './ObjectiveSelector.jsx'

export default function GameSetup({ onStart }) {
    const [selectedObjective, setSelectedObjective] = useState(15)

    return (
        <section className="welcome-screen" aria-labelledby="setup-title">
            <img
                className="app-icon"
                src={`${import.meta.env.BASE_URL}icon-192.png`}
                alt="Icono de Mato y Voy"
            />
            <p className="welcome-eyebrow">Anotador de truco</p>
            <h1 id="setup-title">Mato y Voy</h1>
            <p className="welcome-tagline">Vos jugá, nosotros llevamos la cuenta</p>
            <form
                onSubmit={(event) => {
                    event.preventDefault()
                    onStart(selectedObjective)
                }}
            >
                <p className="setup-prompt">Elegí la modalidad para comenzar</p>
                <ObjectiveSelector
                    selectedObjective={selectedObjective}
                    onSelect={setSelectedObjective}
                    name="setup-objective"
                />
                <button type="submit" className="primary-button">
                    Comenzar partida
                </button>
            </form>
        </section>
    )
}
