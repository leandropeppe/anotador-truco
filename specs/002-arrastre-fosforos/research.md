# Investigación: Arrastre interactivo de fósforos

## Decisión 1: Pointer Events nativos

**Decisión**: Usar `pointerdown`, `pointermove`, `pointerup` y `pointercancel`, capturando el puntero mientras el fósforo está en movimiento.

**Razonamiento**: Un único flujo cubre mouse y toque, permite cancelar explícitamente y evita dos implementaciones. La captura mantiene la interacción aunque el puntero salga del fósforo.

**Alternativas consideradas**: HTML Drag and Drop se descarta por su comportamiento táctil inconsistente; una dependencia se descarta por la restricción de simplicidad.

## Decisión 2: Validación del destino

**Decisión**: El componente sólo determina si el puntero está dentro de Nosotros o Ellos; el depósito se confirma en `pointerup` y delega en `onScore(team, 'suma', 1)`.

**Razonamiento**: El dominio existente ya valida partida activa, límites, ganador, historial y agrupación. Duplicar reglas en la interfaz produciría divergencias.

**Alternativas consideradas**: Actualizar el marcador durante `pointermove` se descarta porque puede producir varios puntos por gesto; mantener un contador paralelo se descarta porque el marcador ya determina la representación.

## Decisión 3: Estado no persistido

**Decisión**: Persistir sólo el resultado confirmado por `applyMove`; fósforo en vuelo, destino resaltado y posición temporal viven durante el gesto.

**Razonamiento**: Un arrastre incompleto no es una anotación y no debe contaminar turnos, deshacer ni LocalStorage. Al recargar, la bandeja se deriva del objetivo y marcador.

**Alternativas consideradas**: Guardar posiciones del puntero se descarta por innecesario y contrario al formato compacto.

## Decisión 4: Prevención de desplazamiento

**Decisión**: Aplicar `touch-action: none` al área de arrastre y usar captura/cancelación del puntero; el resto de la página conserva desplazamiento normal.

**Razonamiento**: La prevención queda limitada al gesto y no degrada la navegación en pantallas pequeñas.

**Alternativas consideradas**: Bloquear el scroll de todo el documento se descarta por ser invasivo.
