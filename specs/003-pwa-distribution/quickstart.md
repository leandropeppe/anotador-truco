# Quickstart de validación: PWA y distribución

## Prerrequisitos

- Node.js y npm instalados.
- Dependencias instaladas con `npm install`.
- Un navegador de escritorio con DevTools para simular offline.
- Para la validación de instalación: Safari en iPhone y un navegador compatible de Android.

La versión pública inicial es `1.0.0`. Los datos de la partida permanecen en LocalStorage; el Service Worker solo administra recursos y cachés versionadas.

## Validación automática

Desde la raíz del repositorio:

```bash
npm test
npm run lint
npm run build
```

Resultado esperado: las pruebas terminan correctamente, ESLint no informa errores y `dist/` contiene el manifest, iconos, Service Worker y shell compilado bajo la base pública configurada.

## Comprobar que desarrollo no registra Service Worker

```bash
npm run dev
```

Abrir la aplicación y revisar `Application > Service Workers`. Resultado esperado: no hay un Service Worker registrado por la aplicación de desarrollo.

## Comprobar manifest e instalación

1. Servir la compilación con `npm run preview` o publicarla en una URL de prueba bajo `/anotador-truco/`.
2. Revisar el manifest en DevTools y comprobar nombre, `standalone`, `scope`, `start_url` e iconos.
3. En Safari, agregar la página a la pantalla de inicio; abrirla desde el icono y verificar que no aparecen barras del navegador.
4. Repetir la instalación en un navegador Android compatible.

## Comprobar offline

1. Abrir la compilación con conexión y esperar a que termine la primera carga.
2. Registrar varios turnos, dejar un marcador activo y comprobar el historial.
3. Activar modo offline en DevTools o desconectar la red.
4. Recargar y verificar que se puede consultar marcador, registrar un turno, deshacer y consultar historial.

## Comprobar actualización y preservación de datos

1. Con la versión V1 activa, crear un marcador, cinco turnos y una entrada de historial.
2. Generar una versión V2 con una caché distinta y servirla en la misma ruta.
3. Abrir con conexión y comprobar que V2 se instala sin mezclar recursos con V1.
4. Recargar y revisar que el marcador, los últimos cinco turnos y el historial siguen presentes.
5. Simular una precarga fallida y comprobar que V1 sigue abriendo y que LocalStorage no se vacía.

## Comprobar GitHub Actions

1. Enviar un cambio a una rama o abrir un pull request y comprobar que el workflow de calidad ejecuta pruebas, ESLint y compilación.
2. Verificar que un push ordinario no inicia el workflow de despliegue.
3. Desde `main`, iniciar manualmente el workflow de despliegue y comprobar el artefacto servido en `/anotador-truco/`.

## Revisiones móviles

- En iPhone con notch o indicador de inicio, revisar que el marcador, controles, historial y botones no quedan debajo de las áreas del sistema.
- Probar orientación vertical y la orientación que ya soporte la aplicación.
- Verificar que el sitio sigue funcionando en un navegador no instalable.
