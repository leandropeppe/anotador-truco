import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import Scoreboard from '../../components/Scoreboard.jsx'

describe('deshacer', () => {
    it('deshabilita deshacer cuando no existe historial', () => {
        render(
            <Scoreboard
                match={{
                    objective: 15,
                    scores: { nosotros: 0, ellos: 0 },
                    status: 'activa',
                    undoStack: [],
                }}
                onScore={vi.fn()}
                onUndo={vi.fn()}
                message=""
            />,
        )
        expect(screen.getByRole('button', { name: 'Deshacer' })).toBeDisabled()
    })
})
