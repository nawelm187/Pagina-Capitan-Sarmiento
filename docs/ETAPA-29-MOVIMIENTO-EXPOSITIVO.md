# Etapa 29 — Movimiento expositivo

## Objetivo

Dar a la cronología una sensación de recorrido por una sala de museo mediante movimiento funcional, pausado y subordinado al contenido. No se incorporan fotografías externas, recreaciones presentadas como documentos ni nuevos datos históricos.

## Criterios de diseño

- Se conserva la paleta, tipografía, estructura y jerarquía de la etapa 28.
- La fotografía de apertura y las piezas vinculadas siguen siendo las del archivo local.
- El tren permanece en reposo en la estación seleccionada. El vapor y el farol aportan una animación ambiental discreta.
- Al cambiar de año, la locomotora se desplaza hacia la estación elegida. La duración se adapta moderadamente a la distancia recorrida; ruedas y bielas acompañan ese movimiento.
- La ficha del año y sus piezas aparecen con una transición breve y escalonada para facilitar la lectura, no para retrasarla.
- Las fotografías reciben una transición mínima al interactuar. No se alteran con filtros ni recortes adicionales.
- La etapa 30 elimina las animaciones ambientales del vapor y el farol para reservar el movimiento a acciones que comunican navegación.
- `prefers-reduced-motion` desactiva las animaciones y transiciones añadidas.
- No se añaden sonidos automáticos, parallax, partículas, cursores personalizados ni efectos que compitan con la consulta documental.

## Archivos modificados

- `js/app.js`: duración proporcional del desplazamiento y transición de ficha; clase visual para el farol de la locomotora.
- `css/estilos.css`: movimiento ambiental, transiciones de entrada y estados reducidos.
- `docs/ETAPA-29-MOVIMIENTO-EXPOSITIVO.md`.
- `pruebas/etapa-29-movimiento-expositivo.mjs`.

## Verificación

Se ejecutaron comprobaciones estáticas de datos, recursos, sintaxis JavaScript, paleta y reglas de movimiento reducido. La prueba de navegador requiere `@sparticuz/chromium`, que no está disponible en el entorno actual; Chromium del sistema quedó bloqueado al intentar capturar la página. Por ello no se declara aprobada una revisión visual ni una prueba de interacción real.
