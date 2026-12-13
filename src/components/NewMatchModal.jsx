import { useEffect, useRef } from 'react'

const OBJECTIVES = [15, 30]

export default function NewMatchModal({
    selectedObjective,
    onSelect,
    onConfirm,
    onClose,
    hasPoints,
}) {
    const closeButtonRef = useRef(null)
    const modalRef = useRef(null)
    const previousFocusRef = useRef(null)
    const onCloseRef = useRef(onClose)
    onCloseRef.current = onClose

    useEffect(() => {
        previousFocusRef.current = document.activeElement
        closeButtonRef.current?.focus()
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') onCloseRef.current()
            if (event.key !== 'Tab') return
            const focusable = modalRef.current?.querySelectorAll(
                'button, input, [tabindex]:not([tabindex="-1"])',
            )
            if (!focusable?.length) return
            const first = focusable[0]
            const last = focusable[focusable.length - 1]
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault()
                last.focus()
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault()
                first.focus()
            }
        }
        document.addEventListener('keydown', handleKeyDown)
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        return () => {
            document.removeEventListener('keydown', handleKeyDown)
            document.body.style.overflow = previousOverflow
            previousFocusRef.current?.focus?.()
        }
    }, [])

    return (
        <div className="modal-backdrop" role="presentation">
            <section
                ref={modalRef}
                className="new-match-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="new-match-title"
                aria-describedby="new-match-description"
            >
                <button
                    ref={closeButtonRef}
                    className="modal-close"
                    type="button"
                    aria-label="Cerrar nueva partida"
                    onClick={onClose}
                >
                    ×
                </button>
                <p className="modal-eyebrow">Nueva partida</p>
                <h2 id="new-match-title">Elegí la modalidad</h2>
                <p id="new-match-description" className="modal-description">
                    Seleccioná el objetivo para comenzar.
                </p>
                {hasPoints && (
                    <p className="modal-warning" role="alert">
                        La partida actual tiene puntos y se abandonará.
                    </p>
                )}
                <div
                    className="objective-options"
                    role="radiogroup"
                    aria-label="Objetivo de la partida"
                >
                    {OBJECTIVES.map((objective) => (
                        <label
                            key={objective}
                            className={`objective-card${selectedObjective === objective ? ' is-selected' : ''}`}
                        >
                            <input
                                className="objective-input"
                                type="radio"
                                name="modal-objective"
                                value={objective}
                                checked={selectedObjective === objective}
                                onChange={() => onSelect(objective)}
                            />
                            <span className="objective-number">{objective}</span>{' '}
                            <span className="objective-label">puntos</span>
                            <span className="objective-check" aria-hidden="true">
                                {selectedObjective === objective ? '✓' : ''}
                            </span>
                        </label>
                    ))}
                </div>
                <div className="modal-actions">
                    <button type="button" className="primary-button" onClick={onConfirm}>
                        Comenzar partida
                    </button>
                    <button type="button" className="modal-cancel" onClick={onClose}>
                        Cancelar
                    </button>
                </div>
            </section>
        </div>
    )
}
