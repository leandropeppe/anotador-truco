# Guía de validación: Arrastre interactivo de fósforos

## Prerrequisitos

- Node.js y npm instalados.
- Dependencias del repositorio instaladas.
- Rama `002-arrastre-fosforos` activa.

## Comandos

Desde la raíz del repositorio:

```bash
npm test -- --run
npm run lint
npm run build
```

## Validación automatizada

Comprobar en las pruebas de `MatchstickTray` y `Scoreboard`:

1. Arrastrar un fósforo a Nosotros suma un punto y otro a Ellos suma un punto.
2. Soltar fuera de las tarjetas, cancelar el puntero o abandonar la ventana no cambia el marcador.
3. El estado visual de destino aparece durante `pointermove` y desaparece al terminar.
4. La partida finalizada rechaza el depósito.
5. Los botones existentes continúan operando.

Comprobar en las pruebas de dominio que una suma generada por arrastre usa `applyMove`, se agrupa dentro de cinco segundos, respeta el límite y puede deshacerse.

## Validación manual móvil y escritorio

1. Ejecutar `npm run dev` y abrir la aplicación en una vista de ancho móvil.
2. Iniciar una partida a 15 y arrastrar un fósforo con mouse a cada equipo.
3. Repetir con pantalla táctil o emulación táctil; confirmar que la página no se desplaza durante el gesto.
4. Soltar un fósforo en un espacio vacío; confirmar que vuelve a la bandeja y no cambia el puntaje.
5. Mezclar un depósito con un botón dentro de cinco segundos y deshacer; confirmar la reversión agrupada.
6. Llevar un equipo al objetivo y confirmar que los fósforos ya no aceptan depósitos.
7. Recargar con una partida activa y confirmar que el marcador y el deshacer permanecen.

## Resultado esperado

El flujo funciona con mouse y toque, los errores no generan movimientos, los botones no regresionan y las reglas de puntuación, persistencia y deshacer siguen siendo las existentes.

## Nota de validación del entorno

La validación automatizada se ejecutó correctamente. La validación manual en Chrome quedó pendiente porque el host de acceso al navegador no estuvo disponible durante la implementación; debe repetirse con `npm run dev` activo en un navegador local.
