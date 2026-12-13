import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import Scoreboard from '../../components/Scoreboard.jsx'

const match = {
    objective: 30,
    scores: { nosotros: 21, ellos: 10 },
    status: 'activa',
    winner: null,
    undoStack: [],
    moves: [],
}

describe('marcador', () => {
    it('muestra equipos, malas, buenas y controles accesibles', () => {
        render(<Scoreboard match={match} onScore={vi.fn()} onUndo={vi.fn()} message="" />)
        expect(screen.getByText('Nosotros')).toBeInTheDocument()
        expect(screen.getByText('Malas: 15')).toBeInTheDocument()
        expect(screen.getByText('Buenas: 6')).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Sumar 1 a nosotros' })).toBeInTheDocument()
        expect(screen.getByRole('region', { name: 'Bandeja de fósforos' })).toBeInTheDocument()
        expect(screen.getAllByRole('button', { name: /Fósforo disponible/ }).length).toBe(7)
        const tray = screen.getByRole('region', { name: 'Bandeja de fósforos' })
        const controls = screen.getByRole('navigation', { name: 'Controles de partida' })
        expect(tray.compareDocumentPosition(controls) & 4).toBeTruthy()
    })

    it('mantiene visible la bandeja bloqueada al finalizar', () => {
        render(
            <Scoreboard
                match={{ ...match, status: 'finalizada', winner: 'nosotros' }}
                onScore={vi.fn()}
                onUndo={vi.fn()}
                message=""
            />,
        )
        expect(screen.getByText('Arrastre bloqueado: la partida finalizó')).toBeInTheDocument()
    })
})
