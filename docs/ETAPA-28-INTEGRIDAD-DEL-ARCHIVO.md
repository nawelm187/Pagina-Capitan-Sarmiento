# Etapa 28 — Integridad y trazabilidad del archivo visual

## Objetivo

Reducir el riesgo de fotografías intercambiadas, recursos ausentes, miniaturas con encuadres incorrectos y modificaciones involuntarias del material documental.

## Alcance

Esta etapa no cambia la composición, la paleta, las tipografías, las animaciones ni la navegación pública. Se concentra en comprobar los materiales existentes y dejar una referencia verificable para las siguientes etapas.

## Controles añadidos

- Verifica que cada fotografía y documento del catálogo tenga identificador, título, descripción y texto alternativo.
- Comprueba la existencia y la cabecera de cada imagen original de consulta, miniatura y fotografía actual.
- Lee las dimensiones declaradas y las contrasta con las dimensiones reales de cada archivo.
- Compara la proporción de las miniaturas con la imagen principal para detectar recortes o sustituciones accidentales.
- Detecta imágenes presentes en `img/` que no estén asociadas al catálogo.
- Conserva una huella SHA-256 de `js/datos.js`, `img/`, `originales/` y `fonts/` en `pruebas/huellas-recursos.json`.
- Comprueba que los materiales protegidos no hayan cambiado respecto de esta base.

## Ejecutar la auditoría

Desde la carpeta `pruebas/` o desde la raíz del proyecto:

```bash
node pruebas/auditoria-recursos-archivo.mjs
```

La auditoría termina con código distinto de cero si detecta un archivo faltante, un cambio no registrado, dimensiones incompatibles o un recurso de imagen sin asociación en el catálogo.

## Actualizar la base de huellas

El manifiesto no debe regenerarse automáticamente. Solo se actualiza cuando se aprueba expresamente una incorporación, sustitución o corrección de fotografías, documentos, fuentes o datos. Después de revisar el material, se recalculan las huellas SHA-256 y se documenta el motivo del cambio.

## Límites

La comprobación de cabeceras y dimensiones no sustituye la inspección visual humana. Una imagen puede ser un archivo válido y, aun así, no corresponder al título o a la descripción de su ficha. Por eso la revisión visual de cada nueva pieza sigue siendo obligatoria antes de publicarla.
