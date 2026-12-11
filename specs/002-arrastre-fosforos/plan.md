# Plan de implementación: Arrastre interactivo de fósforos

**Rama**: `002-arrastre-fosforos` | **Fecha**: 2026-12-11 | **Especificación**: [spec.md](./spec.md)

**Entrada**: Especificación en `specs/002-arrastre-fosforos/spec.md`

## Resumen

Agregar una bandeja inferior de fósforos arrastrables como segunda vía para sumar un punto a Nosotros o Ellos. La interacción será un componente de presentación con Pointer Events y estado temporal de arrastre; al soltar en una zona válida invocará el callback existente de puntuación (`suma`, `1`). La lógica de dominio seguirá resolviendo límites, ganador, agrupación de cinco segundos, deshacer y persistencia, por lo que no se agrega un formato de datos ni una dependencia nueva.

## Contexto técnico

**Lenguaje/versión**: JavaScript ES6+ con React 19 y módulos ES.

**Dependencias principales**: React, React DOM, Vite y APIs nativas del navegador. No se agregan dependencias.

**Almacenamiento**: LocalStorage mediante `src/persistence/storage.js` y migraciones existentes. No se persiste estado efímero del arrastre.

**Pruebas**: Vitest, React Testing Library, jsdom y ESLint.

**Plataforma objetivo**: PWA web mobile-first; iPhone y otros dispositivos táctiles, además de navegadores de escritorio con mouse.

**Tipo de proyecto**: Aplicación web/PWA frontend offline-first.

**Objetivos de rendimiento**: El movimiento visual debe seguir el puntero sin trabajo perceptible; un depósito válido debe reflejarse en el marcador en la siguiente actualización de interfaz.

**Restricciones**: Pointer Events; evitar desplazamiento de la página durante el arrastre; conservar estética y controles; no superar objetivo ni modificar partidas finalizadas; solución simple y sin dependencias externas.

**Alcance**: Bandeja de hasta 30 oportunidades visuales por partida, dos zonas de depósito, estados de arrastre válido/inválido y pruebas de flujo mixto.

## Verificación de la constitución

*GATE: debe pasar antes de investigación y volver a evaluarse después del diseño.*

- **Simplicidad y facilidad de uso**: PASS. Se agrega una sola interacción y se reutiliza la acción de puntuación.
- **Mobile First y compatibilidad multiplataforma**: PASS. Pointer Events cubren toque y mouse; `touch-action` evita desplazamiento accidental.
- **Offline First**: PASS. No se incorpora red ni dependencia externa.
- **Persistencia y reversibilidad**: PASS. El depósito usa `applyMove`, por lo que entra en turno, LocalStorage y deshacer existentes.
- **Arquitectura modular**: PASS. El estado efímero queda en el componente de interacción; las reglas permanecen en dominio y hook.
- **Calidad verificable**: PASS condicionado a pruebas de depósitos válidos, inválidos, límites y partidas finalizadas.
- **Tecnologías acotadas al MVP**: PASS. Se usan React, JavaScript, CSS y APIs del navegador.
- **Accesibilidad**: PASS condicionado a mantener botones, nombres accesibles, foco visible e indicación que no dependa sólo del color.
- **PWA gratuita y Git**: PASS. No se altera distribución ni almacenamiento fuera de lo existente.
- **SDD y evitar sobreingeniería**: PASS. No se añade modelo persistente ni librería de drag-and-drop.

No se identifican violaciones que requieran complejidad adicional.

## Investigación y decisiones

La investigación se documenta en [research.md](./research.md). Las decisiones son:

1. Usar Pointer Events sobre un único fósforo con captura del puntero durante el arrastre.
2. Determinar el equipo receptor mediante las zonas del marcador, sin duplicar reglas de negocio.
3. Confirmar el punto únicamente en `pointerup` dentro de una zona válida; `pointermove` sólo actualiza la previsualización.
4. Llamar a `onScore(team, 'suma', 1)` y dejar agrupación, validación, persistencia y deshacer al sistema existente.

## Diseño de datos y contratos

- [data-model.md](./data-model.md) describe el estado efímero y por qué no hay cambios persistidos.
- [contracts/ui.md](./contracts/ui.md) define el contrato observable de bandeja, zonas y estados accesibles.
- [quickstart.md](./quickstart.md) contiene la validación ejecutable del flujo táctil/mouse y de regresión.

## Estructura del proyecto

### Documentación de esta feature

```text
specs/002-arrastre-fosforos/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── ui.md
└── tasks.md                 # Lo generará $speckit-tasks
```

### Código fuente

```text
src/
├── App.jsx
├── components/
│   ├── Scoreboard.jsx              # Conecta bandeja y zonas de equipo
│   ├── TeamScore.jsx               # Expone cada tarjeta como zona de depósito
│   └── MatchstickTray.jsx          # Nuevo: Pointer Events y estado efímero
├── hooks/useMatch.js               # Se reutiliza score sin cambiar reglas
├── domain/match.js                 # Se reutiliza applyMove/undo y turnos
├── persistence/storage.js          # Se reutiliza sin cambiar formato
├── styles/app.css                  # Estilos de bandeja, feedback y touch-action
└── test/
    ├── components/matchstick-tray.test.jsx
    ├── components/scoreboard.test.jsx
    └── domain/match.test.js
```

**Decisión de estructura**: Mantener la aplicación frontend actual. El nuevo componente encapsula interacción y presentación; `Scoreboard` y `TeamScore` sólo coordinan zonas y callback existente.

## Secuencia de implementación

1. Crear `MatchstickTray` con un fósforo disponible por punto pendiente, estados de arrastre y handlers `pointerdown`, `pointermove`, `pointerup` y cancelación.
2. Capturar el puntero al iniciar y aplicar `touch-action: none` sólo al área de interacción.
3. Medir las dos zonas durante el movimiento y aplicar feedback visual que no dependa sólo del color.
4. En `pointerup`, si la partida está activa y el destino es válido, invocar `onScore(team, 'suma', 1)`; si no, cancelar y devolver visualmente el fósforo.
5. Exponer en `TeamScore` una zona estable, conservar `ScoreActions` y mantener botones sin cambios funcionales.
6. Integrar la bandeja en `Scoreboard` en el espacio inferior y bloquearla claramente al finalizar.
7. Ajustar CSS responsive, foco, feedback y prevención de desplazamiento horizontal.
8. Agregar pruebas de componentes y regresión para ambos equipos, arrastre inválido, cancelación, límites, finalización, mezcla con botones y agrupación de cinco segundos.

## Verificación posterior al diseño

- **Constitución**: PASS; el diseño mantiene todos los gates anteriores.
- **Sin aclaraciones pendientes**: PASS; decisiones de interacción, persistencia y alcance están fijadas.
- **Compatibilidad con feature 001**: PASS; `applyMove`, `useMatch`, `storage` y botones se reutilizan sin duplicar lógica.
