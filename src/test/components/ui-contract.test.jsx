import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../../App.jsx'

describe('contrato de interfaz', () => {
    it('permite iniciar la configuración con controles etiquetados', () => {
        localStorage.clear()
        render(<App />)
        expect(screen.getByRole('heading', { name: 'Anotador de truco' })).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Comenzar partida' })).toBeInTheDocument()
    })

    it('permite cambiar la modalidad y cancelar sin alterar la partida', () => {
        localStorage.clear()
        render(<App />)
        fireEvent.click(screen.getByLabelText('30 puntos'))
        fireEvent.click(screen.getByRole('button', { name: 'Comenzar partida' }))
        fireEvent.click(screen.getByRole('button', { name: 'Sumar 1 a nosotros' }))
        fireEvent.click(screen.getByRole('button', { name: /Nueva partida/ }))
        expect(screen.getByRole('radio', { name: '30 puntos' })).toBeChecked()
        fireEvent.click(screen.getByLabelText('15 puntos'))
        fireEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
        expect(screen.getByText(/a 30/)).toBeInTheDocument()
        expect(screen.getByLabelText('nosotros: 1 puntos')).toBeInTheDocument()
    })
})
