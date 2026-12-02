# Etapa 23 — Fichas individuales y visor de imágenes

Se refinó la consulta individual de fotografías y documentos mediante una presentación de lámina enmarcada y una columna editorial para el título y la descripción existentes. La ficha indica únicamente el tipo general de pieza (fotografía o documento); no incorpora fechas, procedencias, créditos ni datos nuevos.

El visor conserva la ampliación y la comparación Antes/Ahora. Se mantiene el control deslizante original de 0 a 100, los botones para mostrar cada extremo, las dos imágenes superpuestas y el divisor. Se mejoró la lectura del título y la descripción original en el visor, se añadió un indicador porcentual de zoom y un control para volver al encuadre completo. Los límites de zoom siguen siendo 100–400 %.

Se conserva la devolución del foco al control que abrió el visor, la navegación por teclado del control deslizante, los objetivos táctiles, la adaptación móvil y los modos de movimiento reducido y colores forzados.

No se modificaron fotografías, textos históricos ni registros de `js/datos.js`. No se agregaron fuentes, procedencias, autorías, créditos ni imágenes externas.

## Verificación

Ejecutar desde la raíz del proyecto:

```sh
node pruebas/etapa-23-fichas-y-visor.mjs
```

La prueba comprueba la estructura de las fichas, la presentación de descripciones, controles de zoom y conservación del comparador. No sustituye una inspección visual real en navegador ni una auditoría con lectores de pantalla.
