# Especificación de funcionalidad: Arrastre interactivo de fósforos

**Rama de la funcionalidad**: `002-arrastre-fosforos`

**Creada**: 2026-12-11

**Estado**: Borrador

**Entrada**: Descripción del usuario: "Implementar una segunda forma de anotar puntos mediante el arrastre de fósforos, coexistiendo con los botones actuales, con compatibilidad táctil y de mouse, agrupación de turnos, persistencia, deshacer, límites y bloqueo al finalizar la partida."

## Escenarios de usuario y pruebas *(obligatorio)*

### Historia de usuario 1 - Anotar arrastrando fósforos (Prioridad: P1)

Como jugador, quiero arrastrar un fósforo desde el conjunto inferior hasta Nosotros o Ellos para sumar rápidamente un punto al equipo correcto.

**Motivo de esta prioridad**: Es el valor principal de la funcionalidad y ofrece una alternativa directa a los botones durante una partida presencial.

**Prueba independiente**: En una partida activa, arrastrar fósforos válidos a cada equipo y comprobar que el marcador, la representación gráfica y la posición de cada fósforo reflejan exactamente los puntos obtenidos.

**Escenarios de aceptación**:

1. **Dado** un marcador activo con fósforos disponibles, **cuando** el usuario arrastra un fósforo hasta la zona de Nosotros y lo suelta, **entonces** Nosotros suma exactamente un punto y el fósforo queda acomodado en su posición correspondiente.
2. **Dado** un marcador activo con fósforos disponibles, **cuando** el usuario arrastra un fósforo hasta la zona de Ellos y lo suelta, **entonces** Ellos suma exactamente un punto y el fósforo queda acomodado en su posición correspondiente.
3. **Dado** un fósforo en movimiento sobre una zona válida, **cuando** el usuario mantiene el arrastre, **entonces** la zona del equipo se resalta de forma visible y comprensible.
4. **Dado** un dispositivo táctil o un mouse, **cuando** el usuario inicia, mueve y termina un arrastre, **entonces** la operación se comporta de forma equivalente y no provoca desplazamiento accidental de la página.

### Historia de usuario 2 - Rechazar arrastres inválidos y conservar la alternativa actual (Prioridad: P1)

Como jugador, quiero que un arrastre incompleto o fuera de las zonas de equipos no modifique el tanteo, y seguir disponiendo de los botones actuales.

**Motivo de esta prioridad**: Evita anotaciones accidentales y garantiza que la nueva interacción no degrade el flujo existente ni la accesibilidad.

**Prueba independiente**: Iniciar arrastres y soltarlos fuera de ambas zonas, después registrar puntos con los botones, y verificar que sólo las acciones válidas modifican el marcador.

**Escenarios de aceptación**:

1. **Dado** un fósforo disponible, **cuando** el usuario lo suelta fuera de Nosotros y Ellos, **entonces** no se suma ningún punto y el fósforo vuelve a su conjunto de origen.
2. **Dado** un arrastre en curso, **cuando** el usuario lo cancela o abandona la superficie válida, **entonces** no se registra movimiento ni se altera el marcador.
3. **Dado** cualquier partida activa, **cuando** el usuario utiliza los botones existentes, **entonces** éstos mantienen su comportamiento y estética actuales independientemente del arrastre.

### Historia de usuario 3 - Integrar arrastre con las reglas de la partida (Prioridad: P1)

Como jugador, quiero que los puntos obtenidos por arrastre se comporten igual que los puntos obtenidos con botones para poder deshacerlos, recuperarlos y respetar los límites de la partida.

**Motivo de esta prioridad**: La confianza en el anotador depende de que todas las formas de registrar puntos tengan las mismas reglas y sean reversibles.

**Prueba independiente**: Mezclar movimientos por botones y arrastre, esperar o provocar agrupaciones de turnos, recargar, deshacer y finalizar la partida; luego verificar que el resultado sea consistente.

**Escenarios de aceptación**:

1. **Dado** que el equipo tiene un punto disponible antes del objetivo, **cuando** se deposita un fósforo válido, **entonces** el puntaje se actualiza y el cambio se integra al turno vigente de cinco segundos como cualquier otra anotación.
2. **Dado** un conjunto de anotaciones mixtas realizadas dentro de cinco segundos, **cuando** el usuario deshace, **entonces** se revierte el turno agrupado según las reglas existentes, sin importar el método de entrada.
3. **Dado** un equipo en el objetivo o en el límite permitido, **cuando** el usuario intenta depositar otro fósforo, **entonces** el marcador no supera el objetivo y no se registra una anotación inválida.
4. **Dado** una partida finalizada, **cuando** el usuario intenta arrastrar un fósforo a cualquier equipo, **entonces** no se suman puntos ni se crea un movimiento; las acciones permitidas de corrección y deshacer siguen funcionando conforme a las reglas existentes.
5. **Dado** un marcador con cambios por arrastre, **cuando** el usuario recarga la aplicación, **entonces** se recuperan el marcador, la partida, la disponibilidad gráfica de fósforos y el historial de deshacer sin diferencias.

### Edge Cases

- Si el usuario arrastra un fósforo sobre el límite entre equipos, sólo se considera válido al soltar dentro de una zona claramente identificada; de lo contrario no se modifica el marcador.
- Si el puntero sale de la ventana, se interrumpe o cambia de dispositivo de entrada, el arrastre se cancela sin sumar puntos.
- Si ambos equipos están a un punto del objetivo, sólo el primer depósito válido que finalice actualiza la partida; una vez finalizada, el resto de depósitos se rechaza.
- Si un intento inválido ocurre cerca del final de la partida, no consume fósforos, no altera el historial y no cambia el estado de ganador.
- En una pantalla pequeña, el conjunto inferior, las zonas de equipos y los botones deben seguir siendo visibles y utilizables sin desplazamiento horizontal.
- Las acciones esenciales no deben depender únicamente del resaltado de color; el estado de arrastre válido debe poder distinguirse mediante señal visual adicional.

## Requisitos *(obligatorio)*

### Requisitos funcionales

- **FR-001**: La aplicación DEBE mostrar un conjunto de fósforos disponibles en la parte inferior del anotador durante una partida activa.
- **FR-002**: La aplicación DEBE permitir iniciar, mover y finalizar el arrastre de un fósforo mediante Pointer Events, tanto con pantallas táctiles como con mouse.
- **FR-003**: La aplicación DEBE identificar como zonas válidas de depósito las áreas visibles de Nosotros y Ellos.
- **FR-004**: Al soltar un fósforo dentro de Nosotros, la aplicación DEBE sumar exactamente un punto a Nosotros; al soltarlo dentro de Ellos, DEBE sumar exactamente un punto a Ellos.
- **FR-005**: Después de un depósito válido, la aplicación DEBE acomodar automáticamente el fósforo en la posición gráfica que corresponde al nuevo puntaje del equipo.
- **FR-006**: Mientras un fósforo se arrastra sobre una zona válida, la aplicación DEBE resaltar visualmente el equipo receptor y retirar ese resaltado al salir de la zona o terminar el arrastre.
- **FR-007**: Si un fósforo se suelta fuera de una zona válida, la aplicación NO DEBE sumar puntos, crear un movimiento ni consumir el fósforo; DEBE devolverlo visualmente al conjunto inferior.
- **FR-008**: La interacción de arrastre DEBE impedir el desplazamiento accidental de la página y no DEBE producir desplazamiento horizontal en pantallas pequeñas.
- **FR-009**: Los botones actuales para sumar, restar y corregir puntos DEBEN conservarse, seguir siendo utilizables y mantener la estética existente.
- **FR-010**: Los puntos registrados mediante arrastre DEBEN utilizar las mismas validaciones y límites de puntuación que los puntos registrados mediante botones; ningún equipo puede quedar por debajo de cero ni superar el objetivo.
- **FR-011**: Cada depósito válido DEBE integrarse al sistema existente de agrupación de turnos de cinco segundos y conservar el límite de los últimos cinco turnos.
- **FR-012**: Los puntos registrados mediante arrastre DEBEN persistirse automáticamente junto con el marcador, el estado de la partida y el historial necesario para deshacer y recuperar la partida tras recargar.
- **FR-013**: Deshacer DEBE revertir correctamente los puntos obtenidos por arrastre, incluso cuando se mezclen con anotaciones realizadas mediante botones y cuando el cambio atraviese el estado de partida finalizada.
- **FR-014**: Cuando la partida haya finalizado, la aplicación DEBE bloquear los depósitos por arrastre sin ocultar ni romper la información del marcador.
- **FR-015**: Un arrastre inválido o rechazado NO DEBE producir cambios persistentes, modificaciones parciales, cambios de ganador ni entradas en el historial.
- **FR-016**: La interfaz DEBE proporcionar una indicación accesible del estado de arrastre válido sin depender exclusivamente del color y mantener objetivos táctiles utilizables.
- **FR-017**: La funcionalidad DEBE operar sin conexión después de la carga inicial y no DEBE incorporar dependencias externas nuevas.

### Entidades principales *(incluir si la funcionalidad involucra datos)*

- **Fósforo disponible**: Elemento visual que representa una oportunidad de sumar un punto y que puede estar disponible, en arrastre, depositado o devuelto al origen.
- **Zona de equipo**: Área de Nosotros o Ellos que acepta un fósforo y determina el equipo beneficiario.
- **Movimiento de puntuación**: Registro existente de un cambio de marcador; debe identificar también los puntos originados por arrastre para que su reversión y persistencia sean equivalentes a las demás anotaciones.
- **Turno agrupado**: Conjunto existente de cambios realizados dentro de la ventana de cinco segundos, independientemente del método de entrada.

## Criterios de éxito *(obligatorio)*

### Resultados medibles

- **SC-001**: En una prueba de 20 depósitos válidos repartidos entre ambos equipos, el marcador numérico y la representación gráfica coinciden con el resultado esperado en el 100% de los casos.
- **SC-002**: En una prueba de 20 arrastres inválidos, ningún intento modifica el marcador, consume un fósforo ni crea una entrada de historial.
- **SC-003**: En una prueba combinada de al menos 10 movimientos por botones y arrastre, deshacer restaura exactamente el estado anterior según la agrupación de cinco segundos en el 100% de los casos.
- **SC-004**: Después de cerrar y recargar la aplicación con al menos cinco cambios realizados mediante arrastre, el marcador, la disponibilidad visual y el historial recuperable coinciden con el estado previo en el 100% de las pruebas.
- **SC-005**: Al finalizar una partida, el 100% de los intentos de depósito mediante arrastre es rechazado sin alterar el tanteo ni el estado de ganador.
- **SC-006**: En una prueba con pantalla táctil y otra con mouse, al menos el 90% de los usuarios puede depositar correctamente un fósforo en cada equipo sin desplazar accidentalmente la página.
- **SC-007**: En las dimensiones móviles contempladas por el producto, el conjunto inferior, los equipos y los botones permanecen visibles y utilizables sin desplazamiento horizontal.
- **SC-008**: La incorporación del arrastre no agrega dependencias externas y no impide que las operaciones existentes funcionen sin conexión.

## Supuestos

- Cada fósforo representa exactamente un punto; no se contempla arrastrar grupos ni asignar cantidades superiores a uno mediante un solo fósforo.
- La fuente de verdad del marcador, los límites, la persistencia y el deshacer es el sistema existente de la feature 001; esta funcionalidad sólo agrega una vía de entrada.
- El conjunto inferior muestra suficientes fósforos para el espacio permitido por el objetivo de la partida y se actualiza a medida que se anotan puntos.
- Una vez depositado, el fósforo deja de estar disponible como elemento independiente y se representa en la agrupación gráfica correspondiente del equipo.
- El resaltado del equipo puede combinar color, borde, escala, texto o iconografía, siempre que mantenga la estética existente y sea distinguible sin depender sólo del color.
- La partida sólo admite arrastre durante el estado activo; deshacer y las correcciones ya existentes conservan sus reglas después de finalizar.
- No se incluyen sonidos, vibración, personalización visual, historial detallado, sincronización entre dispositivos ni cambios en la modalidad de puntuación.
