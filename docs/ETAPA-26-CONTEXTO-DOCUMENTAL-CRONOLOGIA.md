# Etapa 26 — Contexto documental de la cronología

## Objetivo

Dar a la línea de tiempo un vínculo visual con el archivo histórico real, sin crear una escenografía ficticia ni presentar una ilustración genérica como si fuera una fotografía de época.

## Cambios

- Se incorporó al encabezado de la cronología la fotografía ya catalogada como `estacion-ferroviaria`.
- La imagen utiliza el registro de `js/datos.js` y el helper `imagen()`, por lo que conserva su ruta, texto alternativo, dimensiones y comportamiento de carga existentes.
- La fotografía enlaza con su ficha del archivo para que el visitante pueda ampliar y consultar el material original.
- La presentación es editorial y sobria: imagen panorámica, pie de foto y separadores con los colores existentes del sitio.
- En pantallas estrechas, la composición pasa a una sola columna.
- Se respetan `prefers-reduced-motion` y `forced-colors`.

## Límites documentales

La fotografía muestra el predio de la estación y vehículos ferroviarios hacia el extremo derecho. La descripción catalogada aclara que no se aprecia una locomotora a vapor. Por ese motivo, esta etapa no recorta ni reutiliza la imagen para simular una locomotora, no agrega datos históricos y no reemplaza la ilustración móvil existente.

## Archivos modificados

- `js/app.js`
- `css/estilos.css`

No se modificaron `js/datos.js`, las fotografías, los documentos, las miniaturas ni los originales.

## Verificación realizada

- Sintaxis JavaScript comprobada con `node --check` para `app.js` y `datos.js`.
- Se comprobó que el registro `estacion-ferroviaria` existe y que su imagen principal está presente.
- Se comprobó que las variables de color raíz coinciden con la etapa 25.
- No se pudo completar una captura automatizada en Chromium en este entorno; por tanto, esta etapa no se declara aprobada visualmente.
