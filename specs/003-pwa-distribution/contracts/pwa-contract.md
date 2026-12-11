# PWA Contract

Este contrato describe comportamientos observables por el navegador, GitHub Pages y las pruebas de aceptación. No define una API de backend.

## Manifest

- Debe estar disponible desde la ruta pública de la aplicación.
- `name` debe ser `Anotador Truco`.
- `display` debe ser `standalone`.
- `start_url` y `scope` deben permanecer dentro de `/anotador-truco/`.
- Debe declarar iconos PNG de 192x192 y 512x512.
- `index.html` debe declarar el Apple Touch Icon PNG de 180x180.

## Registro

- En `npm run dev`, no debe registrarse ningún Service Worker.
- En una compilación de producción, el registro debe ocurrir solo si el navegador ofrece `navigator.serviceWorker`.
- El registro debe usar una ruta compatible con la base pública y no debe impedir el arranque de React si no hay soporte.

## Service Worker

- Debe precargar los recursos necesarios para abrir y usar el shell offline.
- Debe distinguir cachés por versión.
- Una instalación incompleta no debe eliminar la caché activa anterior.
- La navegación offline debe devolver el shell cacheado cuando exista.
- La activación no debe modificar LocalStorage.

## GitHub Actions

- El workflow de calidad debe ejecutar `npm test`, `npm run lint` y `npm run build`.
- El workflow de despliegue debe poder iniciarse manualmente, verificar que la referencia es `main` y publicar el artefacto generado en GitHub Pages.
- Un push ordinario no debe iniciar el workflow de despliegue.

## Compatibilidad visual

- El sitio web debe seguir siendo usable aunque el navegador no permita instalarlo.
- El contenido esencial debe respetar las áreas seguras del iPhone mediante el viewport y el CSS existente, sin cambiar la estructura visual del anotador.
