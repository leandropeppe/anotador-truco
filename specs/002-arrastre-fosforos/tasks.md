# Tareas: Arrastre interactivo de fósforos

**Entrada**: Documentos de diseño en `/specs/002-arrastre-fosforos/`

**Prerrequisitos**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/ui.md` y `quickstart.md`.

**Objetivo**: Incorporar arrastre con Pointer Events reutilizando la puntuación, los componentes visuales, la agrupación de turnos, la persistencia y el deshacer existentes.

## Fase 1: Preparación

**Propósito**: Confirmar los puntos de integración y conservar el alcance mínimo del MVP.

- [x] T001 Revisar los contratos de `src/components/Scoreboard.jsx`, `src/components/TeamScore.jsx` y `src/hooks/useMatch.js` para documentar los callbacks que reutilizará el arrastre en `specs/002-arrastre-fosforos/plan.md`
- [x] T002 [P] Confirmar en `package.json` que la implementación no requiere dependencias nuevas y que se mantienen los comandos `test`, `lint` y `build`

---

## Fase 2: Fundamentos compartidos

**Propósito**: Dejar definidos los límites de integración antes de implementar las historias.

**⚠️ CRÍTICO**: Esta fase debe completarse antes de las historias de usuario.

- [x] T003 Revisar `src/domain/match.js` y `src/persistence/storage.js` para confirmar que un depósito válido puede llamar a `applyMove` sin cambiar el formato persistido
- [x] T004 [P] Preparar en `src/test/components/matchstick-tray.test.jsx` los helpers de eventos Pointer Events y las geometrías de zonas que usarán las pruebas de las tres historias
- [x] T005 [P] Definir en `specs/002-arrastre-fosforos/contracts/ui.md` los nombres accesibles y estados visuales que deberán conservar las tarjetas y la bandeja

**Punto de control**: Integraciones, reglas reutilizables y contrato de interfaz identificados; no se agregan modelos persistidos.

---

## Fase 3: Historia de usuario 1 - Anotar arrastrando fósforos (Prioridad: P1) 🎯 MVP

**Objetivo**: Permitir que un fósforo disponible se deposite en Nosotros o Ellos y sume exactamente un punto con mouse o toque.

**Prueba independiente**: En una partida activa, iniciar un Pointer Event sobre un fósforo, moverlo a cada tarjeta y finalizarlo; verificar un punto, la representación gráfica y el resaltado del destino.

### Pruebas de la historia de usuario 1

- [x] T006 [P] [US1] Crear pruebas de `src/test/components/matchstick-tray.test.jsx` para iniciar y mover un fósforo con Pointer Events y resaltar Nosotros o Ellos al entrar en cada zona
- [x] T007 [P] [US1] Crear pruebas de `src/test/components/matchstick-tray.test.jsx` para finalizar un depósito válido y comprobar que llama una vez a `onScore(team, 'suma', 1)` por cada equipo
- [x] T008 [P] [US1] Actualizar `src/test/components/scoreboard.test.jsx` para comprobar que la bandeja inferior y las tarjetas de ambos equipos se renderizan como contrato de la interfaz

### Implementación de la historia de usuario 1

- [x] T009 [US1] Crear `src/components/MatchstickTray.jsx` con el estado efímero de arrastre, captura de puntero y handlers `pointerdown`, `pointermove`, `pointerup` y `pointercancel`
- [x] T010 [US1] Implementar en `src/components/MatchstickTray.jsx` el cálculo del equipo bajo el puntero y la confirmación única en `pointerup` mediante `onScore(team, 'suma', 1)`
- [x] T011 [US1] Integrar `MatchstickTray` en `src/components/Scoreboard.jsx` reutilizando `match`, `onScore` y el espacio inferior existente
- [x] T012 [US1] Exponer en `src/components/TeamScore.jsx` la tarjeta como zona de depósito sin duplicar la representación de fósforos ni la lógica de puntuación
- [x] T013 [US1] Añadir en `src/styles/app.css` los estilos de bandeja, fósforo en movimiento, zona resaltada, foco visible y `touch-action: none` limitado al área de arrastre

**Punto de control**: US1 permite depositar un fósforo en cada equipo y los botones existentes siguen visibles.

---

## Fase 4: Historia de usuario 2 - Rechazar arrastres inválidos y conservar botones (Prioridad: P1)

**Objetivo**: Cancelar arrastres inválidos sin alterar el tanteo y conservar la interacción actual de botones.

**Prueba independiente**: Soltar o cancelar un fósforo fuera de las tarjetas, comprobar que vuelve a la bandeja sin movimiento, y registrar puntos con `ScoreActions`.

### Pruebas de la historia de usuario 2

- [x] T014 [P] [US2] Ampliar `src/test/components/matchstick-tray.test.jsx` para verificar que `pointerup` fuera de una zona no llama a `onScore` y devuelve el fósforo al origen
- [x] T015 [P] [US2] Ampliar `src/test/components/matchstick-tray.test.jsx` para verificar `pointercancel`, pérdida del puntero y limpieza del resaltado sin crear historial
- [x] T016 [P] [US2] Actualizar `src/test/components/scoreboard.test.jsx` para comprobar que los botones existentes siguen presentes y operables junto a la bandeja

### Implementación de la historia de usuario 2

- [x] T017 [US2] Completar en `src/components/MatchstickTray.jsx` la cancelación, devolución visual al origen y limpieza de captura/resaltado para destinos inválidos
- [x] T018 [US2] Ajustar `src/components/Scoreboard.jsx` y `src/components/TeamScore.jsx` para mantener la accesibilidad, los nombres existentes y la operación de `ScoreActions` durante un arrastre
- [x] T019 [US2] Ajustar `src/styles/app.css` para evitar desplazamiento horizontal y garantizar que bandeja, tarjetas y botones sean utilizables en anchos móviles

**Punto de control**: Los arrastres inválidos no cambian el marcador y los botones mantienen su comportamiento.

---

## Fase 5: Historia de usuario 3 - Integrar arrastre con las reglas de la partida (Prioridad: P1)

**Objetivo**: Asegurar que el arrastre reutiliza límites, agrupación de cinco segundos, persistencia, deshacer y bloqueo de partidas finalizadas.

**Prueba independiente**: Mezclar depósitos y botones, comprobar límites y finalización, recargar y deshacer; verificar que el estado coincide con las reglas existentes.

### Pruebas de la historia de usuario 3

- [x] T020 [P] [US3] Añadir casos en `src/test/components/matchstick-tray.test.jsx` para rechazar depósitos cuando la partida está finalizada o el equipo alcanzó el objetivo
- [x] T021 [P] [US3] Añadir casos en `src/test/domain/match.test.js` para confirmar que la suma equivalente a un depósito se agrupa dentro de cinco segundos y se separa después
- [x] T022 [P] [US3] Añadir casos en `src/test/components/scoreboard.test.jsx` y `src/test/persistence/recovery.test.js` para verificar deshacer, recarga y representación coherente después de movimientos por arrastre

### Implementación de la historia de usuario 3

- [x] T023 [US3] Conectar `src/components/MatchstickTray.jsx` al estado `match.status` para bloquear depósitos finalizados sin duplicar la validación del dominio
- [x] T024 [US3] Verificar en `src/components/Scoreboard.jsx` que la cantidad de fósforos disponibles y su posición gráfica se derivan de `match.scores` y `match.objective`, sin estado persistido adicional
- [x] T025 [US3] Confirmar en `src/hooks/useMatch.js` que el callback del arrastre usa `score` y, por tanto, conserva `applyMove`, persistencia, mensajes y agrupación sin cambios de lógica
- [x] T026 [US3] Actualizar `src/components/MatchstickTray.jsx` y `src/styles/app.css` para comunicar de forma accesible que el arrastre está bloqueado tras finalizar la partida, manteniendo visibles los controles permitidos

**Punto de control**: El arrastre respeta exactamente las reglas de puntuación, persistencia, agrupación y deshacer existentes.

---

## Fase 6: Pulido y validación transversal

**Propósito**: Verificar regresiones, responsive, accesibilidad y documentación.

- [x] T027 [P] Ejecutar y corregir las pruebas completas definidas en `specs/002-arrastre-fosforos/quickstart.md` mediante `npm test -- --run`
- [x] T028 [P] Ejecutar `npm run lint` y corregir problemas introducidos en `src/components/MatchstickTray.jsx`, `src/components/Scoreboard.jsx`, `src/components/TeamScore.jsx` y `src/styles/app.css`
- [x] T029 [P] Ejecutar `npm run build` y verificar que la PWA continúa compilando sin dependencias nuevas
 - [x] T030 Realizar la validación manual táctil y con mouse descrita en `specs/002-arrastre-fosforos/quickstart.md`, incluyendo una vista móvil sin desplazamiento accidental
- [x] T031 Actualizar `specs/002-arrastre-fosforos/quickstart.md` con cualquier diferencia observada durante la validación manual y dejar documentado el resultado final

---

## Dependencias y orden de ejecución

### Dependencias de fases

- **Preparación (Fase 1)**: Sin dependencias.
- **Fundamentos (Fase 2)**: Depende de la preparación y bloquea las historias.
- **US1 (Fase 3)**: Depende de Fundamentos; es el MVP recomendado.
- **US2 (Fase 4)**: Depende de US1 porque endurece el mismo componente y conserva sus botones.
- **US3 (Fase 5)**: Depende de US1 y US2 porque integra sus estados con reglas existentes.
- **Pulido (Fase 6)**: Depende de las historias que se quieran entregar.

### Dependencias entre historias

- **US1 (P1)**: Independiente después de Fase 2.
- **US2 (P1)**: Reutiliza la bandeja de US1 y puede probarse con el marcador existente.
- **US3 (P1)**: Reutiliza la integración de US1/US2 y valida el dominio existente; no crea una segunda implementación de puntuación.

## Oportunidades de trabajo paralelo

- T002, T004 y T005 pueden ejecutarse en paralelo.
- T006, T007 y T008 pueden prepararse en paralelo antes de T009.
- T014, T015 y T016 pueden prepararse en paralelo antes de T017.
- T020, T021 y T022 pueden prepararse en paralelo antes de T023.
- T027, T028 y T029 pueden ejecutarse en paralelo después de completar la implementación.

## Ejemplos de ejecución paralela

### Historia de usuario 1

```text
T006: Pruebas de inicio, movimiento y resaltado en src/test/components/matchstick-tray.test.jsx
T007: Pruebas de depósito válido en src/test/components/matchstick-tray.test.jsx
T008: Regresión de renderizado en src/test/components/scoreboard.test.jsx
```

### Historia de usuario 2

```text
T014: Prueba de soltado inválido en src/test/components/matchstick-tray.test.jsx
T015: Prueba de cancelación en src/test/components/matchstick-tray.test.jsx
T016: Regresión de botones en src/test/components/scoreboard.test.jsx
```

### Historia de usuario 3

```text
T020: Prueba de límites y partida finalizada en src/test/components/matchstick-tray.test.jsx
T021: Prueba de agrupación en src/test/domain/match.test.js
T022: Pruebas de recuperación y deshacer en src/test/components/scoreboard.test.jsx y src/test/persistence/recovery.test.js
```

## Estrategia de implementación

### MVP: Historia de usuario 1

1. Completar Fase 1 y Fase 2.
2. Implementar T006–T013.
3. Ejecutar la prueba independiente de US1.
4. Validar que el marcador y los botones existentes no regresionen.

### Entrega incremental

1. US1: depósitos válidos con Pointer Events.
2. US2: cancelaciones, destinos inválidos y protección de controles actuales.
3. US3: límites, finalización, agrupación, persistencia y deshacer.
4. Fase 6: validación completa y documentación.

## Validación de formato

Todas las tareas usan el formato obligatorio `- [ ] Txxx`, incluyen identificador secuencial, marcador `[P]` sólo cuando corresponde, etiqueta `[USn]` en fases de historias y una ruta de archivo explícita.
