# Etapa 21 — Lectura editorial y presentación documental

## Objetivo
Mejorar la lectura de Historia y la contemplación de documentos sin sustituir la identidad visual artesanal ni eliminar funcionalidades existentes.

## Cambios
- Cada apartado de Historia se presenta como un capítulo semántico con numeración editorial consecutiva, filete superior y jerarquía tipográfica serif.
- La primera letra del primer párrafo recibe un tratamiento de capitular discreto. No se alteran los textos originales.
- Se conserva el selector de apartados, la lectura fácil, los recursos LSA y el glosario.
- La galería documental recibe un marco específico inspirado en una lámina de archivo, sin recortar ni modificar los originales.
- Se mantienen adaptación móvil, movimiento reducido y colores forzados.

## Límites editoriales
No se añadieron fechas, hechos, fuentes, créditos, procedencias, autorías ni descripciones históricas. La numeración es puramente editorial y no representa una cronología.

## Verificación
Ejecutar desde la raíz del proyecto:

```sh
node pruebas/etapa-21-lectura-editorial.mjs
node pruebas/etapa-20-direccion-editorial.mjs
```

La inspección visual en navegador y las pruebas completas con lectores de pantalla siguen pendientes del QA integral.
