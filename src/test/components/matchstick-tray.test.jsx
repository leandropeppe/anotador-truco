import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi, afterEach } from 'vitest'
import MatchstickTray from '../../components/MatchstickTray.jsx'

const match = { objective: 15, scores: { nosotros: 0, ellos: 0 }, status: 'activa' }

function renderTray(overrides = {}) {
  const onScore = vi.fn()
  const onDragTeamChange = vi.fn()
  render(<><section data-drop-team="nosotros" /><section data-drop-team="ellos" /><MatchstickTray match={match} onScore={onScore} onDragTeamChange={onDragTeamChange} {...overrides} /></>)
  setZoneRects()
  return { onScore, onDragTeamChange }
}

function setZoneRects() {
  const zones = document.querySelectorAll('[data-drop-team]')
  zones[0].getBoundingClientRect = () => ({ left: 0, top: 0, right: 100, bottom: 100 })
  zones[1].getBoundingClientRect = () => ({ left: 100, top: 0, right: 200, bottom: 100 })
}

describe('bandeja de fósforos', () => {
  afterEach(() => vi.restoreAllMocks())

  it('resalta el equipo bajo el puntero y suma un punto al soltar', () => {
    const { onScore, onDragTeamChange } = renderTray()
    const sticks = screen.getAllByRole('button', { name: /Fósforo disponible/ })
    expect(sticks).toHaveLength(7)
    const stick = sticks[0]
    fireEvent.pointerDown(stick, { pointerId: 1, clientX: 10, clientY: 140 })
    fireEvent.pointerMove(stick, { pointerId: 1, clientX: 50, clientY: 50 })
    fireEvent.pointerUp(stick, { pointerId: 1, clientX: 50, clientY: 50 })
    expect(onDragTeamChange).toHaveBeenCalledWith('nosotros')
    expect(onScore).toHaveBeenCalledWith('nosotros', 'suma', 1)
  })

  it('puede depositar el fósforo en Ellos', () => {
    const { onScore } = renderTray()
    const stick = screen.getAllByRole('button', { name: /Fósforo disponible/ })[0]
    fireEvent.pointerDown(stick, { pointerId: 2, clientX: 10, clientY: 140 })
    fireEvent.pointerUp(stick, { pointerId: 2, clientX: 150, clientY: 50 })
    expect(onScore).toHaveBeenCalledWith('ellos', 'suma', 1)
  })

  it('cancela el depósito fuera de una zona válida', () => {
    const { onScore, onDragTeamChange } = renderTray()
    const stick = screen.getAllByRole('button', { name: /Fósforo disponible/ })[0]
    fireEvent.pointerDown(stick, { pointerId: 3, clientX: 10, clientY: 140 })
    fireEvent.pointerUp(stick, { pointerId: 3, clientX: 300, clientY: 300 })
    expect(onScore).not.toHaveBeenCalled()
    expect(onDragTeamChange).toHaveBeenLastCalledWith(null)
  })

  it('cancela el depósito ante pointercancel', () => {
    const { onScore, onDragTeamChange } = renderTray()
    const stick = screen.getAllByRole('button', { name: /Fósforo disponible/ })[0]
    fireEvent.pointerDown(stick, { pointerId: 4, clientX: 10, clientY: 140 })
    fireEvent.pointerCancel(stick, { pointerId: 4 })
    expect(onScore).not.toHaveBeenCalled()
    expect(onDragTeamChange).toHaveBeenLastCalledWith(null)
  })

  it('no inicia arrastre cuando la partida finalizó', () => {
    const { onScore, onDragTeamChange } = renderTray({ match: { ...match, status: 'finalizada' } })
    fireEvent.pointerDown(screen.getByRole('region', { name: 'Bandeja de fósforos' }), { pointerId: 5, clientX: 10, clientY: 140 })
    expect(onScore).not.toHaveBeenCalled()
    expect(onDragTeamChange).not.toHaveBeenCalled()
  })
})
