# Especificación de funcionalidad: Anotador principal de truco argentino

**Rama de la funcionalidad**: `001-anotador-truco`

**Creada**: 2026-12-11

**Estado**: Borrador

**Entrada**: Descripción del usuario: "Como jugador de truco, quiero registrar los puntos de ambos equipos de manera rápida e intuitiva, para llevar el control de una partida sin utilizar papel."

## Escenarios de usuario y pruebas *(obligatorio)*

### Historia de usuario 1 - Registrar y visualizar el tanteo (Prioridad: P1)

Como jugador, quiero elegir una partida a 15 o 30 puntos y sumar o restar puntos a Nosotros o Ellos para mantener el marcador actualizado durante la partida.

**Motivo de esta prioridad**: Es el valor central de la aplicación: reemplazar el registro manual y permitir anotar el tanteo con pocos pasos.

**Prueba independiente**: Se puede iniciar una partida, registrar movimientos de puntuación para ambos equipos y verificar que los números y los fósforos reflejen el resultado sin necesitar ninguna otra función.

**Acceptance Scenarios**:

1. **Given** una partida nueva configurada a 15 puntos, **When** el usuario suma 1, 2 o 3 puntos a Nosotros, **Then** el marcador numérico y la representación de fósforos de Nosotros aumentan exactamente esa cantidad.
2. **Given** una partida configurada a 30 puntos, **When** el usuario consulta el marcador, **Then** ve por separado las malas y las buenas de cada equipo y también el puntaje acumulado.
3. **Given** un marcador con puntos registrados, **When** el usuario resta una cantidad válida para corregir un error, **Then** el marcador y los fósforos disminuyen exactamente esa cantidad.
4. **Given** cualquier tamaño de pantalla compatible, **When** el usuario utiliza los controles principales con interacción táctil, **Then** puede identificar y activar los controles sin desplazamiento horizontal ni gestos complejos.

### Historia de usuario 2 - Corregir errores y recuperar la partida (Prioridad: P1)

Como jugador, quiero deshacer varios movimientos y conservar el estado de la partida si cierro o recargo la aplicación, para corregir errores sin perder el tanteo.

**Motivo de esta prioridad**: Un registro incorrecto puede cambiar el resultado de una partida; la corrección reversible es esencial para confiar en el marcador.

**Prueba independiente**: Se puede sumar una secuencia de movimientos, deshacerla completa en orden inverso y recargar la aplicación para comprobar que el marcador e historial de deshacer se mantienen.

**Acceptance Scenarios**:

1. **Given** una partida a 30 con Nosotros en 21 y Ellos en 10, **When** el usuario suma erróneamente 9 puntos a Nosotros, **Then** el marcador queda en 30-10 y la partida identifica a Nosotros como ganador.
2. **Given** el estado 30-10 posterior al error, **When** el usuario deshace el último movimiento, **Then** el marcador vuelve a 21-10 y deja de estar finalizado.
3. **Given** el estado recuperado 21-10, **When** el usuario suma 6 puntos a Nosotros, **Then** el marcador queda en 27-10 y la partida continúa sin reiniciarse.
4. **Given** varios movimientos consecutivos, incluso movimientos realizados antes de alcanzar el objetivo, **When** el usuario pulsa deshacer repetidamente, **Then** cada acción restaura el estado inmediatamente anterior hasta agotar el historial disponible.
5. **Given** una partida con movimientos guardados, **When** el usuario cierra y vuelve a abrir o recarga la aplicación, **Then** se restaura el marcador, el estado de finalización y el historial necesario para deshacer.

### Historial compacto y persistencia (Prioridad: P1)

La partida conserva únicamente los últimos cinco turnos, agrupando modificaciones consecutivas dentro de una ventana deslizante de cinco segundos. Cada turno guarda el marcador anterior y posterior, se persiste inmediatamente y puede deshacerse aunque siga pendiente. El formato no contiene snapshots completos, movimientos ni historiales anidados. Al iniciar una nueva partida se archiva sólo el resumen de la partida terminada: modalidad, marcador final, ganador y fecha. Los datos del formato anterior se migran al formato compacto.

### Historia de usuario 3 - Finalizar y comenzar otra partida (Prioridad: P2)

Como jugador, quiero saber quién ganó y comenzar una nueva partida con confirmación, conservando los resultados anteriores para consultarlos más adelante.

**Motivo de esta prioridad**: Permite encadenar partidas sin perder resultados y evita que una acción accidental borre el tanteo actual.

**Prueba independiente**: Se puede llevar un equipo al objetivo, verificar la identificación del ganador, iniciar una nueva partida tras confirmar y consultar el resultado resumido de la partida anterior.

**Acceptance Scenarios**:

1. **Given** una partida activa, **When** un equipo alcanza exactamente el objetivo configurado, **Then** se muestra que ese equipo ganó y el marcador queda visible sin reiniciarse automáticamente.
2. **Given** una partida finalizada, **When** el usuario intenta iniciar una nueva partida, **Then** la aplicación solicita una confirmación explícita antes de reemplazar el marcador actual.
3. **Given** que el usuario cancela la confirmación, **When** vuelve al marcador, **Then** la partida actual y su historial de deshacer permanecen sin cambios.
4. **Given** que el usuario confirma una nueva partida, **When** la nueva partida comienza, **Then** ambos equipos quedan en cero con el objetivo elegido y el resultado de la partida anterior queda conservado para consulta resumida.

### Edge Cases

- Una suma que haría que un equipo supere el objetivo se rechaza completa: el marcador no cambia y se informa que la cantidad excede los puntos restantes.
- Una resta que dejaría un equipo por debajo de cero se rechaza completa: el marcador no cambia y se informa que la cantidad no es válida.
- Una cantidad personalizada debe ser un número entero positivo; los valores vacíos, cero, negativos, fraccionarios o no numéricos no modifican el marcador.
- Si se intenta sumar después de que un equipo ganó, la partida conserva el resultado y no admite nuevas sumas mientras permanezca finalizada; sí permite deshacer o restar para corregir el error y continuar si el puntaje vuelve a estar por debajo del objetivo.
- Deshacer sin movimientos disponibles no modifica el marcador y comunica que no hay acciones para revertir.
- Si se interrumpe el guardado de un cambio, la aplicación informa que el estado no pudo conservarse y evita presentar el cambio como confirmado.
- Si existen resultados anteriores, iniciar una nueva partida no los elimina ni los mezcla con el historial de la partida actual.
- El marcador debe seguir siendo legible y operable en pantallas pequeñas orientadas en vertical y en pantallas más grandes.

## Requisitos *(obligatorio)*

### Functional Requirements

- **FR-001**: La aplicación DEBE permitir configurar una partida con un objetivo de 15 o 30 puntos antes de comenzar.
- **FR-002**: La aplicación DEBE mostrar dos equipos con nombres fijos: "Nosotros" y "Ellos".
- **FR-003**: La aplicación DEBE mostrar el puntaje numérico actual de ambos equipos.
- **FR-004**: La aplicación DEBE representar visualmente los puntos mediante fósforos agrupados de cinco en cinco, manteniendo correspondencia exacta con el puntaje numérico.
- **FR-005**: En una partida a 30 puntos, la aplicación DEBE distinguir visualmente las malas y las buenas de cada equipo y mostrar además el puntaje acumulado.
- **FR-006**: La aplicación DEBE ofrecer acciones para sumar 1, 2 y 3 puntos a cada equipo.
- **FR-007**: La aplicación DEBE permitir introducir una cantidad personalizada de puntos para sumar a cada equipo, siempre que sea un entero positivo.
- **FR-008**: La aplicación DEBE permitir restar puntos a cada equipo para corregir errores, mediante cantidades predeterminadas y personalizadas válidas.
- **FR-009**: La aplicación DEBE rechazar cualquier operación que produzca un puntaje negativo o superior al objetivo, sin aplicar cambios parciales.
- **FR-010**: La aplicación DEBE detectar automáticamente al equipo ganador cuando alcance exactamente el objetivo y mantener visible el marcador final sin reiniciarlo.
- **FR-011**: La aplicación DEBE permitir deshacer múltiples movimientos consecutivos y restaurar el estado completo anterior de cada movimiento, incluyendo el estado de ganador.
- **FR-012**: La aplicación DEBE conservar automáticamente el marcador actual, el objetivo, el estado de finalización y el historial necesario para deshacer al cerrar o recargar la aplicación.
- **FR-013**: La aplicación DEBE permitir iniciar una nueva partida únicamente después de una confirmación explícita del usuario.
- **FR-014**: Al iniciar una nueva partida confirmada, la aplicación DEBE conservar los resultados finales de partidas anteriores para su consulta resumida, sin exigir una pantalla de historial detallado.
- **FR-015**: La aplicación NO DEBE calcular puntos a partir del canto, modalidad o resultado de una mano; todos los puntos deben ser introducidos explícitamente por el usuario.
- **FR-016**: La interfaz DEBE ser responsive, mobile first, táctil y operable con controles claramente identificables, con prioridad de uso en iPhone.
- **FR-017**: Las operaciones esenciales DEBEN poder realizarse sin depender exclusivamente del color, de arrastre o de gestos complejos, y los controles DEBEN tener nombres comprensibles para tecnologías de asistencia.
- **FR-018**: La aplicación DEBE funcionar para consultar y modificar la partida actual sin conexión después de su disponibilidad inicial, sin que esta feature incluya la instalación como PWA offline.

### Entidades principales *(incluir si la funcionalidad involucra datos)*

- **Partida**: Una sesión de anotación con objetivo de 15 o 30, estado activa o finalizada, fecha de inicio y resultado final cuando corresponda.
- **Marcador**: Los puntos actuales de Nosotros y Ellos, incluyendo la separación entre malas y buenas cuando el objetivo es 30.
- **Movimiento**: Una suma o resta aplicada a un equipo, con la cantidad, el equipo afectado y el estado anterior necesario para deshacerla.
- **Resultado previo**: Resumen inmutable de una partida finalizada, con objetivo y puntajes finales, disponible para consulta futura.

## Criterios de éxito *(obligatorio)*

### Measurable Outcomes

- **SC-001**: Un usuario puede iniciar una partida y registrar la primera anotación en un máximo de 3 interacciones principales, sin completar formularios extensos.
- **SC-002**: En una prueba con 20 movimientos válidos, el marcador numérico y los fósforos coinciden con el total esperado en el 100% de los casos.
- **SC-003**: En una prueba con 10 secuencias de corrección, cada deshacer restaura exactamente el estado anterior, incluyendo al menos una secuencia que atraviesa una victoria.
- **SC-004**: Después de cerrar y recargar la aplicación en una prueba con una partida activa y al menos 5 movimientos, el marcador y el historial de deshacer se recuperan sin diferencias en el 100% de los casos.
- **SC-005**: En una prueba de usabilidad con pantallas de tamaño iPhone, al menos el 90% de los usuarios puede sumar puntos, corregir un error y reconocer al ganador sin asistencia.
- **SC-006**: El 100% de las operaciones de suma o resta que exceden los límites se rechaza sin alterar el marcador.
- **SC-007**: Al finalizar una partida, el resultado previo sigue disponible después de iniciar al menos 3 partidas nuevas dentro de la misma instalación.
- **SC-008**: Los controles principales son utilizables con toque y mouse y no requieren desplazamiento horizontal en las vistas de ancho reducido contempladas por el producto.

## Assumptions

- La persona que usa la aplicación es quien introduce manualmente los puntos de ambos equipos y no requiere cuentas, permisos ni sincronización entre dispositivos.
- Los nombres de los equipos son siempre "Nosotros" y "Ellos" en esta funcionalidad; no se contempla su edición.
- La partida empieza en 0-0 y las puntuaciones son enteros; no se contemplan puntos decimales.
- En partidas a 30, las malas corresponden a los primeros 15 puntos y las buenas a los 15 restantes; el puntaje acumulado es la suma de ambas secciones.
- Los fósforos son una representación visual no interactiva; no se arrastran ni se editan directamente.
- El historial de resultados previos se consulta de forma resumida; una pantalla detallada de movimientos, estadísticas y filtros queda fuera de alcance.
- La persistencia se realiza en el dispositivo y debe mantenerse disponible sin conexión durante el uso normal, conforme a la constitución vigente.
- La aplicación muestra confirmaciones y mensajes de validación breves, comprensibles y accionables para errores de límites o cantidades inválidas.
- Quedan fuera de alcance de esta funcionalidad: arrastre de fósforos, historial detallado, estadísticas, personalización visual, sonidos, animaciones e instalación PWA offline.
