# Contrato de interfaz: Arrastre interactivo de fósforos

## Bandeja

- Existe una región identificable como bandeja de fósforos en la parte inferior del marcador.
- Cada fósforo disponible tiene nombre accesible equivalente a “Fósforo disponible, sumar un punto”.
- La bandeja no ofrece fósforos para puntos ya asignados ni permite superar el objetivo.

## Zonas de depósito

- Las tarjetas de Nosotros y Ellos son zonas identificables y conservan sus nombres accesibles.
- Durante un arrastre sobre una zona válida, ésta expone un estado visual adicional al color, por ejemplo borde, texto o atributo de estado.
- El depósito ocurre sólo al finalizar el puntero dentro de la zona.
- Fuera de una zona válida, el fósforo vuelve a la bandeja sin cambiar el marcador.

## Estados de partida

- En partida activa, la bandeja permite iniciar arrastres.
- En partida finalizada, la bandeja no permite depósitos y comunica que la anotación está bloqueada.
- Los botones actuales siguen visibles y operables según las reglas existentes.

## Compatibilidad e interacción

- El mismo flujo responde a mouse y toque mediante Pointer Events.
- El gesto no desplaza la página accidentalmente.
- Un cancelamiento de puntero no crea anotación ni historial.
