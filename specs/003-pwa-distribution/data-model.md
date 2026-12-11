# Data Model: PWA y distribución de Anotador Truco

## 1. Versión de recursos

Representa el conjunto coherente de archivos de una compilación instalable.

| Campo | Descripción | Reglas |
|---|---|---|
| `version` | Identificador de la versión de aplicación, inicialmente `1.0.0` | Debe formar parte del nombre de caché y cambiar al publicar recursos nuevos. |
| `cacheName` | Nombre derivado de la versión para Cache Storage | No puede coincidir con una caché de otra versión. |
| `precacheUrls` | HTML, JavaScript, CSS, manifest, iconos y fallback requeridos | La instalación del Service Worker solo se completa si el conjunto requerido se puede guardar. |
| `basePath` | Ruta pública de la aplicación | En producción es `/anotador-truco/`; en desarrollo no se fuerza esa ruta. |

## 2. Estado de partida existente

Representa los datos de usuario conservados en LocalStorage por la aplicación actual.

| Campo | Descripción | Reglas de compatibilidad |
|---|---|---|
| `match` | Partida activa, incluyendo marcador y turnos de deshacer | No debe eliminarse ni reemplazarse por un estado vacío durante una actualización PWA. |
| `match.undoTurns` | Últimos turnos disponibles para revertir | La aplicación existente limita la colección a los últimos cinco. |
| `previousResults` | Historial de resultados finalizados | Debe permanecer legible después de actualizar recursos. |
| `version` | Versión del formato local | Las migraciones existentes siguen siendo responsables de transformar formatos; el Service Worker no las duplica. |

## 3. Instalación PWA

Representa la identidad observable de la aplicación instalada.

| Campo | Descripción | Reglas |
|---|---|---|
| `name` | Nombre completo visible | `Anotador Truco`. |
| `shortName` | Nombre reducido para el icono | `Anotador Truco` o una versión que no pierda la identidad. |
| `display` | Modo de apertura | `standalone`. |
| `scope` | Alcance de navegación | `/anotador-truco/`. |
| `startUrl` | Ruta inicial | Debe resolverse bajo el alcance público. |
| `icons` | Iconos instalables | PNG de 192x192 y 512x512; Apple Touch Icon adicional de 180x180. |
| `themeColor` / `backgroundColor` | Colores de identidad | Deben ser coherentes con el fondo verde oscuro del icono y no alterar el diseño existente. |

## 4. Transiciones del Service Worker

```text
sin registro
  └─(primera carga de producción correcta)→ instalado con caché Vn

activo con caché Vn
  └─(nueva versión completa)→ instalado Vn+1 → activado Vn+1
                                      └─(fallo de precarga)→ se conserva Vn

activo con caché Vn
  └─(sin conexión)→ sirve recursos desde Vn y deja LocalStorage intacto
```

La activación no debe limpiar LocalStorage. La eliminación de cachés antiguas solo puede afectar nombres administrados por la aplicación y debe ocurrir después de que la nueva caché esté completa.
