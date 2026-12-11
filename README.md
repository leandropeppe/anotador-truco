# Anotador Truco

Anotador de partidas de truco, instalable como PWA y usable sin conexión después de la primera carga correcta.

## Desarrollo y calidad

```bash
npm install
npm run dev
npm test -- --run
npm run lint
npm run build
```

La compilación usa `/anotador-truco/` como base pública para GitHub Pages; el servidor de desarrollo conserva la ruta `/`. No se agregan dependencias para la PWA: el manifest, el registro y el Service Worker usan APIs del navegador.

## Instalación y offline

En producción, abrir la aplicación una vez con conexión y agregarla a la pantalla de inicio desde Safari en iPhone o instalarla desde un navegador compatible de Android. El Service Worker precarga el shell y guarda los recursos que se cargan, por lo que luego se puede recargar y continuar la partida sin red. El marcador, los últimos cinco turnos y el historial siguen en LocalStorage y no se mezclan con Cache Storage.

## Actualizaciones

Cada versión instala una caché separada y solo elimina cachés administradas después de completar la nueva precarga. Si falla la descarga, la versión anterior permanece disponible. La activación no borra ni reinicia datos locales.

## Distribución manual

`.github/workflows/quality.yml` valida pruebas, ESLint y compilación en pushes y pull requests. `.github/workflows/deploy-pages.yml` no responde a pushes: se inicia manualmente desde `main`, escribiendo `deploy` como confirmación, y publica el artefacto generado en GitHub Pages.

Las comprobaciones que requieren un iPhone/Android físico, instalación real, modo offline del dispositivo o la ejecución de GitHub Pages deben completarse manualmente siguiendo `specs/003-pwa-distribution/quickstart.md`.
