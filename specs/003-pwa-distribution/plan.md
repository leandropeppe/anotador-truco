# Implementation Plan: PWA y distribución de Anotador Truco

**Branch**: `003-pwa-distribution` | **Date**: 2026-12-11 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/003-pwa-distribution/spec.md`

## Summary

Convertir la aplicación React/Vite existente en una PWA instalable y distribuible bajo `/anotador-truco/`, sin modificar la experiencia del anotador. Se añadirá la identidad instalable, un paquete offline con cachés versionadas y actualización segura, registro del Service Worker solo en compilaciones de producción, iconos PNG, ajustes de área segura, validaciones automatizadas y un flujo de GitHub Actions con despliegue manual desde `main`.

La persistencia actual en LocalStorage seguirá siendo la fuente de verdad. La actualización de recursos será independiente del estado de partida: una instalación o cambio de caché no reemplazará ni reinicializará el marcador, los últimos cinco turnos ni el historial.

## Technical Context

**Language/Version**: JavaScript ES6+ y JSX, Node.js compatible con el proyecto actual

**Primary Dependencies**: React 19, React DOM, Vite 8, Vitest 5, React Testing Library, ESLint 10; sin dependencias nuevas previstas

**Storage**: LocalStorage existente para el estado de partida; Cache Storage del navegador únicamente para recursos de la PWA

**Testing**: Vitest con jsdom y React Testing Library; ESLint; validación de compilación de Vite; pruebas manuales de instalación, offline, actualización y área segura

**Target Platform**: Safari en iPhone compatible, navegadores instalables de Android, navegadores de escritorio y GitHub Pages bajo `/anotador-truco/`

**Project Type**: Aplicación web frontend instalable (PWA), sin backend

**Performance Goals**: La aplicación ya cargada debe abrir offline con el shell de la aplicación y permitir las acciones principales sin depender de red; la actualización debe evitar una pantalla parcialmente mezclada entre versiones

**Constraints**: Mantener React, JavaScript y Vite; no usar TypeScript, backend, base de datos externa, publicidad ni servicios pagos; no registrar Service Worker durante `npm run dev`; conservar datos locales; no publicar automáticamente

**Scale/Scope**: Una aplicación, un shell offline, tres tamaños de icono requeridos, una ruta pública `/anotador-truco/`, dos flujos de GitHub Actions y las pruebas asociadas a la infraestructura PWA

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle / gate | Status | Evidence in this plan |
|---|---|---|
| I. Simplicidad y facilidad de uso | PASS | Se conserva la interfaz; solo se agregan identidad instalable, offline y actualizaciones necesarias. |
| II. Mobile First y multiplataforma | PASS | Se prueban iPhone, Android y navegador normal; se contemplan áreas seguras y controles existentes. |
| III. Offline First | PASS | Se precarga el shell y se documentan escenarios offline después de la primera carga correcta. |
| IV. Persistencia automática y reversibilidad | PASS | Cache Storage queda separada de LocalStorage; no se cambia el modelo de datos y se conserva rollback de recursos. |
| V. Arquitectura modular | PASS | Registro PWA, Service Worker, manifest y pruebas se separan del dominio y de la persistencia de partidas. |
| VI. Calidad verificable | PASS | Se mantienen Vitest, RTL y ESLint; se agregan pruebas de manifest, registro condicional y Service Worker. |
| VII. Tecnologías acotadas al MVP | PASS | Se usan APIs nativas del navegador y la configuración actual; no se incorpora dependencia adicional. |
| VIII. Accesibilidad e interacción inclusiva | PASS | No se rediseñan controles; se verifica viewport seguro y se conservan nombres/foco existentes. |
| IX. Distribución gratuita como PWA | PASS | Manifest, Service Worker, iconos y GitHub Pages quedan alineados con el alcance `/anotador-truco/`. |
| X. Desarrollo guiado por especificaciones y Git | PASS | Este plan referencia la especificación y define pruebas y artefactos trazables. |
| XI. Evitar sobreingeniería | PASS | Se evita un plugin PWA o una capa de actualización adicional; se implementan piezas nativas pequeñas. |

**Gate result**: PASS. No hay violaciones que requieran Complexity Tracking.

## Project Structure

### Documentation (this feature)

```text
specs/003-pwa-distribution/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── pwa-contract.md
└── checklists/
    └── requirements.md
```

### Source Code (repository root)

```text
public/
├── apple-touch-icon.png
├── icon-192.png
├── icon-512.png
├── manifest.webmanifest
└── sw.js

src/
├── pwa/
│   ├── registerServiceWorker.js
│   └── pwaConfig.js
├── test/
│   └── pwa/
│       ├── manifest.test.js
│       ├── registration.test.js
│       └── service-worker.test.js
└── ...existing application modules...

.github/workflows/
├── quality.yml
└── deploy-pages.yml

index.html
vite.config.js
README.md
package.json
```

**Structure Decision**: Se mantiene el proyecto frontend único existente. Los archivos públicos necesarios para instalación y offline viven en `public/`; la lógica mínima de registro y configuración vive en `src/pwa/`; las pruebas nuevas quedan separadas bajo `src/test/pwa/`. GitHub Actions se divide entre validación automática y despliegue manual para no publicar por cada push.

## Complexity Tracking

No hay violaciones constitucionales ni complejidad adicional que justificar.

## Phase 0: Research & Decisions

Los detalles y decisiones resueltas están en [research.md](./research.md). En resumen: APIs nativas del navegador, cachés con nombre de versión, precarga del shell generado por Vite, actualización controlada y `base` de Vite fijada para `/anotador-truco/` en producción.

## Phase 1: Design & Contracts

- [data-model.md](./data-model.md) define los recursos versionados, el estado local que no se debe tocar y el flujo de actualización.
- [contracts/pwa-contract.md](./contracts/pwa-contract.md) define las expectativas observables del manifest, registro, Service Worker y workflows.
- [quickstart.md](./quickstart.md) define la validación reproducible de calidad, ruta, instalación, offline, actualización y preservación de datos.

**Post-design Constitution Check**: PASS. El diseño no introduce backend, dependencias nuevas, cambios al modelo de partidas ni publicación automática; mantiene separación entre recursos cacheados y datos de usuario.
