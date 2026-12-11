# Feature Specification: PWA y distribución de Anotador Truco

**Feature Branch**: `003-pwa-distribution`

**Created**: 2026-12-11

**Status**: Draft

**Input**: User description: "Feature 003: PWA y preparación para distribución de Anotador Truco v1.0.0. Convertir el anotador existente en una aplicación instalable y distribuible gratuitamente mediante GitHub Pages."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Instalar y usar el anotador como aplicación (Priority: P1)

Como persona que anota una partida de truco desde un iPhone o Android, quiero instalar Anotador Truco desde un navegador compatible y abrirlo como una aplicación independiente, para registrar el marcador sin las barras de navegación del navegador.

**Why this priority**: La instalación y la experiencia de aplicación son el valor principal de convertir el anotador existente en una PWA distribuible.

**Independent Test**: Publicar una compilación de prueba en la ruta de GitHub Pages, instalarla desde Safari en iPhone y desde un navegador compatible de Android, abrirla desde el icono y registrar puntos usando la interfaz existente.

**Acceptance Scenarios**:

1. **Given** la aplicación se abrió correctamente en Safari en iPhone, **When** la persona elige la opción del navegador para agregarla a la pantalla de inicio, **Then** puede instalarla con el nombre “Anotador Truco” y el icono definido por el producto.
2. **Given** la aplicación fue instalada en un iPhone o Android compatible, **When** la persona la abre desde la pantalla de inicio, **Then** se muestra en modo independiente, sin las barras de navegación del navegador, y la interfaz conserva el diseño y las funciones existentes.
3. **Given** el contenido se muestra en un iPhone con área segura, **When** la persona usa los controles ubicados cerca de los bordes, **Then** ningún contenido esencial queda oculto por la muesca, el indicador de inicio o las esquinas de la pantalla.

---

### User Story 2 - Continuar la partida sin conexión (Priority: P1)

Como persona que está jugando en un lugar sin internet, quiero seguir consultando y actualizando el anotador después de la primera carga correcta, para no perder el registro de la partida por falta de conectividad.

**Why this priority**: El uso durante una partida debe ser confiable incluso cuando la conexión es intermitente o inexistente.

**Independent Test**: Cargar la aplicación con conexión, desconectar la red, cerrar y volver a abrir la aplicación instalada, y comprobar que se puede consultar y modificar el marcador con las funciones actuales.

**Acceptance Scenarios**:

1. **Given** la primera carga correcta terminó con conexión, **When** la persona vuelve a abrir la aplicación sin conexión, **Then** la aplicación carga sus recursos necesarios y permite usar el anotador sin solicitar recursos de internet.
2. **Given** la aplicación está sin conexión, **When** la persona registra un turno, modifica el marcador o consulta el historial, **Then** la operación se completa y el resultado queda conservado en el dispositivo.
3. **Given** la aplicación no tiene todavía una primera carga correcta, **When** la persona intenta abrirla sin conexión, **Then** se muestra el comportamiento de error disponible del navegador sin presentar datos inventados ni alterar el estado guardado.

---

### User Story 3 - Actualizar sin perder datos (Priority: P1)

Como persona que ya tiene partidas registradas, quiero recibir nuevas versiones cuando vuelva a conectarme sin perder mi marcador ni mi historial, para mantener la confianza en el anotador durante su evolución.

**Why this priority**: La conservación de datos locales es crítica para una aplicación usada durante partidas y está protegida por la constitución del proyecto.

**Independent Test**: Crear un marcador, cinco turnos y varias entradas de historial; instalar una versión posterior; abrirla con conexión y después sin conexión; verificar que todos los datos siguen disponibles.

**Acceptance Scenarios**:

1. **Given** existe una nueva versión y la aplicación tiene conexión, **When** la persona vuelve a abrirla o se completa el ciclo de actualización, **Then** la nueva versión queda disponible sin requerir una reinstalación manual.
2. **Given** hay un marcador, los últimos cinco turnos y un historial de resultados guardados, **When** se actualiza la aplicación, **Then** esos datos permanecen disponibles y conservan su significado.
3. **Given** una actualización no puede completarse por falta de red o por un recurso no disponible, **When** la persona abre la aplicación, **Then** puede seguir usando la versión previamente disponible y sus datos locales no se eliminan.

---

### User Story 4 - Distribuir una versión gratuita preparada (Priority: P2)

Como responsable del proyecto, quiero contar con una versión identificable y un flujo reproducible para verificar y desplegar desde `main` en GitHub Pages, para distribuir Anotador Truco v1.0.0 sin backend, publicidad ni servicios pagos.

**Why this priority**: La distribución gratuita permite que la PWA llegue a usuarios reales, aunque depende de que las experiencias de instalación y offline ya sean confiables.

**Independent Test**: Ejecutar el flujo de calidad sobre una rama y verificar que el flujo de GitHub Actions ejecuta pruebas, ESLint y compilación; luego comprobar que el despliegue desde `main` requiere una acción explícita y produce la aplicación en `/anotador-truco/`.

**Acceptance Scenarios**:

1. **Given** un cambio llega a `main`, **When** se ejecuta el flujo de calidad configurado, **Then** se ejecutan las pruebas del proyecto, ESLint y la compilación, y el flujo informa claramente cualquier fallo.
2. **Given** la versión está validada en `main`, **When** una persona autorizada inicia el despliegue, **Then** los archivos generados quedan preparados para GitHub Pages bajo `/anotador-truco/`.
3. **Given** se modifica el código en una rama distinta de `main`, **When** se ejecuta el flujo de calidad, **Then** se validan las comprobaciones sin publicar automáticamente una nueva versión.

### Edge Cases

- Si la persona instala la aplicación antes de que exista una primera carga correcta completa, la aplicación no debe afirmar que está disponible offline.
- Si la conexión se pierde mientras se actualiza la aplicación, debe conservarse la versión anterior funcional y no deben borrarse los datos locales.
- Si existe una caché de una versión anterior, los recursos de la nueva versión no deben mezclarse de forma que produzcan una interfaz incompleta.
- Si el navegador no admite instalación PWA o ejecución standalone, la aplicación debe seguir funcionando como sitio web sin romper las funciones existentes.
- Si el dispositivo tiene poco espacio disponible, la aplicación debe evitar crear almacenamiento redundante y conservar como mínimo los datos locales existentes mientras sea posible.
- Si la aplicación se abre en una ruta distinta de la raíz del sitio, los recursos y la navegación deben resolver correctamente bajo `/anotador-truco/`.
- Si el estado almacenado pertenece a una versión anterior, la actualización debe conservarlo o migrarlo de forma segura; nunca debe reemplazarlo silenciosamente por un estado vacío.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: La aplicación DEBE poder instalarse desde Safari en iPhone mediante el flujo de agregar a la pantalla de inicio, siempre que el navegador y el dispositivo lo permitan.
- **FR-002**: La aplicación DEBE poder instalarse desde navegadores compatibles de Android y mostrar el nombre “Anotador Truco”.
- **FR-003**: Una instalación compatible DEBE abrirse en modo standalone, sin las barras de navegación del navegador, manteniendo la identidad visual existente.
- **FR-004**: La aplicación DEBE incluir un icono original con fondo verde oscuro y cinco fósforos que formen un cuadrado con su diagonal, con versiones de 192x192, 512x512 y 180x180 para Apple Touch Icon.
- **FR-005**: La aplicación DEBE cargar todos los recursos necesarios para las funciones existentes desde el propio sitio después de una primera carga correcta.
- **FR-006**: Después de la primera carga correcta, el marcador, la anotación de turnos y la consulta del historial DEBEN funcionar sin conexión a internet.
- **FR-007**: La aplicación DEBE conservar durante las actualizaciones el marcador actual, los últimos cinco turnos y el historial de resultados almacenados en el dispositivo.
- **FR-008**: Cuando exista una nueva versión y haya conexión, la aplicación DEBE actualizar sus recursos de forma controlada sin dejar una combinación incoherente de versiones.
- **FR-009**: Si una actualización no puede completarse, la aplicación DEBE conservar una versión previamente funcional y no eliminar datos locales.
- **FR-010**: La aplicación DEBE respetar las áreas seguras de pantalla de iPhone para que controles, textos y resultados esenciales no queden ocultos ni sean difíciles de accionar.
- **FR-011**: La solución DEBE mantener React, JavaScript y Vite, sin agregar backend, publicidad, cuentas obligatorias, sincronización entre dispositivos ni servicios pagos.
- **FR-012**: La solución DEBE incluir un Web App Manifest coherente con el nombre, iconos, modo de apertura y alcance de Anotador Truco.
- **FR-013**: La solución DEBE incluir un Service Worker con gestión de versiones de caché y una estrategia que permita recuperar una versión previa funcional si una actualización falla.
- **FR-014**: El Service Worker NO DEBE registrarse cuando la aplicación se ejecuta mediante `npm run dev`.
- **FR-015**: Las rutas y referencias a recursos DEBEN funcionar cuando la aplicación se sirve bajo `/anotador-truco/` en GitHub Pages.
- **FR-016**: El repositorio DEBE incluir un flujo de GitHub Actions que ejecute pruebas, ESLint y compilación, y que permita desplegar desde `main` en una acción explícita; los cambios no DEBEN publicarse automáticamente por el solo hecho de ser enviados al repositorio.
- **FR-017**: La documentación de uso, instalación, funcionamiento offline, actualización y distribución DEBE estar escrita en español.
- **FR-018**: La implementación NO DEBE modificar intencionalmente el diseño ni las funcionalidades existentes del anotador, salvo los cambios necesarios para instalarlo, ejecutarlo offline, actualizarlo y distribuirlo.
- **FR-019**: La aplicación DEBE ser compatible con navegadores no instalables como sitio web normal, sin exigir que el navegador soporte PWA para registrar o consultar partidas.

### Key Entities *(include if feature involves data)*

- **Versión de aplicación**: Identificador de los recursos y reglas de actualización que deben sustituirse de forma coherente.
- **Estado de partida**: Marcador actual y los últimos cinco turnos que la persona debe conservar en el dispositivo.
- **Historial de resultados**: Registro local de partidas finalizadas que debe sobrevivir a recargas y actualizaciones.
- **Instalación de aplicación**: Relación entre el sitio publicado, su identidad instalable, su alcance y el modo standalone del dispositivo.
- **Paquete offline**: Conjunto de recursos necesarios para abrir y usar el anotador sin conexión después de la primera carga correcta.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: En una prueba de aceptación, el 100% de las instalaciones realizadas desde Safari en iPhone y navegadores Android compatibles muestran el nombre “Anotador Truco”, usan el icono definido y abren sin barras de navegación del navegador.
- **SC-002**: Después de una primera carga correcta, el 100% de los flujos principales de consultar marcador, registrar un turno y consultar historial se completan sin conexión en los navegadores objetivo.
- **SC-003**: En una prueba con datos previamente creados, el 100% del marcador, los últimos cinco turnos y el historial permanecen disponibles después de actualizar a una nueva versión.
- **SC-004**: Una nueva versión queda disponible en el siguiente arranque con conexión o mediante el flujo de actualización documentado, sin que la persona deba borrar la aplicación ni sus datos.
- **SC-005**: El 100% de los controles y contenidos esenciales son visibles y utilizables en una pantalla de iPhone con área segura, tanto en orientación vertical como en la orientación soportada por la aplicación existente.
- **SC-006**: El flujo de calidad falla de manera observable si fallan las pruebas, ESLint o la compilación, y no realiza una publicación automática al ejecutar cambios ordinarios en el repositorio.
- **SC-007**: La versión distribuida responde correctamente desde la ruta `/anotador-truco/` y sus recursos esenciales no producen errores de ruta en una carga normal ni offline.
- **SC-008**: La experiencia del anotador existente conserva sus tareas y resultados actuales, sin cambios visuales intencionales fuera de la identidad instalable y los ajustes necesarios de área segura.

## Assumptions

- La aplicación existente ya conserva localmente el marcador, los últimos cinco turnos y el historial; esta funcionalidad no redefine su modelo de datos.
- “Navegadores compatibles de Android” significa navegadores que admiten instalación PWA y el comportamiento standalone; en navegadores no compatibles se mantiene el uso web normal.
- La publicación será gratuita mediante el repositorio y GitHub Pages del proyecto; no se agregan servidores propios, cuentas, publicidad ni servicios pagos.
- El despliegue estará preparado para ejecutarse desde `main`, pero requerirá una acción explícita o aprobación del responsable para respetar la decisión de no publicar automáticamente.
- La actualización puede activarse al iniciar o volver a enfocar la aplicación con conexión, siempre que no interrumpa una partida ni borre el estado local.
- Los iconos se entregarán como archivos PNG optimizados para sus tamaños objetivo y compartirán la identidad visual definida en esta especificación.
- La orientación y los patrones de interacción no se rediseñan; solo se ajustan los espacios seguros necesarios para evitar contenido cubierto por el hardware del iPhone.
