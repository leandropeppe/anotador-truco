import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import TeamScore from '../../components/TeamScore.jsx'

describe('puntaje de equipo', () => {
    it('describe los fósforos con el total representado', () => {
        render(
            <TeamScore
                team="nosotros"
                score={6}
                objective={15}
                onScore={vi.fn()}
                finished={false}
            />,
        )
        expect(screen.getByRole('img', { name: 'nosotros: 6 fósforos' })).toBeInTheDocument()
    })

    it.each(Array.from({ length: 16 }, (_, score) => score))(
        'dibuja exactamente un fósforo por punto en partidas de 15 (%i)',
        (score) => {
            const { container } = render(
                <TeamScore
                    team="nosotros"
                    score={score}
                    objective={15}
                    onScore={vi.fn()}
                    finished={false}
                />,
            )
            expect(container.querySelectorAll('.stick-lines line')).toHaveLength(score)
        },
    )

    it.each(Array.from({ length: 31 }, (_, score) => score))(
        'dibuja los puntos de la etapa actual en partidas de 30 (%i)',
        (score) => {
            const { container } = render(
                <TeamScore
                    team="nosotros"
                    score={score}
                    objective={30}
                    onScore={vi.fn()}
                    finished={false}
                />,
            )
            expect(container.querySelectorAll('.stick-lines line')).toHaveLength(
                score > 15 ? score - 15 : score,
            )
        },
    )
})
