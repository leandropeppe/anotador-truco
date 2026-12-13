# 🃏 Anotador de Truco

Anotador digital para partidas de truco argentino. Una alternativa sencilla, gratuita y sin publicidad, diseñada para usar desde el celular.

**[▶ Abrir el Anotador de Truco](https://leandropeppe.github.io/anotador-truco/)**

**Versión:** [v1.0.1](https://github.com/leandropeppe/anotador-truco/tree/v1.0.1) · **Plataforma:** PWA (iOS, Android y web)

## Características

- Partidas a 15 o 30 puntos, con marcador para Nosotros y Ellos.
- Representación de los puntos mediante los fósforos tradicionales del truco.
- Suma de puntos con botones o arrastrando fósforos hacia cada equipo.
- Corrección de puntajes y posibilidad de deshacer los últimos cinco turnos.
- Agrupación automática de movimientos consecutivos en un mismo turno mediante una ventana de cinco segundos.
- Distinción visual entre malas y buenas en partidas a 30 puntos.
- Recuperación de la partida activa e historial de resultados anteriores.
- Diseño adaptable a pantallas de distintos tamaños.
- Instalación como aplicación web progresiva (PWA) y funcionamiento sin conexión después de la primera carga completa.

No requiere registrarse, crear una cuenta ni utilizar una base de datos externa. Las partidas y los resultados se guardan localmente en el dispositivo.

## Instalación

Abrí la [aplicación](https://leandropeppe.github.io/anotador-truco/) con conexión a internet.

### iPhone (iOS)

1. Abrí la aplicación desde Safari.
2. Tocá el botón Compartir.
3. Seleccioná **Agregar a pantalla de inicio**.
4. Confirmá la instalación.

### Android

1. Abrí la aplicación desde Chrome.
2. Accedé al menú del navegador.
3. Seleccioná **Instalar aplicación** o **Agregar a pantalla de inicio**, según la versión del navegador.

También se puede utilizar directamente desde el navegador, sin necesidad de instalarla.

## Tecnologías

| Tecnología                | Uso                                          |
| ------------------------- | -------------------------------------------- |
| JavaScript y React         | Lógica de aplicación e interfaz              |
| Vite                      | Desarrollo y compilación                     |
| CSS y SVG                 | Diseño responsive y representación de puntos |
| Web App Manifest          | Instalación como PWA                         |
| Service Worker            | Caché de recursos y funcionamiento offline   |
| LocalStorage              | Persistencia local del estado y los resultados |
| Vitest y Testing Library  | Pruebas automatizadas                        |
| ESLint y Prettier         | Análisis, formato y consistencia del código  |
| GitHub Actions y Pages    | Validación automática y despliegue           |

## Desarrollo local

Requisitos: Node.js 22 (como en GitHub Actions) y npm.

```bash
git clone https://github.com/leandropeppe/anotador-truco.git
cd anotador-truco
npm ci
npm run dev
```

Abrí la URL que indique Vite en la terminal.

### Comandos útiles

| Comando                  | Descripción                       |
| ------------------------ | --------------------------------- |
| `npm run dev`            | Iniciar el servidor de desarrollo |
| `npm test -- --run`      | Ejecutar todas las pruebas        |
| `npm run lint`           | Analizar el código con ESLint     |
| `npm run format`         | Aplicar el formato con Prettier   |
| `npm run format:check`   | Verificar el formato              |
| `npm run build`          | Generar la versión de producción  |
| `npm run preview`        | Probar la compilación localmente  |

## Arquitectura

La aplicación es completamente frontend. No requiere un servidor de aplicación ni servicios externos para gestionar las partidas.

```text
src/
├── components/    # Interfaz de usuario
├── domain/        # Reglas de puntuación y gestión de partidas
├── hooks/         # Estado y comportamiento de la aplicación
├── persistence/   # Almacenamiento y migraciones
├── pwa/           # Configuración y registro del Service Worker
├── styles/        # Estilos
└── test/          # Pruebas automatizadas
public/            # Manifest, Service Worker e iconos
specs/             # Especificaciones, planes y tareas
```

El desarrollo inicial se organizó mediante **Spec-Driven Development (SDD)** utilizando Spec Kit, con especificaciones funcionales, planes de implementación, tareas y pruebas.

## Funcionamiento offline y actualizaciones

El Service Worker administra la caché de recursos de la aplicación. Luego de una primera carga completa con conexión, es posible continuar utilizando el anotador sin internet.

El estado de la partida, los turnos deshacibles y los resultados se almacenan en LocalStorage, independientemente de la caché. Las actualizaciones no reinician estos datos. Si se borran los datos del sitio o se cambia de dispositivo, no se garantiza la recuperación del historial.

## Integración continua y despliegue

El workflow `quality.yml` ejecuta pruebas, ESLint, la comprobación de formato y la compilación en pushes y pull requests.

El workflow `deploy-pages.yml` publica la compilación en GitHub Pages mediante ejecución manual desde `main`, con la confirmación `deploy`. La ruta base de producción es `/anotador-truco/`; en desarrollo se utiliza `/`.

Las comprobaciones manuales de instalación, funcionamiento offline y actualización se describen en [la guía de distribución PWA](specs/003-pwa-distribution/quickstart.md).

## Autor

Desarrollado por [Leandro Peppe](https://github.com/leandropeppe) como proyecto personal, con foco en resolver una necesidad cotidiana, explorar las posibilidades de las PWA y aplicar buenas prácticas de desarrollo de software.
