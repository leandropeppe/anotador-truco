import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import MatchResult from '../../components/MatchResult.jsx'
import PreviousResults from '../../components/PreviousResults.jsx'

describe('resultado y nueva partida', () => {
    it('muestra ganador y acción de nueva partida', () => {
        render(
            <MatchResult
                match={{
                    status: 'finalizada',
                    winner: 'nosotros',
                    scores: { nosotros: 15, ellos: 3 },
                }}
                onNewMatch={vi.fn()}
            />,
        )
        expect(screen.getByText(/Ganó Nosotros/)).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Nueva partida' })).toBeInTheDocument()
    })
    it('muestra resultados resumidos', () => {
        render(
            <PreviousResults
                results={[
                    {
                        id: '1',
                        objective: 15,
                        winner: 'ellos',
                        finalScores: { nosotros: 2, ellos: 15 },
                        finishedAt: '2026-01-01',
                    },
                ]}
            />,
        )
        expect(screen.getByText(/ganó Ellos/)).toBeInTheDocument()
    })
})
