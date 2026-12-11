# Contrato de interfaz: Anotador principal de truco argentino

Este contrato describe la interfaz observable que debe validar la implementación. No define una tecnología visual concreta.

## Vista de configuración

- Presenta la elección exclusiva del objetivo `15` o `30`.
- Presenta una acción claramente etiquetada para iniciar la partida.
- No requiere nombres de equipos: siempre muestra `Nosotros` y `Ellos`.

## Vista de marcador

- Muestra el objetivo actual, el puntaje numérico de cada equipo y el estado de la partida.
- Cada equipo presenta acciones etiquetadas para `+1`, `+2`, `+3`, cantidad personalizada y resta.
- La cantidad personalizada se valida antes de modificar el marcador.
- Presenta `Deshacer` en un lugar visible; queda deshabilitado o informa cuando no existen movimientos reversibles.
- En partidas a 30, presenta explícitamente `Malas`, `Buenas` y `Total` para cada equipo.
- Los fósforos tienen texto o descripción accesible equivalente al número representado y no tienen interacción de arrastre.

## Vista de resultado

- Al alcanzar el objetivo, muestra un mensaje explícito de ganador y conserva el marcador final visible.
- No reinicia automáticamente ni oculta el estado final.
- Permite corregir mediante deshacer o resta según las reglas del dominio.
- La acción `Nueva partida` abre una confirmación explícita con opciones de confirmar y cancelar.

## Consulta de resultados previos

- Muestra un resumen de partidas finalizadas conservadas localmente.
- Cada resumen incluye objetivo, ganador, puntaje final y fecha legible.
- No muestra el detalle completo de movimientos ni estadísticas.

## Accesibilidad e interacción

- Todos los controles tienen nombre accesible y estado perceptible sin depender solo del color.
- El foco de teclado es visible y el orden de navegación sigue el flujo visual.
- Los objetivos táctiles son cómodos para una pantalla de iPhone.
- La interfaz funciona en orientación vertical sin desplazamiento horizontal en anchos móviles.
- Los mensajes de validación y confirmación se anuncian de forma comprensible y no borran el marcador.
