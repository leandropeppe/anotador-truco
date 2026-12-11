# Tareas: PWA y distribución de Anotador Truco

**Entrada**: Documentos de diseño de `specs/003-pwa-distribution/`

**Prerequisitos**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/pwa-contract.md` y `quickstart.md`

**Organización**: Las tareas están agrupadas por historia de usuario para permitir implementación y validación independientes.

## Formato

Cada tarea usa el formato obligatorio `- [ ] [ID] [P?] [Historia?] Descripción con ruta de archivo`.

- `[P]` indica que puede ejecutarse en paralelo con otras tareas del mismo bloque.
- `[USn]` identifica la historia de usuario a la que pertenece.
- Todas las tareas incluyen una ruta concreta del repositorio.

## Fase 1: Preparación compartida

**Propósito**: Preparar la estructura mínima para la infraestructura PWA y la validación automatizada.

- [ ] T001 Crear la estructura `src/pwa/`, `src/test/pwa/`, `.github/workflows/` y `public/` descrita en `specs/003-pwa-distribution/plan.md`.
- [ ] T002 [P] Establecer la versión pública inicial `1.0.0` y la constante de versión de caché en `src/pwa/pwaConfig.js`.
- [ ] T003 [P] Configurar la base pública de producción `/anotador-truco/` y conservar el funcionamiento local de desarrollo en `vite.config.js`.
- [ ] T004 [P] Actualizar la versión de aplicación a `1.0.0` y conservar los scripts existentes de desarrollo, prueba, lint y compilación en `package.json`.
- [ ] T005 [P] Documentar en `README.md` el objetivo de la PWA, instalación, uso offline, actualización y distribución gratuita en español.

---

## Fase 2: Fundamentos bloqueantes

**Propósito**: Implementar los contratos compartidos que deben existir antes de completar cualquier historia de usuario.

**⚠️ CRÍTICO**: Esta fase debe terminar antes de cerrar cualquiera de las historias.

- [ ] T006 [P] Crear el icono original de fondo verde oscuro con cinco fósforos formando un cuadrado y su diagonal, y exportarlo como `public/icon-192.png`, `public/icon-512.png` y `public/apple-touch-icon.png`.
- [ ] T007 [P] Crear el Web App Manifest con nombre, modo standalone, alcance, ruta inicial, colores e iconos requeridos en `public/manifest.webmanifest`.
- [ ] T008 [P] Agregar en `index.html` los metadatos del manifest, el Apple Touch Icon, la etiqueta de viewport compatible con áreas seguras y el título `Anotador Truco`.
- [ ] T009 Crear las funciones de configuración de ruta pública, nombre de caché y recursos base en `src/pwa/pwaConfig.js`.
- [ ] T010 Crear el esqueleto del Service Worker con instalación, activación y gestión de cachés versionadas en `public/sw.js`.
- [ ] T011 Crear el módulo de registro condicional del Service Worker en `src/pwa/registerServiceWorker.js`, sin registrarlo en modo desarrollo y sin bloquear el arranque si el navegador no lo admite.
- [ ] T012 Integrar el registro de producción después del arranque de React en `src/main.jsx` sin modificar la estructura de componentes existente.
- [ ] T013 [P] Crear pruebas de manifest, iconos, rutas públicas y metadatos de `index.html` en `src/test/pwa/manifest.test.js`.
- [ ] T014 [P] Crear pruebas del registro condicional para desarrollo, producción y navegador sin soporte en `src/test/pwa/registration.test.js`.
- [ ] T015 [P] Crear pruebas del contrato de caché, instalación, activación y preservación de LocalStorage en `src/test/pwa/service-worker.test.js`.

**Punto de control**: Manifest, iconos, registro condicional y Service Worker tienen contratos comprobables; las historias pueden completarse de forma incremental.

---

## Fase 3: Historia de usuario 1 - Instalar y usar el anotador como aplicación (Prioridad: P1) 🎯 MVP

**Objetivo**: Permitir la instalación compatible en iPhone y Android y la apertura en modo standalone sin modificar el diseño ni las funciones del anotador.

**Prueba independiente**: Servir una compilación bajo `/anotador-truco/`, instalarla desde Safari en iPhone y desde un navegador Android compatible, abrirla desde el icono y registrar una puntuación.

### Pruebas de la historia de usuario 1

- [ ] T016 [P] [US1] Añadir una prueba de aceptación del nombre, modo standalone, alcance e iconos del manifest en `src/test/pwa/manifest.test.js`.
- [ ] T017 [P] [US1] Añadir una prueba de compilación que confirme que las rutas de `dist/` funcionan bajo `/anotador-truco/` en `src/test/pwa/deployment-path.test.js`.
- [ ] T018 [P] [US1] Añadir una prueba visual o de contrato para viewport, áreas seguras y ausencia de cambios estructurales en `src/test/components/ui-contract.test.jsx`.

### Implementación de la historia de usuario 1

- [ ] T019 [US1] Ajustar `vite.config.js` para que producción genere referencias relativas a la base `/anotador-truco/` y desarrollo conserve rutas funcionales.
- [ ] T020 [US1] Completar los metadatos instalables y de Apple en `index.html` sin cambiar la composición visual de `src/App.jsx`.
- [ ] T021 [US1] Ajustar los estilos de áreas seguras con variables de entorno seguro en `src/styles/app.css`, preservando espaciados y controles existentes.
- [ ] T022 [US1] Verificar que el nombre, iconos y alcance de `public/manifest.webmanifest` coinciden con el contrato de `specs/003-pwa-distribution/contracts/pwa-contract.md`.
- [ ] T023 [US1] Ejecutar `npm run build` y corregir únicamente referencias de recursos que impidan la instalación o la apertura bajo `/anotador-truco/`.

**Punto de control**: La aplicación puede instalarse en los navegadores objetivo, abre en modo standalone y sigue siendo utilizable como sitio web normal.

---

## Fase 4: Historia de usuario 2 - Continuar la partida sin conexión (Prioridad: P1)

**Objetivo**: Permitir que el anotador abra y funcione offline después de una primera carga correcta.

**Prueba independiente**: Cargar la aplicación con conexión, desconectar la red, recargar y consultar, modificar y deshacer el marcador, además de consultar el historial.

### Pruebas de la historia de usuario 2

- [ ] T024 [P] [US2] Añadir pruebas de precarga del shell y fallback de navegación offline en `src/test/pwa/service-worker.test.js`.
- [ ] T025 [P] [US2] Añadir una prueba de integración que verifique la recuperación de marcador e historial sin red en `src/test/persistence/offline-recovery.test.js`.
- [ ] T026 [P] [US2] Añadir una prueba que confirme que el registro de Service Worker no ocurre con `npm run dev` en `src/test/pwa/registration.test.js`.

### Implementación de la historia de usuario 2

- [ ] T027 [US2] Definir en `public/sw.js` la lista de recursos esenciales generada por la compilación y su precarga en una caché versionada.
- [ ] T028 [US2] Implementar en `public/sw.js` la respuesta offline para navegación y recursos estáticos sin interceptar ni modificar el almacenamiento de partidas.
- [ ] T029 [US2] Implementar el manejo de fallos de red y ausencia de caché inicial en `public/sw.js` sin presentar datos inventados.
- [ ] T030 [US2] Verificar que `src/persistence/storage.js` y `src/persistence/migrations.js` continúan siendo la fuente de verdad y conservan las operaciones offline.
- [ ] T031 [US2] Integrar el estado de disponibilidad offline en la documentación de `README.md` y en `specs/003-pwa-distribution/quickstart.md`.

**Punto de control**: Después de la primera carga correcta, consultar, registrar, deshacer y revisar historial funcionan sin conexión.

---

## Fase 5: Historia de usuario 3 - Actualizar sin perder datos (Prioridad: P1)

**Objetivo**: Actualizar recursos de forma coherente y conservar marcador, últimos cinco turnos e historial.

**Prueba independiente**: Crear datos locales, instalar una segunda versión, completar una actualización con conexión y verificar los mismos datos online y offline; repetir con una actualización fallida.

### Pruebas de la historia de usuario 3

- [ ] T032 [P] [US3] Añadir una prueba de actualización atómica entre dos nombres de caché y eliminación segura de cachés antiguas en `src/test/pwa/service-worker.test.js`.
- [ ] T033 [P] [US3] Añadir una prueba de que la activación de una nueva caché no modifica LocalStorage en `src/test/pwa/service-worker.test.js`.
- [ ] T034 [P] [US3] Añadir una prueba de recuperación del marcador, cinco turnos e historial después de una actualización en `src/test/persistence/recovery.test.js`.

### Implementación de la historia de usuario 3

- [ ] T035 [US3] Implementar en `public/sw.js` la instalación completa de una nueva caché antes de activarla y conservar la caché anterior ante cualquier fallo.
- [ ] T036 [US3] Implementar en `public/sw.js` la activación controlada, limpieza exclusiva de cachés administradas y preservación de LocalStorage.
- [ ] T037 [US3] Implementar en `src/pwa/registerServiceWorker.js` la comprobación de actualización al inicio o al recuperar el foco sin interrumpir una partida activa.
- [ ] T038 [US3] Implementar en `src/pwa/registerServiceWorker.js` la coordinación de recarga o toma de control para evitar mezclar recursos de dos versiones.
- [ ] T039 [US3] Revisar `src/persistence/migrations.js` y agregar únicamente la migración necesaria para mantener compatibilidad del estado existente durante v1.0.0.
- [ ] T040 [US3] Documentar el comportamiento de actualización, rollback y preservación de datos en `README.md`.

**Punto de control**: Una actualización correcta reemplaza recursos de forma coherente y una actualización fallida mantiene la versión anterior y todos los datos locales.

---

## Fase 6: Historia de usuario 4 - Distribuir una versión gratuita preparada (Prioridad: P2)

**Objetivo**: Validar y desplegar manualmente desde `main` en GitHub Pages sin publicar automáticamente por cada cambio.

**Prueba independiente**: Ejecutar calidad en una rama, comprobar que el despliegue no se dispara por push y ejecutarlo manualmente desde `main` para verificar `/anotador-truco/`.

### Pruebas de la historia de usuario 4

- [ ] T041 [P] [US4] Crear una prueba de contrato que verifique la presencia de pruebas, lint y compilación en `.github/workflows/quality.yml`.
- [ ] T042 [P] [US4] Crear una prueba de contrato que verifique disparo manual, restricción a `main` y ausencia de disparo por push en `.github/workflows/deploy-pages.yml`.
- [ ] T043 [P] [US4] Añadir una comprobación de artefactos esperados de GitHub Pages en `src/test/pwa/deployment-path.test.js`.

### Implementación de la historia de usuario 4

- [ ] T044 [US4] Crear el workflow de calidad para instalar dependencias, ejecutar `npm test`, `npm run lint` y `npm run build` en `.github/workflows/quality.yml`.
- [ ] T045 [US4] Crear el workflow de despliegue manual desde `main`, con generación del artefacto y publicación en GitHub Pages, en `.github/workflows/deploy-pages.yml`.
- [ ] T046 [US4] Configurar en `.github/workflows/deploy-pages.yml` permisos, artefacto y entorno de Pages sin agregar un disparador automático por push.
- [ ] T047 [US4] Actualizar `README.md` con los pasos de validación y ejecución manual del despliegue, sin afirmar que la publicación es automática.
- [ ] T048 [US4] Validar que la compilación incluye `manifest.webmanifest`, los tres PNG, `sw.js` y referencias correctas bajo `/anotador-truco/` en `vite.config.js` y `public/`.

**Punto de control**: La calidad se ejecuta automáticamente, el despliegue se puede iniciar manualmente desde `main` y no se publica por un push ordinario.

---

## Fase 7: Pulido y preocupaciones transversales

**Propósito**: Ejecutar la verificación completa y cerrar documentación, regresiones y trazabilidad.

- [ ] T049 [P] Ejecutar la suite completa de Vitest y corregir regresiones sin modificar reglas de negocio en `src/test/`.
- [ ] T050 [P] Ejecutar ESLint y corregir errores introducidos por la infraestructura PWA en `src/`, `vite.config.js` y `.github/`.
- [ ] T051 [P] Revisar que el registro, el Service Worker y el manifest no introduzcan cambios visuales intencionales en `src/App.jsx` y `src/styles/app.css`.
- [ ] T052 Ejecutar todos los escenarios de `specs/003-pwa-distribution/quickstart.md` en navegador de escritorio, Safari en iPhone y navegador Android compatible.
- [ ] T053 Revisar la compatibilidad de estado y migraciones con los datos existentes en `src/persistence/migrations.js` y `src/test/persistence/recovery.test.js`.
- [ ] T054 Actualizar `specs/003-pwa-distribution/checklists/requirements.md` con la evidencia final de validación de requisitos.
- [ ] T055 Ejecutar la comprobación final de `npm test`, `npm run lint` y `npm run build`, y registrar los resultados en `README.md` si corresponde.

---

## Dependencias y orden de ejecución

### Dependencias entre fases

- **Fase 1 (Preparación)**: No depende de otras fases.
- **Fase 2 (Fundamentos)**: Depende de T001; bloquea el cierre de todas las historias.
- **Fase 3 (US1)**: Depende de T006–T015; es el MVP inicial.
- **Fase 4 (US2)**: Depende de T010–T015 y puede comenzar después de los fundamentos; reutiliza el Service Worker de la Fase 2.
- **Fase 5 (US3)**: Depende de T027–T030 y de la persistencia existente; completa la actualización segura.
- **Fase 6 (US4)**: Depende de T003, T007, T010 y de que la compilación de producción sea válida.
- **Fase 7 (Pulido)**: Depende de las historias que se decida entregar.

### Orden de historias

- **US1 (P1)**: Puede iniciarse tras los fundamentos y entrega el MVP instalable.
- **US2 (P1)**: Puede ejecutarse en paralelo con US1 desde los fundamentos; depende del shell y del Service Worker.
- **US3 (P1)**: Puede ejecutarse en paralelo con US1 y US2 después de definir la caché; requiere validar persistencia y actualización conjuntamente.
- **US4 (P2)**: Puede prepararse en paralelo, pero su validación final depende de una compilación PWA funcional.

### Dependencias internas por historia

- Dentro de cada historia, las pruebas se crean antes de la implementación cuando comparten el mismo contrato.
- La configuración pública precede al manifest, al Service Worker y a los workflows.
- El Service Worker base precede a offline y actualización.
- La actualización no puede cerrar la historia hasta confirmar que LocalStorage no se modifica.

## Oportunidades de ejecución en paralelo

### Preparación y fundamentos

```text
T002 pwaConfig.js       || T003 vite.config.js       || T004 package.json || T005 README.md
T006 iconos             || T007 manifest             || T008 index.html
T013 pruebas manifest  || T014 pruebas registro      || T015 pruebas SW
```

### Historia US1

```text
T016 manifest.test.js || T017 deployment-path.test.js || T018 ui-contract.test.jsx
```

### Historia US2

```text
T024 service-worker.test.js || T025 offline-recovery.test.js || T026 registration.test.js
```

### Historia US3

```text
T032 actualización SW || T033 LocalStorage SW || T034 recuperación persistencia
```

### Historia US4

```text
T041 quality.yml contract || T042 deploy-pages.yml contract || T043 artifact paths
```

## Estrategia de implementación

### MVP primero: instalación y apertura standalone

1. Completar las Fases 1 y 2.
2. Completar la Fase 3 (US1).
3. Ejecutar su prueba independiente en compilación bajo `/anotador-truco/`.
4. Detenerse para validar instalación en iPhone y Android antes de continuar.

### Entrega incremental

1. Agregar US2 y validar offline.
2. Agregar US3 y validar actualización, rollback y persistencia.
3. Agregar US4 y validar Actions y despliegue manual.
4. Ejecutar la Fase 7 antes de considerar v1.0.0 lista.

### Estrategia de equipo

Después de la Fase 2:

- Una persona puede trabajar en US1 y `index.html`/CSS.
- Otra puede trabajar en US2 y `public/sw.js`.
- Otra puede trabajar en US3 y las pruebas de recuperación.
- La configuración de Actions de US4 puede desarrollarse en paralelo, respetando T003 y la compilación válida.

## Criterios de completitud

- Cada tarea tiene casilla, ID secuencial, etiquetas correctas y ruta de archivo.
- Las cuatro historias tienen objetivo, prueba independiente, pruebas y punto de control.
- No se agregan backend, publicidad, cuentas, sincronización ni dependencias de pago.
- La publicación queda manual y limitada a `main`.
