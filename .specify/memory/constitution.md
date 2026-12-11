<!--
Sync Impact Report
- Version change: scaffold sin versión → 1.0.0
- Modified principles: placeholders del scaffold → 11 principios de Anotador Truco
- Added sections: Restricciones técnicas y de producto; Flujo de desarrollo y calidad
- Removed sections: ninguna; se conservaron Core Principles y Governance
- Follow-up TODOs: completar RATIFICATION_DATE cuando se confirme la fecha de adopción
-->

# Anotador Truco Constitution

## Core Principles

### I. Simplicidad y facilidad de uso

La interfaz DEBE permitir registrar y consultar el resultado de una partida de truco
con el mínimo de pasos y carga cognitiva. Los flujos principales DEBEN ser visibles,
comprensibles y consistentes; toda complejidad adicional DEBE justificarse por una
necesidad de usuario verificable.

Justificación: el producto acompaña una partida presencial y no debe distraer ni exigir
conocimientos técnicos.

### II. Mobile First y compatibilidad multiplataforma

El diseño y la implementación DEBEN priorizar iPhone y pantallas táctiles pequeñas.
La aplicación DEBE seguir siendo funcional en Android y en navegadores de escritorio,
con controles adaptados tanto a interacción táctil como a mouse y teclado cuando
corresponda.

Justificación: el uso principal ocurre desde teléfonos, pero la experiencia no debe quedar
limitada a un único fabricante o factor de forma.

### III. Offline First

Después de la carga inicial, las funciones de anotar, consultar y modificar partidas
DEBEN funcionar sin conexión a internet. La aplicación DEBE comunicar de forma clara
cualquier operación que requiera red y NO DEBE depender de un backend para el uso
normal del MVP.

Justificación: una partida puede desarrollarse en lugares con conectividad limitada o nula.

### IV. Persistencia automática y reversibilidad

Cada cambio de puntuación, estado o datos de una partida DEBE persistirse
automáticamente en el dispositivo. El historial DEBE conservar las partidas guardadas.
Las modificaciones DEBEN poder deshacerse o revertirse incluso después de finalizar
una partida, sin perder el estado previo de manera irreversible por una acción común.

Justificación: registrar tanteos manualmente puede producir errores y el usuario necesita
corregirlos sin temor a perder el historial.

### V. Arquitectura modular

La aplicación DEBE separar la interfaz, la lógica de negocio y la persistencia mediante
módulos con responsabilidades claras. Las reglas de puntuación DEBEN poder probarse
sin depender del DOM, del navegador ni de LocalStorage; los adaptadores de persistencia
DEBEN poder sustituirse sin reescribir la interfaz.

Justificación: la separación reduce el acoplamiento y facilita mantener y verificar el MVP.

### VI. Calidad verificable

El proyecto DEBE usar Vitest, React Testing Library y ESLint. Las pruebas DEBEN cubrir
especialmente las reglas de puntuación, los límites y transiciones de una partida, la
persistencia automática y la recuperación de partidas tras recargar la aplicación.
Los cambios que alteren comportamiento DEBEN incluir o actualizar pruebas relevantes.

Justificación: los errores de puntuación y de recuperación afectan directamente la
confianza en el resultado de una partida.

### VII. Tecnologías acotadas al MVP

El MVP DEBE implementarse con React, JavaScript ES6+, Vite, CSS, LocalStorage, Service
Worker y Web App Manifest. NO DEBE utilizar TypeScript, backend ni bases de datos
externas. Toda dependencia adicional DEBE aportar una necesidad concreta y documentada
que no pueda resolverse razonablemente con la plataforma o las herramientas existentes.

Justificación: un conjunto tecnológico pequeño mantiene el producto portable, auditable y
adecuado para una PWA gratuita.

### VIII. Accesibilidad e interacción inclusiva

La interfaz DEBE usar HTML semántico, foco visible, nombres accesibles para controles,
contraste suficiente y objetivos táctiles utilizables. Las operaciones esenciales NO
DEBEN depender exclusivamente del color, de gestos complejos ni de una única forma de
entrada.

Justificación: una anotación rápida debe ser posible para personas con distintas
capacidades y dispositivos de entrada.

### IX. Distribución gratuita como PWA

La aplicación DEBE poder instalarse como PWA y distribuirse gratuitamente mediante
GitHub Pages. El Web App Manifest y el Service Worker DEBEN mantenerse coherentes con
la identidad, el alcance y el comportamiento offline de la aplicación.

Justificación: el MVP busca disponibilidad amplia sin publicidad, cuentas obligatorias ni
costos operativos de backend.

### X. Desarrollo guiado por especificaciones y Git

Las funcionalidades DEBEN definirse mediante Spec-Driven Development (SDD) antes de
implementarse, con especificación, plan y tareas consistentes. Los cambios DEBEN
gestionarse mediante Git, con commits enfocados y trazables a la especificación o a
una corrección claramente identificada.

Justificación: la documentación de decisiones y el historial de cambios reducen la
ambigüedad y permiten revisar la evolución del producto.

### XI. Evitar sobreingeniería

El equipo DEBE preferir la solución más simple que satisfaga la especificación, la
calidad requerida y las restricciones del MVP. NO DEBE introducir abstracciones,
dependencias, capas o configuraciones por anticipación; toda complejidad no evidente
DEBE incluir una justificación en la especificación o en la revisión del cambio.

Justificación: limitar el alcance protege la velocidad de entrega y la mantenibilidad de
una aplicación pequeña y local.

## Restricciones técnicas y de producto

Anotador Truco es una PWA gratuita y sin publicidad para anotar partidas de truco
argentino. El almacenamiento local es la fuente de verdad del MVP en cada dispositivo.
La aplicación DEBE tratar los datos existentes como valiosos: los cambios de esquema o
de formato DEBEN contemplar compatibilidad o migración segura antes de desplegarse.

El alcance del MVP NO incluye sincronización entre dispositivos, cuentas de usuario,
servicios de servidor ni bases de datos externas. Cualquier ampliación de ese alcance
requiere una modificación explícita de esta constitución o de la especificación
correspondiente.

## Flujo de desarrollo y calidad

Cada cambio DEBE pasar por estas verificaciones proporcionales a su alcance:

- La especificación, el plan y las tareas DEBEN reflejar el comportamiento pretendido.
- ESLint DEBE ejecutarse sin errores introducidos por el cambio.
- Las pruebas Vitest y React Testing Library relevantes DEBEN ejecutarse y pasar.
- Los flujos críticos DEBEN verificarse en una vista móvil y, cuando afecte la
  interacción, con interacción táctil y mouse.
- Los cambios de persistencia, recuperación, Service Worker o Manifest DEBEN revisarse
  explícitamente por su impacto offline y por la posibilidad de recuperar datos.

Las revisiones DEBEN comprobar el cumplimiento de los principios aplicables y rechazar
complejidad no justificada, regresiones de accesibilidad o dependencias fuera del
alcance del MVP.

## Governance

Esta constitución prevalece sobre convenciones informales del proyecto. Toda enmienda
DEBE documentar su motivación, el impacto sobre principios existentes y cualquier
migración necesaria. La propuesta DEBE revisarse junto con las especificaciones,
planes, tareas y pruebas afectadas antes de incorporarse al repositorio.

La versión usa SemVer:

- MAJOR para eliminar o redefinir de forma incompatible un principio o una restricción.
- MINOR para agregar un principio o ampliar materialmente el alcance normativo.
- PATCH para aclaraciones, correcciones de redacción o cambios no semánticos.

Cada revisión de una funcionalidad DEBE incluir una comprobación de cumplimiento de
esta constitución. Las excepciones temporales DEBEN quedar documentadas con alcance,
justificación, responsable y condición de resolución; no pueden convertirse en
dependencias implícitas.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): confirmar fecha de adopción | **Last Amended**: 2026-12-11
