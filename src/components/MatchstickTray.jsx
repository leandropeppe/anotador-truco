import { useRef, useState } from 'react'

const TRAY_STICK_COUNT = 7
const STICK_ANGLES = [-24, -16, -8, 0, 8, 16, 24]

function teamAtPoint(clientX, clientY) {
    for (const team of ['nosotros', 'ellos']) {
        const zone = document.querySelector(`[data-drop-team="${team}"]`)
        if (!zone) continue
        const rect = zone.getBoundingClientRect()
        if (
            clientX >= rect.left &&
            clientX <= rect.right &&
            clientY >= rect.top &&
            clientY <= rect.bottom
        )
            return team
    }
    return null
}

export default function MatchstickTray({ match, onScore, onDragTeamChange = () => {} }) {
    const [dragging, setDragging] = useState(null)
    const dragRef = useRef(null)
    const finished = match.status === 'finalizada'

    const clearDrag = (element, pointerId) => {
        try {
            if (element?.hasPointerCapture?.(pointerId)) element.releasePointerCapture(pointerId)
        } catch {
            // Algunos entornos de prueba no mantienen un puntero nativo capturado.
        }
        dragRef.current = null
        setDragging(null)
        onDragTeamChange(null)
    }

    const handlePointerDown = (event, index) => {
        if (finished || dragRef.current) return
        event.preventDefault()
        try {
            event.currentTarget.setPointerCapture?.(event.pointerId)
        } catch {
            // La captura real está disponible en navegadores táctiles y de escritorio.
        }
        dragRef.current = {
            element: event.currentTarget,
            index,
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
        }
        setDragging({ index, pointerId: event.pointerId, x: 0, y: 0, team: null })
        onDragTeamChange(null)
    }

    const handlePointerMove = (event) => {
        const activeDrag = dragRef.current
        if (!activeDrag || activeDrag.pointerId !== event.pointerId) return
        event.preventDefault()
        const team = teamAtPoint(event.clientX, event.clientY)
        const nextDragging = {
            index: activeDrag.index,
            pointerId: activeDrag.pointerId,
            x: event.clientX - activeDrag.startX,
            y: event.clientY - activeDrag.startY,
            team,
        }
        const previousTeam = activeDrag.team
        activeDrag.team = team
        setDragging((current) => (current ? nextDragging : current))
        if (team !== previousTeam) onDragTeamChange(team)
    }

    const handlePointerUp = (event) => {
        const activeDrag = dragRef.current
        if (!activeDrag || activeDrag.pointerId !== event.pointerId) return
        try {
            const team = teamAtPoint(event.clientX, event.clientY)
            if (team && !finished) onScore(team, 'suma', 1)
        } finally {
            clearDrag(activeDrag.element, activeDrag.pointerId)
        }
    }

    const handlePointerCancel = (event) => {
        const activeDrag = dragRef.current
        if (!activeDrag || activeDrag.pointerId !== event.pointerId) return
        clearDrag(activeDrag.element, activeDrag.pointerId)
    }

    const handleLostPointerCapture = (event) => {
        const activeDrag = dragRef.current
        if (!activeDrag || activeDrag.pointerId !== event.pointerId) return
        clearDrag(activeDrag.element, activeDrag.pointerId)
    }

    return (
        <section
            className={`matchstick-tray${dragging ? ' is-dragging' : ''}`}
            aria-label="Bandeja de fósforos"
        >
            <p className="tray-label">Arrastrá un fósforo a un equipo para sumar 1</p>
            {finished ? (
                <p className="tray-locked" role="status">
                    Arrastre bloqueado: la partida finalizó
                </p>
            ) : (
                <div className="tray-sticks">
                    {Array.from({ length: TRAY_STICK_COUNT }, (_, index) => (
                        <button
                            key={index}
                            type="button"
                            className={`tray-stick${dragging?.index === index ? ' is-dragging' : ''}`}
                            style={{
                                '--stick-angle': `${STICK_ANGLES[index]}deg`,
                                '--drag-x': dragging?.index === index ? `${dragging.x}px` : '0px',
                                '--drag-y': dragging?.index === index ? `${dragging.y}px` : '0px',
                            }}
                            aria-label="Fósforo disponible, sumar un punto"
                            onPointerDown={(event) => handlePointerDown(event, index)}
                            onPointerMove={handlePointerMove}
                            onPointerUp={handlePointerUp}
                            onPointerCancel={handlePointerCancel}
                            onLostPointerCapture={handleLostPointerCapture}
                        >
                            <svg
                                className="tray-stick-graphic"
                                viewBox="0 0 32 96"
                                aria-hidden="true"
                            >
                                <rect
                                    className="tray-stick-body"
                                    x="11"
                                    y="14"
                                    width="10"
                                    height="70"
                                    rx="2"
                                />
                                <circle className="tray-stick-head" cx="16" cy="9" r="8" />
                            </svg>
                        </button>
                    ))}
                </div>
            )}
        </section>
    )
}
