# Quickstart de validación: Anotador principal de truco argentino

## Prerrequisitos

- Node.js compatible con el proyecto.
- Dependencias instaladas con `npm install`.
- Navegador moderno; para la validación responsive, un viewport equivalente a iPhone.

## Preparar y ejecutar

```bash
npm install
npm run lint
npm test -- --run
npm run build
npm run dev
```

Los comandos de lint y pruebas deberán estar disponibles como parte de la implementación planificada. Si el proyecto aún no los tiene configurados, esa ausencia debe resolverse antes de considerar la funcionalidad terminada.

## Escenarios de aceptación manual

### 1. Partida a 15

1. Iniciar una partida con objetivo 15.
2. Sumar 1, 2 y 3 a Nosotros y comprobar el total 6.
3. Comprobar que los fósforos coinciden con 6 y se agrupan de cinco en cinco.
4. Restar 2 y comprobar el total 4.
5. Intentar restar más puntos que el total y confirmar que el marcador no cambia.

### 2. Partida a 30 y malas/buenas

1. Iniciar una partida con objetivo 30.
2. Llevar Nosotros a 21 y Ellos a 10.
3. Comprobar que Nosotros muestra 15 malas, 6 buenas y total 21; Ellos muestra 10 malas y total 10.

### 3. Escenario crítico de deshacer

1. Desde 21-10, sumar erróneamente 9 a Nosotros.
2. Confirmar 30-10 y ganador Nosotros.
3. Pulsar `Deshacer` y confirmar 21-10, sin ganador.
4. Sumar 6 a Nosotros y confirmar 27-10, con la partida activa.

### 4. Persistencia

1. Registrar al menos cinco movimientos en una partida activa.
2. Recargar la aplicación.
3. Confirmar que objetivo, puntajes, malas/buenas, estado y disponibilidad de deshacer se mantienen.
4. Llevar la partida a una victoria, recargar y confirmar que el ganador permanece visible.

### 5. Nueva partida e historial resumido

1. Finalizar una partida.
2. Pulsar `Nueva partida` y cancelar: el marcador actual debe permanecer igual.
3. Repetir y confirmar: la nueva partida debe comenzar en 0-0.
4. Consultar resultados previos y confirmar que la partida anterior conserva objetivo, ganador, puntajes y fecha.

## Pruebas automatizadas mínimas

- Reglas de suma, resta, límites, ganador y proyección malas/buenas en `src/test/domain/`.
- Pila de snapshots y recuperación del estado en `src/test/domain/`.
- Serialización, lectura, formato versionado y fallos de almacenamiento en `src/test/persistence/`.
- Flujos de configuración, anotación, deshacer crítico, confirmación y accesibilidad en `src/test/components/`.
