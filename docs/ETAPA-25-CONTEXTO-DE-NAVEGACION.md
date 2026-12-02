# Etapa 25 — Continuidad del recorrido y retorno contextual

La navegación entre el archivo y las fichas individuales conserva ahora el contexto desde el que se abrió cada pieza. Al entrar desde el archivo fotográfico, documentos o colecciones, se guarda la ruta de origen, el enlace de la pieza, la posición vertical y el tipo de material.

Al regresar a la lista se restaura la posición y el foco vuelve al enlace de la pieza consultada. La búsqueda y el filtro por colección permanecen en memoria, de modo que el visitante no tiene que reconstruir su consulta. Las migas de navegación muestran el lugar real desde el que se llegó, por ejemplo «Volver a colecciones».

Si se recorren otras piezas desde el visor, el destino contextual se actualiza con la última pieza. Los contextos que ya no corresponden a la navegación actual se descartan para evitar retornos inesperados. La navegación directa a otras secciones mantiene el comportamiento habitual.

No se modificaron fotografías, documentos, descripciones ni registros de `js/datos.js`. No se agregaron fechas, procedencias, créditos, fuentes ni información histórica.

La comparación Antes/Ahora no se modificó: conserva la superposición de ambas imágenes, el control deslizante 0–100, el divisor y los botones para mostrar cada extremo.

## Verificación

Ejecutar desde la raíz del proyecto:

```sh
node pruebas/etapa-25-contexto-de-navegacion.mjs
```

La prueba estática comprueba el guardado y la restauración del contexto, el foco, las migas y la conservación del comparador. No sustituye la prueba interactiva en navegador, la inspección visual ni la auditoría con lectores de pantalla.
