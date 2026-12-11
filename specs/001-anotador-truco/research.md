# Investigación: Anotador principal de truco argentino

## Decisión: Estado de marcador como modelo serializable y único

**Justificación**: El marcador, el objetivo, el estado de finalización, el historial de deshacer y los resultados previos deben sobrevivir a una recarga. Un estado explícito permite restaurar exactamente la partida y probar las reglas sin depender de la interfaz.

**Alternativas consideradas**:

- Derivar el estado únicamente desde los controles visibles: rechazado porque no garantiza recuperación completa ni facilita deshacer después de una recarga.
- Guardar solo los puntajes actuales: rechazado porque perdería el historial necesario para deshacer.

## Decisión: Historial de snapshots anteriores para deshacer

**Justificación**: Cada movimiento válido guarda el estado anterior completo. Deshacer extrae la última instantánea y restaura también ganador, malas/buenas y cualquier metadato de la partida. Esto cubre el escenario 30-10 → deshacer → 21-10 sin reglas especiales.

**Alternativas consideradas**:

- Guardar solo deltas: rechazado porque obliga a reconstruir estados derivados y aumenta el riesgo de inconsistencias.
- Permitir deshacer únicamente antes de ganar: rechazado porque contradice el requisito crítico.

## Decisión: Separar malas y buenas como proyección del puntaje acumulado

**Justificación**: El valor de negocio es el acumulado; para partidas a 30, las malas y buenas se muestran como segmentos de 15. Se evita guardar dos fuentes de verdad que podrían divergir.

**Alternativas consideradas**:

- Guardar malas y buenas como valores editables independientes: rechazado porque permite estados imposibles.
- Mostrar solo el acumulado: rechazado porque no satisface la distinción requerida para partidas a 30.

## Decisión: LocalStorage versionado mediante un adaptador

**Justificación**: La constitución exige almacenamiento local y migración segura. Un adaptador aislado permite probar la lógica con un almacenamiento falso y cambiar el formato sin acoplar componentes a la API del navegador.

**Alternativas consideradas**:

- Acceso directo al almacenamiento desde componentes: rechazado por incumplir separación de responsabilidades y dificultar pruebas.
- Backend o base externa: rechazado por estar fuera del MVP y por requerir conexión.

## Decisión: Contrato de interfaz basado en acciones explícitas, no gestos

**Justificación**: Botones etiquetados para sumar, restar, deshacer y comenzar partida permiten uso táctil, con mouse, teclado y tecnologías de asistencia. Los fósforos permanecen visuales y no arrastrables.

**Alternativas consideradas**:

- Arrastrar fósforos para puntuar: rechazado explícitamente por el alcance.
- Usar solo color para distinguir estados: rechazado por accesibilidad.

## Decisión: Validación en tres niveles

**Justificación**: Las reglas críticas se prueban como funciones de dominio; persistencia se prueba con un adaptador controlado; los flujos visibles se prueban con React Testing Library. Así se cubren exactitud, recuperación e interacción.

**Alternativas consideradas**:

- Pruebas únicamente visuales/manuales: rechazado porque no garantiza límites ni reversibilidad.
- Pruebas únicamente de componentes: rechazado porque dejaría sin verificar el dominio aislado y la persistencia.
