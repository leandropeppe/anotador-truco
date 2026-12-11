# Tareas: Anotador principal de truco argentino

**Entrada**: Documentos de diseño de `specs/001-anotador-truco/`

**Prerrequisitos**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/ui.md`, `quickstart.md`

**Organización**: Las tareas están agrupadas por historia de usuario. Se incluyen pruebas porque la constitución del proyecto exige Vitest, React Testing Library y verificación de puntuación, persistencia y recuperación.

## Fase 1: Preparación (infraestructura compartida)

**Propósito**: Preparar la aplicación React/Vite y las herramientas de calidad sin cambiar el alcance del producto.

- [X] T001 Verificar los puntos de entrada existentes de React/Vite y conservar la estructura actual de la aplicación en `package.json`, `src/main.jsx` y `src/App.jsx`
- [X] T002 Configurar Vitest y el entorno de pruebas similar a navegador en `vite.config.js` y `vitest.config.js`
- [X] T003 [P] Configurar ESLint para los archivos fuente de JavaScript y React en `eslint.config.js`
- [X] T004 [P] Configurar React Testing Library y la inicialización compartida de pruebas en `src/test/setup.js`
- [X] T005 [P] Crear los directorios de módulos previstos `src/domain/`, `src/persistence/`, `src/hooks/`, `src/components/`, `src/styles/` y `src/test/`

---

## Fase 2: Fundamentos (prerrequisitos bloqueantes)

**Propósito**: Establecer el estado puro del dominio, el límite de almacenamiento y la base de interfaz compartida que necesitan todas las historias.

**⚠️ CRÍTICO**: Completar esta fase antes de implementar las historias de usuario.

- [X] T006 Definir el estado serializable de la partida, los equipos fijos, los límites del objetivo, las fechas y la forma de las instantáneas en `src/domain/match.js`
- [X] T007 [P] Implementar la validación de puntuación, suma, resta, detección del ganador y proyección de malas/buenas como funciones puras en `src/domain/scoring.js`
- [X] T008 [P] Implementar la serialización versionada, lecturas y escrituras seguras y resultados de error de almacenamiento en `src/persistence/storage.js`
- [X] T009 [P] Implementar la normalización de formatos conocidos y la migración segura en `src/persistence/migrations.js`
- [X] T010 Agregar pruebas fundacionales del dominio para límites, enteros positivos, objetivos exactos y proyección de malas/buenas en `src/test/domain/scoring.test.js`
- [X] T011 [P] Agregar pruebas fundacionales de persistencia para serialización, datos inválidos, versiones y escrituras interrumpidas en `src/test/persistence/storage.test.js`
- [X] T012 Definir el estado compartido de la aplicación y el límite de orquestación de persistencia en `src/hooks/useMatch.js`
- [X] T013 [P] Crear estilos base responsive mobile first, estados de foco y reglas para objetivos táctiles en `src/styles/app.css`

**Punto de control**: Los fundamentos de dominio y persistencia se pueden probar de forma independiente sin el DOM.

---

## Fase 3: Historia de usuario 1 - Registrar y visualizar el tanteo (Prioridad: P1) 🎯 MVP

**Objetivo**: Iniciar una partida a 15 o 30 puntos y registrar, corregir y visualizar los puntajes de Nosotros y Ellos con correspondencia numérica y de fósforos exacta.

**Prueba independiente**: Iniciar una partida, sumar 1/2/3 y cantidades personalizadas válidas a cualquier equipo, restar cantidades válidas, revisar las vistas de 15/30 y verificar que las operaciones inválidas no cambien el marcador.

### Pruebas de la historia de usuario 1

- [X] T014 [P] [US1] Agregar pruebas de dominio para sumas y restas rápidas/personalizadas válidas en `src/test/domain/scoring.test.js`
- [X] T015 [P] [US1] Agregar pruebas de componentes para configuración, etiquetas del marcador, controles de equipos y mensajes de validación accesibles en `src/test/components/scoreboard.test.jsx`
- [X] T016 [P] [US1] Agregar pruebas de componentes para la representación de malas/buenas y fósforos en partidas a 15 y 30 en `src/test/components/team-score.test.jsx`

### Implementación de la historia de usuario 1

- [X] T017 [P] [US1] Implementar el selector de objetivo 15/30 y la vista de inicio de partida en `src/components/GameSetup.jsx`
- [X] T018 [P] [US1] Implementar puntaje numérico, malas/buenas, total y proyección accesible de fósforos en `src/components/TeamScore.jsx`
- [X] T019 [P] [US1] Implementar controles etiquetados de suma rápida, suma personalizada, resta rápida y resta personalizada en `src/components/ScoreActions.jsx`
- [X] T020 [US1] Implementar la composición responsive del marcador de los dos equipos en `src/components/Scoreboard.jsx`
- [X] T021 [US1] Conectar el inicio de partida y las operaciones de puntuación con las funciones puras del dominio y la persistencia automática en `src/hooks/useMatch.js`
- [X] T022 [US1] Componer los estados de configuración y marcador con mensajes breves de validación/error en `src/App.jsx`
- [X] T023 [US1] Completar el diseño responsive mobile first, el comportamiento sin desplazamiento horizontal y los estados visuales accesibles en `src/styles/app.css`

**Punto de control**: La historia de usuario 1 es utilizable y comprobable de forma independiente como MVP.

---

## Fase 4: Historia de usuario 2 - Corregir errores y recuperar la partida (Prioridad: P1)

**Objetivo**: Deshacer múltiples movimientos válidos, incluidos los que causaron una victoria, y recuperar el estado activo completo después de recargar.

**Prueba independiente**: Registrar una secuencia hasta 21-10 → 30-10, deshacer hasta 21-10, continuar puntuando, recargar una partida activa y verificar que el puntaje, el estado del ganador y la disponibilidad de deshacer sean idénticos.

### Pruebas de la historia de usuario 2

- [X] T024 [P] [US2] Agregar pruebas de la pila de instantáneas para múltiples deshacer entre estados activos y finalizados en `src/test/domain/match.test.js`
- [X] T025 [P] [US2] Agregar pruebas de recuperación de persistencia para partidas activas y finalizadas con historial de deshacer en `src/test/persistence/recovery.test.js`
- [X] T026 [P] [US2] Agregar pruebas de componentes para disponibilidad de deshacer, historial vacío y flujo crítico de recuperación 30-10 en `src/test/components/undo.test.jsx`

### Implementación de la historia de usuario 2

- [X] T027 [US2] Implementar creación de instantáneas para movimientos válidos, restauración mediante deshacer y reversión del estado finalizado en `src/domain/match.js`
- [X] T028 [US2] Persistir instantáneas, historial de movimientos, estado del ganador y fechas seguras para recuperación después de cada operación válida en `src/hooks/useMatch.js`
- [X] T029 [US2] Implementar el control visible de deshacer y el mensaje para historial vacío en `src/components/Scoreboard.jsx`
- [X] T030 [US2] Restaurar y validar la partida activa guardada durante el inicio de la aplicación en `src/hooks/useMatch.js` y `src/App.jsx`
- [X] T031 [US2] Garantizar que las partidas finalizadas rechacen sumas, pero permitan correcciones válidas que las devuelvan al estado activo en `src/domain/scoring.js` y `src/domain/match.js`

**Punto de control**: Las historias de usuario 1 y 2 funcionan de forma independiente; recargar y deshacer conservan el estado completo.

---

## Fase 5: Historia de usuario 3 - Finalizar y comenzar otra partida (Prioridad: P2)

**Objetivo**: Identificar al ganador, exigir confirmación explícita antes de iniciar una nueva partida y conservar resúmenes concisos de partidas finalizadas.

**Prueba independiente**: Finalizar una partida, verificar el ganador y el puntaje final, cancelar una confirmación de nueva partida sin cambios, confirmarla y verificar que el resultado anterior siga disponible después de tres partidas nuevas.

### Pruebas de la historia de usuario 3

- [X] T032 [P] [US3] Agregar pruebas para resúmenes inmutables de resultados previos y transiciones de nueva partida en `src/test/domain/matches.test.js`
- [X] T033 [P] [US3] Agregar pruebas de componentes para mensajes del ganador, cancelación/confirmación y resúmenes de resultados previos en `src/test/components/match-result.test.jsx`

### Implementación de la historia de usuario 3

- [X] T034 [P] [US3] Implementar la creación de resúmenes inmutables de partidas finalizadas y una colección local acotada de resultados en `src/domain/matches.js`
- [X] T035 [P] [US3] Implementar la presentación del ganador y del puntaje final en `src/components/MatchResult.jsx`
- [X] T036 [P] [US3] Implementar la representación concisa de resultados previos con objetivo, ganador, puntaje y fecha legible en `src/components/PreviousResults.jsx`
- [X] T037 [US3] Agregar el flujo explícito de confirmar/cancelar y la transición de nueva partida que conserva resultados anteriores en `src/hooks/useMatch.js`
- [X] T038 [US3] Integrar ganador, confirmación de nueva partida y resultados previos en el flujo de la aplicación en `src/App.jsx`
- [X] T039 [US3] Garantizar que los resúmenes y mensajes de confirmación sean accesibles con teclado y toque en `src/styles/app.css` y `src/components/MatchResult.jsx`

**Punto de control**: Las tres historias de usuario son funcionales de forma independiente y conservan el historial local requerido.

---

## Fase 6: Pulido y aspectos transversales

**Propósito**: Validar la funcionalidad completa contra el contrato, la constitución y la guía rápida sin ampliar el alcance.

- [X] T040 [P] Agregar cobertura de componentes de extremo a extremo para el contrato de interfaz en `src/test/components/ui-contract.test.jsx`
- [X] T041 [P] Revisar HTML semántico, nombres accesibles, orden de foco, mensajes de validación anunciables y estados no dependientes del color en `src/components/` y `src/styles/app.css`
- [X] T042 [P] Revisar compatibilidad del esquema de almacenamiento y comportamiento de migración según `specs/001-anotador-truco/data-model.md` en `src/persistence/migrations.js`
- [X] T043 Ejecutar ESLint y resolver únicamente las infracciones introducidas por la funcionalidad en `eslint.config.js` y los archivos afectados de `src/`
- [X] T044 Ejecutar Vitest y los escenarios manuales responsive/táctiles de `specs/001-anotador-truco/quickstart.md`
- [X] T045 Ejecutar la compilación de producción y verificar que la integración existente del manifiesto PWA y del service worker siga siendo compatible en `package.json`, `vite.config.js`, `public/manifest.webmanifest` y `public/service-worker.js`

## Dependencias y orden de ejecución

### Dependencias entre fases

- **Preparación (Fase 1)**: Sin dependencias; establece herramientas y directorios.
- **Fundamentos (Fase 2)**: Depende de Preparación y bloquea todas las historias de usuario.
- **Historia de usuario 1 (Fase 3)**: Depende de Fundamentos; entrega el MVP.
- **Historia de usuario 2 (Fase 4)**: Depende de Fundamentos e integra el estado de puntuación de US1; sus pruebas de dominio pueden comenzar una vez disponibles los fundamentos.
- **Historia de usuario 3 (Fase 5)**: Depende de Fundamentos y del ciclo de vida de partida de US1/US2 para la integración completa.
- **Pulido (Fase 6)**: Depende de que se hayan implementado las historias de usuario deseadas.

### Dependencias entre historias de usuario

- **US1 (P1)**: Puede comenzar después de la Fase 2; no depende de otra historia.
- **US2 (P1)**: El trabajo de dominio/persistencia puede comenzar después de la Fase 2; la integración de interfaz depende del estado de marcador de US1.
- **US3 (P2)**: Los módulos de resumen y resultado pueden comenzar después de la Fase 2; la integración final de la aplicación depende del ciclo de vida entregado por US1 y US2.

### Oportunidades de paralelización

- T003–T005 pueden ejecutarse en paralelo después de T001.
- T007–T009, T011 y T013 pueden ejecutarse en paralelo cuando esté disponible la estructura compartida.
- Dentro de US1, T014–T016 y T017–T019 pueden ejecutarse en paralelo cuando trabajen sobre archivos separados.
- Dentro de US2, T024–T026 pueden ejecutarse en paralelo; T027 y T029 pueden avanzar en paralelo antes de integrar el hook.
- Dentro de US3, T032–T036 pueden ejecutarse en paralelo antes de integrar T037–T039.
- T040–T042 pueden ejecutarse en paralelo durante el pulido.

## Ejemplo de paralelización: historia de usuario 1

```text
Tarea T014: Agregar pruebas del dominio de puntuación en src/test/domain/scoring.test.js
Tarea T015: Agregar pruebas de interacción del marcador en src/test/components/scoreboard.test.jsx
Tarea T016: Agregar pruebas de proyección de fósforos en src/test/components/team-score.test.jsx
Tarea T017: Implementar GameSetup en src/components/GameSetup.jsx
Tarea T018: Implementar TeamScore en src/components/TeamScore.jsx
Tarea T019: Implementar ScoreActions en src/components/ScoreActions.jsx
```

## Ejemplo de paralelización: historia de usuario 2

```text
Tarea T024: Agregar pruebas de instantáneas en src/test/domain/match.test.js
Tarea T025: Agregar pruebas de recuperación en src/test/persistence/recovery.test.js
Tarea T026: Agregar pruebas del componente de deshacer en src/test/components/undo.test.jsx
Tarea T027: Implementar instantáneas y deshacer de partidas en src/domain/match.js
Tarea T029: Implementar el control de deshacer en src/components/Scoreboard.jsx
```

## Ejemplo de paralelización: historia de usuario 3

```text
Tarea T032: Agregar pruebas de dominio de resultados previos en src/test/domain/matches.test.js
Tarea T033: Agregar pruebas de componentes del flujo de resultados en src/test/components/match-result.test.jsx
Tarea T034: Implementar resúmenes de resultados previos en src/domain/matches.js
Tarea T035: Implementar la presentación del ganador en src/components/MatchResult.jsx
Tarea T036: Implementar la presentación de resultados previos en src/components/PreviousResults.jsx
```

## Estrategia de implementación

### Primero el MVP (solo historia de usuario 1)

1. Completar las Fases 1 y 2.
2. Completar la Fase 3: Historia de usuario 1.
3. Ejecutar las pruebas de dominio/componentes y los escenarios manuales de 15/30.
4. Detenerse y validar el MVP antes de agregar recuperación mediante deshacer o historial de partidas anteriores.

### Entrega incremental

1. Preparación + Fundamentos → límite de dominio y persistencia comprobable.
2. US1 → MVP de marcador funcional.
3. US2 → puntuación reversible y segura ante recargas.
4. US3 → ciclo de vida del ganador y resultados previos.
5. Pulido → verificación de accesibilidad, responsive, migración, lint, pruebas y compilación.

## Criterios de finalización

- Cada tarea usa el formato de lista requerido `- [ ] T###`.
- Cada tarea de historia de usuario incluye exactamente una etiqueta `[US#]`.
- `[P]` aparece únicamente en tareas pensadas para ejecutarse de forma independiente sobre archivos separados.
- Cada tarea nombra una ruta de archivo accionable del repositorio.
- Los puntos de control de cada historia se pueden probar de forma independiente contra sus escenarios de aceptación correspondientes.
