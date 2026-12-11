import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import Scoreboard from '../../components/Scoreboard.jsx'

const match = { objective: 30, scores: { nosotros: 21, ellos: 10 }, status: 'activa', winner: null, undoStack: [], moves: [] }

describe('marcador', () => {
  it('muestra equipos, malas, buenas y controles accesibles', () => {
    render(<Scoreboard match={match} onScore={vi.fn()} onUndo={vi.fn()} message="" />)
    expect(screen.getByText('Nosotros')).toBeInTheDocument()
    expect(screen.getByText('Malas: 15')).toBeInTheDocument()
    expect(screen.getByText('Buenas: 6')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sumar 1 a nosotros' })).toBeInTheDocument()
  })
})
