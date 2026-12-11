# Research: PWA y distribución de Anotador Truco

## Decisión 1: Usar capacidades nativas de PWA

**Decision**: Implementar el Web App Manifest, el Service Worker y el registro condicional con archivos propios, sin incorporar un plugin PWA ni una dependencia de runtime.

**Rationale**: El proyecto ya usa Vite y tiene un alcance pequeño. Las APIs necesarias son suficientes para el manifest, la precarga de recursos y la actualización versionada. Esto mantiene la superficie de mantenimiento y la configuración alineadas con el principio de evitar sobreingeniería.

**Alternatives considered**: Un plugin de Vite para PWA. Se descarta porque agregaría convenciones y dependencias que no son necesarias para este único shell offline.

## Decisión 2: Separar cachés de recursos y datos de partida

**Decision**: Cache Storage contendrá solo recursos de la aplicación; LocalStorage seguirá conteniendo el estado del anotador y no se limpiará durante la activación de una caché nueva.

**Rationale**: Las actualizaciones de frontend no deben borrar ni transformar silenciosamente datos de usuario. Esta separación permite reemplazar recursos y conservar marcador, turnos e historial.

**Alternatives considered**: Guardar una copia del estado dentro de la caché. Se descarta porque duplicaría la fuente de verdad y complicaría recuperación y migraciones.

## Decisión 3: Actualización atómica por versión

**Decision**: Cada compilación tendrá un nombre de caché asociado a su versión. El Service Worker precargará el conjunto requerido durante `install`; solo después de completar esa precarga podrá activar la versión y eliminar cachés antiguas. Si falla la precarga, la versión anterior permanecerá disponible.

**Rationale**: Evita mezclar HTML, JavaScript y CSS de versiones distintas. También ofrece un fallback claro cuando la red se interrumpe durante una actualización.

**Alternatives considered**: Una caché única sobrescrita recurso por recurso. Se descarta porque puede dejar un shell inconsistente.

## Decisión 4: Registro solo en producción

**Decision**: `src/pwa/registerServiceWorker.js` se invocará desde el arranque solo cuando la aplicación no esté en modo desarrollo y el navegador exponga `serviceWorker`.

**Rationale**: El desarrollo con `npm run dev` debe reflejar archivos actuales sin interferencia de cachés persistentes.

**Alternatives considered**: Registrar siempre y limpiar caché en desarrollo. Se descarta porque sigue introduciendo estados difíciles de diagnosticar.

## Decisión 5: Base pública explícita

**Decision**: La compilación de producción usará `/anotador-truco/` como base pública y el manifest, iconos, Service Worker y referencias HTML usarán rutas compatibles con esa base. El desarrollo conservará rutas locales funcionales.

**Rationale**: GitHub Pages sirve el proyecto bajo un subdirectorio, por lo que las rutas absolutas a `/src` o `/manifest` romperían la distribución.

**Alternatives considered**: Reescribir rutas manualmente en cada recurso. Se descarta porque es frágil y duplica la lógica que Vite ya resuelve con `base`.

## Decisión 6: Despliegue manual separado de calidad

**Decision**: Un workflow de calidad se ejecutará en pushes y pull requests para pruebas, ESLint y build. Un workflow de despliegue se podrá iniciar manualmente y solo aceptará `main`; no se disparará automáticamente por push.

**Rationale**: Cumple la necesidad de preparar despliegue desde `main` y la restricción explícita de no publicar automáticamente.

**Alternatives considered**: Despliegue en cada push a `main`. Se descarta porque contradice el requisito de no publicar automáticamente.
