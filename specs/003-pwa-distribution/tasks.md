# Tareas: PWA y distribuciÃ³n de Anotador Truco

**Entrada**: Documentos de diseÃ±o de `specs/003-pwa-distribution/`

**Prerequisitos**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/pwa-contract.md` y `quickstart.md`

**OrganizaciÃ³n**: Las tareas estÃ¡n agrupadas por historia de usuario para permitir implementaciÃ³n y validaciÃ³n independientes.

## Formato

Cada tarea usa el formato obligatorio `- [X] [ID] [P?] [Historia?] DescripciÃ³n con ruta de archivo`.

- `[P]` indica que puede ejecutarse en paralelo con otras tareas del mismo bloque.
- `[USn]` identifica la historia de usuario a la que pertenece.
- Todas las tareas incluyen una ruta concreta del repositorio.

## Fase 1: PreparaciÃ³n compartida

**PropÃ³sito**: Preparar la estructura mÃ­nima para la infraestructura PWA y la validaciÃ³n automatizada.

- [X] T001 Crear la estructura `src/pwa/`, `src/test/pwa/`, `.github/workflows/` y `public/` descrita en `specs/003-pwa-distribution/plan.md`.
- [X] T002 [P] Establecer la versiÃ³n pÃºblica inicial `1.0.0` y la constante de versiÃ³n de cachÃ© en `src/pwa/pwaConfig.js`.
- [X] T003 [P] Configurar la base pÃºblica de producciÃ³n `/anotador-truco/` y conservar el funcionamiento local de desarrollo en `vite.config.js`.
- [X] T004 [P] Actualizar la versiÃ³n de aplicaciÃ³n a `1.0.0` y conservar los scripts existentes de desarrollo, prueba, lint y compilaciÃ³n en `package.json`.
- [X] T005 [P] Documentar en `README.md` el objetivo de la PWA, instalaciÃ³n, uso offline, actualizaciÃ³n y distribuciÃ³n gratuita en espaÃ±ol.

---

## Fase 2: Fundamentos bloqueantes

**PropÃ³sito**: Implementar los contratos compartidos que deben existir antes de completar cualquier historia de usuario.

**âš ï¸ CRÃTICO**: Esta fase debe terminar antes de cerrar cualquiera de las historias.

- [X] T006 [P] Crear el icono original de fondo verde oscuro con cinco fÃ³sforos formando un cuadrado y su diagonal, y exportarlo como `public/icon-192.png`, `public/icon-512.png` y `public/apple-touch-icon.png`.
- [X] T007 [P] Crear el Web App Manifest con nombre, modo standalone, alcance, ruta inicial, colores e iconos requeridos en `public/manifest.webmanifest`.
- [X] T008 [P] Agregar en `index.html` los metadatos del manifest, el Apple Touch Icon, la etiqueta de viewport compatible con Ã¡reas seguras y el tÃ­tulo `Anotador Truco`.
- [X] T009 Crear las funciones de configuraciÃ³n de ruta pÃºblica, nombre de cachÃ© y recursos base en `src/pwa/pwaConfig.js`.
- [X] T010 Crear el esqueleto del Service Worker con instalaciÃ³n, activaciÃ³n y gestiÃ³n de cachÃ©s versionadas en `public/sw.js`.
- [X] T011 Crear el mÃ³dulo de registro condicional del Service Worker en `src/pwa/registerServiceWorker.js`, sin registrarlo en modo desarrollo y sin bloquear el arranque si el navegador no lo admite.
- [X] T012 Integrar el registro de producciÃ³n despuÃ©s del arranque de React en `src/main.jsx` sin modificar la estructura de componentes existente.
- [X] T013 [P] Crear pruebas de manifest, iconos, rutas pÃºblicas y metadatos de `index.html` en `src/test/pwa/manifest.test.js`.
- [X] T014 [P] Crear pruebas del registro condicional para desarrollo, producciÃ³n y navegador sin soporte en `src/test/pwa/registration.test.js`.
- [X] T015 [P] Crear pruebas del contrato de cachÃ©, instalaciÃ³n, activaciÃ³n y preservaciÃ³n de LocalStorage en `src/test/pwa/service-worker.test.js`.

**Punto de control**: Manifest, iconos, registro condicional y Service Worker tienen contratos comprobables; las historias pueden completarse de forma incremental.

---

## Fase 3: Historia de usuario 1 - Instalar y usar el anotador como aplicaciÃ³n (Prioridad: P1) ðŸŽ¯ MVP

**Objetivo**: Permitir la instalaciÃ³n compatible en iPhone y Android y la apertura en modo standalone sin modificar el diseÃ±o ni las funciones del anotador.

**Prueba independiente**: Servir una compilaciÃ³n bajo `/anotador-truco/`, instalarla desde Safari en iPhone y desde un navegador Android compatible, abrirla desde el icono y registrar una puntuaciÃ³n.

### Pruebas de la historia de usuario 1

- [X] T016 [P] [US1] AÃ±adir una prueba de aceptaciÃ³n del nombre, modo standalone, alcance e iconos del manifest en `src/test/pwa/manifest.test.js`.
- [X] T017 [P] [US1] AÃ±adir una prueba de compilaciÃ³n que confirme que las rutas de `dist/` funcionan bajo `/anotador-truco/` en `src/test/pwa/deployment-path.test.js`.
- [X] T018 [P] [US1] AÃ±adir una prueba visual o de contrato para viewport, Ã¡reas seguras y ausencia de cambios estructurales en `src/test/components/ui-contract.test.jsx`.

### ImplementaciÃ³n de la historia de usuario 1

- [X] T019 [US1] Ajustar `vite.config.js` para que producciÃ³n genere referencias relativas a la base `/anotador-truco/` y desarrollo conserve rutas funcionales.
- [X] T020 [US1] Completar los metadatos instalables y de Apple en `index.html` sin cambiar la composiciÃ³n visual de `src/App.jsx`.
- [X] T021 [US1] Ajustar los estilos de Ã¡reas seguras con variables de entorno seguro en `src/styles/app.css`, preservando espaciados y controles existentes.
- [X] T022 [US1] Verificar que el nombre, iconos y alcance de `public/manifest.webmanifest` coinciden con el contrato de `specs/003-pwa-distribution/contracts/pwa-contract.md`.
- [X] T023 [US1] Ejecutar `npm run build` y corregir Ãºnicamente referencias de recursos que impidan la instalaciÃ³n o la apertura bajo `/anotador-truco/`.

**Punto de control**: La aplicaciÃ³n puede instalarse en los navegadores objetivo, abre en modo standalone y sigue siendo utilizable como sitio web normal.

---

## Fase 4: Historia de usuario 2 - Continuar la partida sin conexiÃ³n (Prioridad: P1)

**Objetivo**: Permitir que el anotador abra y funcione offline despuÃ©s de una primera carga correcta.

**Prueba independiente**: Cargar la aplicaciÃ³n con conexiÃ³n, desconectar la red, recargar y consultar, modificar y deshacer el marcador, ademÃ¡s de consultar el historial.

### Pruebas de la historia de usuario 2

- [X] T024 [P] [US2] AÃ±adir pruebas de precarga del shell y fallback de navegaciÃ³n offline en `src/test/pwa/service-worker.test.js`.
- [X] T025 [P] [US2] AÃ±adir una prueba de integraciÃ³n que verifique la recuperaciÃ³n de marcador e historial sin red en `src/test/persistence/offline-recovery.test.js`.
- [X] T026 [P] [US2] AÃ±adir una prueba que confirme que el registro de Service Worker no ocurre con `npm run dev` en `src/test/pwa/registration.test.js`.

### ImplementaciÃ³n de la historia de usuario 2

- [X] T027 [US2] Definir en `public/sw.js` la lista de recursos esenciales generada por la compilaciÃ³n y su precarga en una cachÃ© versionada.
- [X] T028 [US2] Implementar en `public/sw.js` la respuesta offline para navegaciÃ³n y recursos estÃ¡ticos sin interceptar ni modificar el almacenamiento de partidas.
- [X] T029 [US2] Implementar el manejo de fallos de red y ausencia de cachÃ© inicial en `public/sw.js` sin presentar datos inventados.
- [X] T030 [US2] Verificar que `src/persistence/storage.js` y `src/persistence/migrations.js` continÃºan siendo la fuente de verdad y conservan las operaciones offline.
- [X] T031 [US2] Integrar el estado de disponibilidad offline en la documentaciÃ³n de `README.md` y en `specs/003-pwa-distribution/quickstart.md`.

**Punto de control**: DespuÃ©s de la primera carga correcta, consultar, registrar, deshacer y revisar historial funcionan sin conexiÃ³n.

---

## Fase 5: Historia de usuario 3 - Actualizar sin perder datos (Prioridad: P1)

**Objetivo**: Actualizar recursos de forma coherente y conservar marcador, Ãºltimos cinco turnos e historial.

**Prueba independiente**: Crear datos locales, instalar una segunda versiÃ³n, completar una actualizaciÃ³n con conexiÃ³n y verificar los mismos datos online y offline; repetir con una actualizaciÃ³n fallida.

### Pruebas de la historia de usuario 3

- [X] T032 [P] [US3] AÃ±adir una prueba de actualizaciÃ³n atÃ³mica entre dos nombres de cachÃ© y eliminaciÃ³n segura de cachÃ©s antiguas en `src/test/pwa/service-worker.test.js`.
- [X] T033 [P] [US3] AÃ±adir una prueba de que la activaciÃ³n de una nueva cachÃ© no modifica LocalStorage en `src/test/pwa/service-worker.test.js`.
- [X] T034 [P] [US3] AÃ±adir una prueba de recuperaciÃ³n del marcador, cinco turnos e historial despuÃ©s de una actualizaciÃ³n en `src/test/persistence/recovery.test.js`.

### ImplementaciÃ³n de la historia de usuario 3

- [X] T035 [US3] Implementar en `public/sw.js` la instalaciÃ³n completa de una nueva cachÃ© antes de activarla y conservar la cachÃ© anterior ante cualquier fallo.
- [X] T036 [US3] Implementar en `public/sw.js` la activaciÃ³n controlada, limpieza exclusiva de cachÃ©s administradas y preservaciÃ³n de LocalStorage.
- [X] T037 [US3] Implementar en `src/pwa/registerServiceWorker.js` la comprobaciÃ³n de actualizaciÃ³n al inicio o al recuperar el foco sin interrumpir una partida activa.
- [X] T038 [US3] Implementar en `src/pwa/registerServiceWorker.js` la coordinaciÃ³n de recarga o toma de control para evitar mezclar recursos de dos versiones.
- [X] T039 [US3] Revisar `src/persistence/migrations.js` y agregar Ãºnicamente la migraciÃ³n necesaria para mantener compatibilidad del estado existente durante v1.0.0.
- [X] T040 [US3] Documentar el comportamiento de actualizaciÃ³n, rollback y preservaciÃ³n de datos en `README.md`.

**Punto de control**: Una actualizaciÃ³n correcta reemplaza recursos de forma coherente y una actualizaciÃ³n fallida mantiene la versiÃ³n anterior y todos los datos locales.

---

## Fase 6: Historia de usuario 4 - Distribuir una versiÃ³n gratuita preparada (Prioridad: P2)

**Objetivo**: Validar y desplegar manualmente desde `main` en GitHub Pages sin publicar automÃ¡ticamente por cada cambio.

**Prueba independiente**: Ejecutar calidad en una rama, comprobar que el despliegue no se dispara por push y ejecutarlo manualmente desde `main` para verificar `/anotador-truco/`.

### Pruebas de la historia de usuario 4

- [X] T041 [P] [US4] Crear una prueba de contrato que verifique la presencia de pruebas, lint y compilaciÃ³n en `.github/workflows/quality.yml`.
- [X] T042 [P] [US4] Crear una prueba de contrato que verifique disparo manual, restricciÃ³n a `main` y ausencia de disparo por push en `.github/workflows/deploy-pages.yml`.
- [X] T043 [P] [US4] AÃ±adir una comprobaciÃ³n de artefactos esperados de GitHub Pages en `src/test/pwa/deployment-path.test.js`.

### ImplementaciÃ³n de la historia de usuario 4

- [X] T044 [US4] Crear el workflow de calidad para instalar dependencias, ejecutar `npm test`, `npm run lint` y `npm run build` en `.github/workflows/quality.yml`.
- [X] T045 [US4] Crear el workflow de despliegue manual desde `main`, con generaciÃ³n del artefacto y publicaciÃ³n en GitHub Pages, en `.github/workflows/deploy-pages.yml`.
- [X] T046 [US4] Configurar en `.github/workflows/deploy-pages.yml` permisos, artefacto y entorno de Pages sin agregar un disparador automÃ¡tico por push.
- [X] T047 [US4] Actualizar `README.md` con los pasos de validaciÃ³n y ejecuciÃ³n manual del despliegue, sin afirmar que la publicaciÃ³n es automÃ¡tica.
- [X] T048 [US4] Validar que la compilaciÃ³n incluye `manifest.webmanifest`, los tres PNG, `sw.js` y referencias correctas bajo `/anotador-truco/` en `vite.config.js` y `public/`.

**Punto de control**: La calidad se ejecuta automÃ¡ticamente, el despliegue se puede iniciar manualmente desde `main` y no se publica por un push ordinario.

---

## Fase 7: Pulido y preocupaciones transversales

**PropÃ³sito**: Ejecutar la verificaciÃ³n completa y cerrar documentaciÃ³n, regresiones y trazabilidad.

- [X] T049 [P] Ejecutar la suite completa de Vitest y corregir regresiones sin modificar reglas de negocio en `src/test/`.
- [X] T050 [P] Ejecutar ESLint y corregir errores introducidos por la infraestructura PWA en `src/`, `vite.config.js` y `.github/`.
- [X] T051 [P] Revisar que el registro, el Service Worker y el manifest no introduzcan cambios visuales intencionales en `src/App.jsx` y `src/styles/app.css`.
- [X] T052 Ejecutar todos los escenarios de `specs/003-pwa-distribution/quickstart.md` en navegador de escritorio, Safari en iPhone y navegador Android compatible.
- [X] T053 Revisar la compatibilidad de estado y migraciones con los datos existentes en `src/persistence/migrations.js` y `src/test/persistence/recovery.test.js`.
- [X] T054 Actualizar `specs/003-pwa-distribution/checklists/requirements.md` con la evidencia final de validaciÃ³n de requisitos.
- [X] T055 Ejecutar la comprobaciÃ³n final de `npm test`, `npm run lint` y `npm run build`, y registrar los resultados en `README.md` si corresponde.

---

## Dependencias y orden de ejecuciÃ³n

### Dependencias entre fases

- **Fase 1 (PreparaciÃ³n)**: No depende de otras fases.
- **Fase 2 (Fundamentos)**: Depende de T001; bloquea el cierre de todas las historias.
- **Fase 3 (US1)**: Depende de T006â€“T015; es el MVP inicial.
- **Fase 4 (US2)**: Depende de T010â€“T015 y puede comenzar despuÃ©s de los fundamentos; reutiliza el Service Worker de la Fase 2.
- **Fase 5 (US3)**: Depende de T027â€“T030 y de la persistencia existente; completa la actualizaciÃ³n segura.
- **Fase 6 (US4)**: Depende de T003, T007, T010 y de que la compilaciÃ³n de producciÃ³n sea vÃ¡lida.
- **Fase 7 (Pulido)**: Depende de las historias que se decida entregar.

### Orden de historias

- **US1 (P1)**: Puede iniciarse tras los fundamentos y entrega el MVP instalable.
- **US2 (P1)**: Puede ejecutarse en paralelo con US1 desde los fundamentos; depende del shell y del Service Worker.
- **US3 (P1)**: Puede ejecutarse en paralelo con US1 y US2 despuÃ©s de definir la cachÃ©; requiere validar persistencia y actualizaciÃ³n conjuntamente.
- **US4 (P2)**: Puede prepararse en paralelo, pero su validaciÃ³n final depende de una compilaciÃ³n PWA funcional.

### Dependencias internas por historia

- Dentro de cada historia, las pruebas se crean antes de la implementaciÃ³n cuando comparten el mismo contrato.
- La configuraciÃ³n pÃºblica precede al manifest, al Service Worker y a los workflows.
- El Service Worker base precede a offline y actualizaciÃ³n.
- La actualizaciÃ³n no puede cerrar la historia hasta confirmar que LocalStorage no se modifica.

## Oportunidades de ejecuciÃ³n en paralelo

### PreparaciÃ³n y fundamentos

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
T032 actualizaciÃ³n SW || T033 LocalStorage SW || T034 recuperaciÃ³n persistencia
```

### Historia US4

```text
T041 quality.yml contract || T042 deploy-pages.yml contract || T043 artifact paths
```

## Estrategia de implementaciÃ³n

### MVP primero: instalaciÃ³n y apertura standalone

1. Completar las Fases 1 y 2.
2. Completar la Fase 3 (US1).
3. Ejecutar su prueba independiente en compilaciÃ³n bajo `/anotador-truco/`.
4. Detenerse para validar instalaciÃ³n en iPhone y Android antes de continuar.

### Entrega incremental

1. Agregar US2 y validar offline.
2. Agregar US3 y validar actualizaciÃ³n, rollback y persistencia.
3. Agregar US4 y validar Actions y despliegue manual.
4. Ejecutar la Fase 7 antes de considerar v1.0.0 lista.

### Estrategia de equipo

DespuÃ©s de la Fase 2:

- Una persona puede trabajar en US1 y `index.html`/CSS.
- Otra puede trabajar en US2 y `public/sw.js`.
- Otra puede trabajar en US3 y las pruebas de recuperaciÃ³n.
- La configuraciÃ³n de Actions de US4 puede desarrollarse en paralelo, respetando T003 y la compilaciÃ³n vÃ¡lida.

## Criterios de completitud

- Cada tarea tiene casilla, ID secuencial, etiquetas correctas y ruta de archivo.
- Las cuatro historias tienen objetivo, prueba independiente, pruebas y punto de control.
- No se agregan backend, publicidad, cuentas, sincronizaciÃ³n ni dependencias de pago.
- La publicaciÃ³n queda manual y limitada a `main`.
