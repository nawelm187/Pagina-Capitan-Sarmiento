# Etapa 24 — Navegación entre piezas desde el visor

Se incorporó un recorrido secuencial dentro del visor para consultar fotografías y documentos sin regresar a la galería después de cada pieza. Los botones anterior y siguiente muestran la posición dentro de la secuencia y se desactivan en sus extremos. Las flechas izquierda y derecha también permiten avanzar cuando el foco no está en un campo de formulario o en el control Antes/Ahora.

La secuencia mantiene separados los dos conjuntos: fotografías con fotografías y documentos con documentos. Al cambiar de pieza se actualizan la imagen, el título y la descripción originales; el zoom vuelve al encuadre completo. Si la fotografía siguiente cuenta con imagen actual, el comparador se presenta nuevamente en el extremo antiguo para iniciar una comparación limpia. La barra Antes/Ahora, su rango 0–100, las dos imágenes superpuestas y sus botones no se sustituyeron.

Al cerrar después de recorrer otra pieza, el sitio abre la ficha correspondiente a la última pieza consultada. Si no se navegó, se conserva el retorno de foco al control que abrió el visor. Los controles tienen objetivos táctiles, estado accesible, adaptación móvil y estilos para colores forzados y movimiento reducido.

No se modificaron imágenes, textos ni registros de `js/datos.js`. No se añadieron fechas, procedencias, créditos, fuentes ni datos históricos.

## Verificación

Ejecutar desde la raíz del proyecto:

```sh
node pruebas/etapa-24-navegacion-visor.mjs
```

La prueba verifica la navegación, los extremos, el teclado, la sincronización de ficha y la conservación del comparador. No reemplaza una inspección visual real en navegador ni una auditoría completa con lectores de pantalla.
