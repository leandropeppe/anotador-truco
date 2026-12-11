# Plan de implementación: Anotador principal de truco argentino

**Rama**: `001-anotador-truco` | **Fecha**: 2026-12-11 | **Especificación**: [spec.md](./spec.md)

**Entrada**: Especificación de funcionalidad de `specs/001-anotador-truco/spec.md`

## Resumen

Se construirá el flujo principal de anotación de una partida de truco argentino: configuración a 15 o 30 puntos, marcador para Nosotros y Ellos, fósforos agrupados de cinco, acciones de suma/resta, deshacer persistente, detección del ganador y nueva partida confirmada con conservación de resultados previos.

La solución se organizará en una lógica de dominio independiente de la interfaz, una capa de persistencia local y una interfaz React responsive. La lógica mantendrá un estado serializable de partida, movimientos reversibles y resultados previos; la interfaz lo presentará con controles táctiles y accesibles.

## Contexto técnico

**Lenguaje/Versión**: JavaScript ES6+ con React 19 y Vite 8, según la constitución y el proyecto existente

**Dependencias principales**: React, React DOM, Vite; Vitest, React Testing Library y ESLint deberán incorporarse/configurarse para cumplir la constitución

**Almacenamiento**: Persistencia local del navegador mediante LocalStorage, con formato versionado y migración segura si el formato cambia

**Pruebas**: Vitest para lógica y persistencia; React Testing Library para interacción y accesibilidad; ESLint para calidad estática

**Plataforma objetivo**: Navegadores modernos en iPhone como prioridad, además de Android y escritorio; uso normal sin conexión después de la carga inicial

**Tipo de proyecto**: Aplicación web frontend/PWA existente, sin backend ni sincronización entre dispositivos

**Objetivos de rendimiento**: Cada acción de anotación debe reflejarse visualmente de forma inmediata para el usuario; la carga de una partida guardada debe completarse sin una espera perceptible en un dispositivo móvil común

**Restricciones**: Mobile first, táctil, sin desplazamiento horizontal en pantallas pequeñas, accesible mediante teclado y tecnologías de asistencia, sin puntuaciones fuera de 0..objetivo, sin cálculo automático por canto/modalidad, sin arrastre de fósforos, sonidos, animaciones, estadísticas ni instalación PWA offline en esta funcionalidad

**Escala/Alcance**: Una partida activa y una colección local de resultados resumidos por dispositivo; dos equipos fijos; objetivos de 15 o 30; historial de deshacer limitado a los movimientos de la partida activa

## Comprobación de la constitución

*La comprobación debe aprobarse antes de la Fase 0 de investigación y repetirse después del diseño de la Fase 1.*

| Principle | Check | Result |
|-----------|-------|--------|
| I. Simplicidad y facilidad de uso | El flujo principal prioriza marcador visible y acciones directas de suma/resta. | PASS |
| II. Mobile First y compatibilidad multiplataforma | El contrato de UI prioriza iPhone, toque, teclado, mouse y tamaños pequeños. | PASS |
| III. Offline First | La partida activa y su persistencia no dependen de un backend; la instalación offline queda fuera de esta funcionalidad. | PASS |
| IV. Persistencia automática y reversibilidad | El modelo incluye guardado por cambio, movimientos deshacibles y resultados previos. | PASS |
| V. Arquitectura modular | Se separan dominio, persistencia y presentación; el dominio no depende del DOM ni del almacenamiento. | PASS |
| VI. Calidad verificable | Se planifican Vitest, React Testing Library, ESLint y escenarios críticos de persistencia. | PASS |
| VII. Tecnologías acotadas al MVP | Se mantienen React, JavaScript, Vite y almacenamiento local; no se agrega backend ni TypeScript. | PASS |
| VIII. Accesibilidad e interacción inclusiva | Se especifican nombres accesibles, foco visible, contraste y controles no dependientes del color o arrastre. | PASS |
| IX. Distribución gratuita como PWA | Esta funcionalidad no modifica la instalación PWA; el plan conserva compatibilidad con el alcance vigente. | PASS |
| X. SDD y Git | La implementación queda precedida por especificación, plan y tareas en la rama de la funcionalidad. | PASS |
| XI. Evitar sobreingeniería | Se evita backend, sincronización y un historial detallado; el modelo cubre solo el marcador necesario. | PASS |

No hay violaciones que requieran una excepción o una entrada en el seguimiento de complejidad.

## Estructura del proyecto

### Documentación de esta funcionalidad

```text
specs/001-anotador-truco/
├── plan.md              # Este plan
├── research.md          # Decisiones de diseño y alternativas
├── data-model.md        # Entidades, validaciones y transiciones
├── quickstart.md        # Guía de validación funcional y técnica
├── contracts/
│   └── ui.md            # Contrato de interacción de la interfaz
└── tasks.md             # Se generará con $speckit-tasks
```

### Código fuente (raíz del repositorio)

```text
src/
├── App.jsx                    # Composición de la vista principal
├── main.jsx                   # Entrada existente
├── components/
│   ├── GameSetup.jsx          # Selección de objetivo e inicio
│   ├── Scoreboard.jsx         # Marcador de ambos equipos
│   ├── TeamScore.jsx          # Puntaje, fósforos y controles por equipo
│   ├── ScoreActions.jsx       # Sumas, restas y cantidad personalizada
│   ├── MatchResult.jsx         # Estado ganador y nueva partida
│   └── PreviousResults.jsx     # Consulta resumida de resultados previos
├── domain/
│   ├── scoring.js             # Reglas puras de suma, resta y ganador
│   ├── match.js               # Creación y transiciones de partida
│   └── matches.js             # Gestión de resultados previos
├── persistence/
│   ├── storage.js             # Adaptador local de lectura/escritura
│   └── migrations.js          # Normalización/migración del formato guardado
├── hooks/
│   └── useMatch.js             # Orquestación de estado y persistencia
├── styles/
│   └── app.css                # Diseño responsive y mobile first
└── test/
    ├── domain/
    ├── persistence/
    └── components/
```

**Decisión de estructura**: Se adopta una aplicación frontend única con módulos internos por responsabilidad. `domain/` concentra las reglas comprobables sin navegador; `persistence/` abstrae el almacenamiento; `components/` y `hooks/` manejan la presentación e interacción. No se crea backend ni una segunda aplicación.

## Seguimiento de complejidad

No aplica: la arquitectura propuesta no introduce violaciones constitucionales ni capas que excedan el alcance.

## Comprobación de la constitución (posterior al diseño)

La reevaluación posterior a `research.md`, `data-model.md`, `contracts/ui.md` y
`quickstart.md` mantiene todas las comprobaciones en `PASS`:

- La lógica de puntuación queda aislada de la interfaz y de `LocalStorage`, en línea
  con Simplicidad, Arquitectura modular y Calidad verificable.
- El modelo serializable conserva partida activa, snapshots de deshacer y resultados
  previos sin introducir backend, cuentas, sincronización ni historial detallado.
- El contrato de UI mantiene enfoque mobile first, controles explícitos, accesibilidad
  y operación con toque, mouse, teclado y tecnologías de asistencia.
- La persistencia versionada y la guía de validación cubren recuperación, límites,
  finalización y uso sin conexión después de la carga inicial.
- No se agregaron dependencias, capas ni excepciones constitucionales; el diseño sigue
  siendo proporcional al MVP.

**Resultado final: PASS.** No quedan violaciones sin justificar ni decisiones marcadas
como `NEEDS CLARIFICATION` en los artefactos de planificación.
