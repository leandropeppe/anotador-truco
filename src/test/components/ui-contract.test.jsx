import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../../App.jsx'

describe('contrato de interfaz', () => {
  it('permite iniciar la configuración con controles etiquetados', () => {
    localStorage.clear()
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Anotador de truco' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Comenzar partida' })).toBeInTheDocument()
  })
})
