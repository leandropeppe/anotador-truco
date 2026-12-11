# Modelo de datos: Anotador principal de truco argentino

## Partida

Representa una partida activa o finalizada.

| Campo | Tipo conceptual | Reglas |
|-------|-----------------|--------|
| `id` | Identificador | Único por partida y estable al persistirla. |
| `objetivo` | Entero | Solo 15 o 30. |
| `puntajes` | Mapa de equipo a entero | Equipos fijos `nosotros` y `ellos`; cada valor entre 0 y `objetivo`. |
| `estado` | `activa` o `finalizada` | Finalizada cuando un equipo alcanza exactamente el objetivo. |
| `ganador` | Equipo o vacío | Debe coincidir con el equipo que alcanzó el objetivo; vacío mientras está activa. |
| `iniciadaEn` | Fecha/hora | Se conserva para identificar la partida. |
| `actualizadaEn` | Fecha/hora | Se actualiza después de un cambio válido. |
| `movimientos` | Lista de Movimiento | Orden cronológico de movimientos válidos de la partida activa. |
| `deshacer` | Pila de snapshots | Estado completo inmediatamente anterior a cada movimiento válido. |

## Marcador

Es la proyección visual de `puntajes`.

- En objetivo 15, cada equipo muestra un solo tramo de 0 a 15.
- En objetivo 30, `malas` es `min(puntaje, 15)` y `buenas` es `max(puntaje - 15, 0)`; el acumulado es `puntaje`.
- Los fósforos se agrupan en conjuntos de cinco y representan exactamente los puntos del tramo correspondiente.
- Los fósforos no son editables ni constituyen una fuente de datos independiente.

## Movimiento

Representa una operación válida sobre un equipo.

| Campo | Tipo conceptual | Reglas |
|-------|-----------------|--------|
| `id` | Identificador | Único dentro de la partida. |
| `equipo` | `nosotros` o `ellos` | Debe ser uno de los equipos fijos. |
| `operacion` | `suma` o `resta` | Determina el sentido del cambio. |
| `cantidad` | Entero positivo | Incluye acciones rápidas y cantidad personalizada. |
| `resultado` | Entero | Puntaje del equipo después de aplicar la operación. |
| `registradoEn` | Fecha/hora | Ordena movimientos y facilita diagnóstico. |

Un movimiento solo se agrega si el resultado queda dentro de `0..objetivo`. Las operaciones inválidas no generan movimiento ni snapshot.

## Snapshot de deshacer

Estado serializable de la partida inmediatamente antes de un movimiento válido. Incluye objetivo, puntajes, estado, ganador, movimientos y cualquier información necesaria para restaurar la vista sin recalcular a partir de datos incompletos.

Deshacer realiza la transición `partida actual + snapshot más reciente → partida anterior`, elimina ese snapshot de la pila y vuelve a persistir el estado. Si no hay snapshots, no cambia el estado.

## Historial compacto de turnos

La partida activa conserva como máximo cinco turnos de anotación. Cada turno contiene solamente `before`, `after` y sus marcas de tiempo; no contiene movimientos ni snapshots. Las modificaciones consecutivas se agrupan mientras no transcurran cinco segundos desde la última modificación válida, incluso si afectan a equipos distintos. El turno pendiente se persiste y también es deshacible.

El estado persistido usa la versión 2 y elimina `moves`, `undoStack` y cualquier historial anidado. Los resultados archivados contienen exclusivamente modalidad, marcador final, ganador y fecha.

## Resultado previo

Resumen inmutable de una partida finalizada, separado de la partida activa.

| Campo | Tipo conceptual | Reglas |
|-------|-----------------|--------|
| `id` | Identificador | Único en el historial local. |
| `objetivo` | 15 o 30 | Copiado al finalizar. |
| `puntajesFinales` | Mapa de equipo a entero | Puntajes al confirmar la nueva partida. |
| `ganador` | Equipo | Equipo que alcanzó el objetivo. |
| `finalizadaEn` | Fecha/hora | Se conserva para consulta resumida. |

## Transiciones principales

```text
Sin partida
  └─ iniciar (objetivo 15/30) ─> Activa 0-0

Activa
  ├─ suma/resta válida ─> Activa con nuevo puntaje
  ├─ suma válida que alcanza objetivo ─> Finalizada con ganador
  ├─ deshacer disponible ─> Estado anterior (Activa o Finalizada)
  └─ nueva partida confirmada ─> Resultado previo + Activa 0-0

Finalizada
  ├─ deshacer ─> Estado anterior; Activa si ningún equipo alcanza objetivo
  ├─ resta válida que baja del objetivo ─> Activa sin ganador
  └─ nueva partida confirmada ─> Resultado previo + Activa 0-0
```

## Persistencia y compatibilidad

- El documento guardado contiene una versión de formato y la partida activa junto con resultados previos.
- Lecturas inválidas o incompletas deben recuperarse con un estado seguro y un mensaje comprensible, sin inventar puntajes.
- Las futuras modificaciones del formato deben migrar versiones conocidas antes de exponer el estado a la interfaz.
- El guardado se realiza después de cada cambio válido de marcador, deshacer o nueva partida confirmada.
