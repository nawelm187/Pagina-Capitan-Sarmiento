# Etapa 22 — Álbum fotográfico

## Objetivo

Mejorar la consulta del archivo visual sin sustituir su identidad editorial artesanal ni alterar los registros originales. La comparación Antes/Ahora es una función protegida: se conserva su estructura y comportamiento, y solo se refuerza la lectura del control.

## Cambios

- Las tarjetas de fotografías muestran exclusivamente su título y descripción, además de la imagen.
- Las tarjetas documentales muestran título y descripción; no se agregan fechas, tipos, procedencias ni créditos a la presentación.
- El archivo y las colecciones adoptan una cuadrícula editorial asimétrica. La alternancia de tamaños se basa en el orden existente y no cambia el orden de lectura ni de navegación.
- En pantallas pequeñas la galería pasa a una columna para mantener legibilidad y evitar miniaturas estrechas.
- El visor conserva ampliación, cierre, retorno de foco, imágenes completas y comparación Antes/Ahora.
- El comparador conserva el rango de 0 a 100, los botones para mostrar cada imagen y la máscara que revela la fotografía actual. Se agrega una lectura porcentual breve y un pequeño indicador visual sobre el divisor.
- El control mantiene su operación nativa con teclado y un área táctil de al menos 44 px.
- Se mantienen los ajustes para movimiento reducido y colores forzados.

## Integridad editorial

No se modificó `js/datos.js`, no se agregaron hechos, fechas, etiquetas, créditos, procedencias ni imágenes externas. No se generaron fotografías nuevas. Se conservan los textos ya existentes.

## Verificación

La prueba `pruebas/etapa-22-album-fotografico.mjs` verifica las tarjetas, la cuadrícula, el modo móvil y las piezas esenciales del comparador. La prueba automatizada no sustituye una inspección visual en navegador real ni una sesión con lectores de pantalla.
