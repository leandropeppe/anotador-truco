import { useState } from 'react'

export default function ScoreActions({ team, onScore, disabledAdd }) {
    const [custom, setCustom] = useState('')
    const [error, setError] = useState('')
    const submit = (operation, value = custom) => {
        const amount = Number(value)
        if (!Number.isInteger(amount) || amount <= 0) return setError('Ingresá un entero positivo.')
        setError('')
        onScore(team, operation, amount)
        if (value === custom) setCustom('')
    }
    return (
        <div className="actions" aria-label={`Acciones para ${team}`}>
            <div className="quick-actions" aria-label={`Sumar puntos a ${team}`}>
                {[1, 2, 3].map((amount) => (
                    <button
                        key={`add-${amount}`}
                        type="button"
                        disabled={disabledAdd}
                        onClick={() => submit('suma', amount)}
                        aria-label={`Sumar ${amount} a ${team}`}
                    >
                        +{amount}
                    </button>
                ))}
            </div>
            <div className="custom-action">
                <label htmlFor={`${team}-custom`}>Otra cantidad</label>
                <input
                    id={`${team}-custom`}
                    inputMode="numeric"
                    value={custom}
                    onChange={(event) => setCustom(event.target.value)}
                    placeholder="—"
                />
                <button
                    type="button"
                    className="custom-add"
                    disabled={disabledAdd}
                    onClick={() => submit('suma')}
                    aria-label={`Sumar cantidad personalizada a ${team}`}
                >
                    Sumar
                </button>
            </div>
            <div className="subtract-action">
                {[1, 2, 3].map((amount) => (
                    <button
                        key={`sub-${amount}`}
                        type="button"
                        className="subtract-button"
                        onClick={() => submit('resta', amount)}
                        aria-label={`Restar ${amount} a ${team}`}
                    >
                        −{amount}
                    </button>
                ))}
                <button
                    type="button"
                    className="subtract-button subtle"
                    onClick={() => submit('resta')}
                    aria-label={`Restar cantidad personalizada a ${team}`}
                >
                    Restar otra
                </button>
            </div>
            {error && (
                <p className="message" role="alert">
                    {error}
                </p>
            )}
        </div>
    )
}
