# Modelo de datos: Arrastre interactivo de fósforos

## Sin cambios persistidos

La feature no agrega campos al estado guardado. El marcador existente (`match.scores`) continúa siendo la fuente de verdad y determina cuántos fósforos se muestran como disponibles o representados. Un depósito confirmado usa el mismo movimiento que una suma por botón.

## Estado efímero de interacción

| Estado | Campos | Entrada | Salida |
|---|---|---|---|
| Inactivo | `dragging: false`, sin fósforo seleccionado | Inicial o fin de gesto | Pointer Down válido |
| Arrastrando | Identificador, posición del puntero, puntero capturado | Pointer Down | Pointer Move, Up o Cancel |
| Sobre equipo | Arrastrando + `overTeam: nosotros/ellos` | Pointer Move dentro de zona | Salir de zona o terminar |
| Confirmado | Sin estado efímero; dominio actualiza `scores` | Pointer Up válido | Render derivado del marcador |
| Cancelado | Sin estado efímero; marcador igual | Pointer Up inválido o Cancel | Render de bandeja |

## Reglas

- Cada fósforo confirmado representa exactamente un punto.
- Sólo se confirma durante una partida activa y si `onScore(team, 'suma', 1)` acepta.
- Un arrastre inválido no modifica `scores`, `pendingTurn`, `undoTurns` ni LocalStorage.
- La agrupación de cinco segundos y el máximo de cinco turnos siguen perteneciendo a `src/domain/match.js`.
- La cantidad visible se calcula a partir del objetivo y puntaje, sin guardar posiciones individuales.

## Relaciones

- Un `Match` tiene dos zonas lógicas: `nosotros` y `ellos`.
- `MatchstickTray` presenta oportunidades para ese `Match`.
- Un depósito válido crea o actualiza el `pendingTurn` mediante `applyMove`.
