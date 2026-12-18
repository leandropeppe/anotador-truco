import { useState } from 'react'
import { getAnalyticsConsent, setAnalyticsConsent } from '../analytics.js'

export default function AnalyticsConsent() {
    const [consent, setConsent] = useState(() => getAnalyticsConsent())

    if (typeof window !== 'undefined' && window.location.hostname !== 'leandropeppe.github.io') {
        return null
    }

    const chooseConsent = (value) => {
        setAnalyticsConsent(value)
        setConsent(value)
    }

    if (consent === null) {
        return (
            <aside className="analytics-consent" aria-label="Preferencias de Analytics">
                <p>
                    ¿Nos ayudás a mejorar Mato y Voy? Google Analytics usa datos anónimos de uso,
                    sin registrar partidas ni marcadores.
                </p>
                <div>
                    <button
                        type="button"
                        className="primary-button"
                        onClick={() => chooseConsent('granted')}
                    >
                        Aceptar
                    </button>
                    <button type="button" onClick={() => chooseConsent('denied')}>
                        No, gracias
                    </button>
                </div>
            </aside>
        )
    }

    return (
        <button
            type="button"
            className="analytics-preferences"
            onClick={() => chooseConsent(consent === 'granted' ? 'denied' : 'granted')}
        >
            {consent === 'granted' ? 'Desactivar Analytics' : 'Activar Analytics'}
        </button>
    )
}
