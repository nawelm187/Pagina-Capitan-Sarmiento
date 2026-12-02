# Etapa 27 — Línea de tiempo editorial inmersiva

## Objetivo

Convertir la cronología en una experiencia de consulta y recorrido visual, sin alterar la identidad general del sitio ni añadir información histórica que no exista en los datos.

## Dirección visual

- Se conserva la paleta original del proyecto y sus tipografías locales.
- La apertura utiliza una fotografía ya catalogada del archivo: `calle-arbolada-con-comercios`, titulada «Centro de la ciudad (1925–1935)».
- La imagen conserva su archivo, descripción, texto alternativo y enlace a su ficha. No se aplica un filtro que modifique su apariencia.
- La cronología se presenta como un recorrido ferroviario editorial: la vía estructura la navegación, los años actúan como estaciones y el tren acompaña visualmente el año elegido.
- La locomotora es una ilustración vectorial original de navegación. No identifica un modelo histórico ni se presenta como material documental.
- Los acontecimientos, documentos, fechas, descripciones y relaciones del archivo permanecen intactos.
- El recorrido mantiene una jerarquía sobria: primero orientación, luego selección temporal y finalmente lectura del registro elegido. No se añaden adornos sin una función de navegación o contexto.

## Cambios funcionales y de presentación

- Apertura editorial con rango temporal y conteos calculados directamente desde `HITOS` y `DOCUMENTOS`.
- La pista de años aparece antes del registro seleccionado, de modo que el mecanismo de exploración se entiende antes de usarlo.
- El año activo permanece visible y la locomotora se desplaza sobre la pista cuando el visitante cambia de estación.
- La pista acompaña el movimiento solo cuando el año seleccionado se acerca al borde visible; así los cambios entre años próximos se perciben como un recorrido y no como una interfaz que recentra todo en cada clic.
- La ilustración tiene ruedas, bielas y vapor animados únicamente durante el cambio de estación. Respeta `prefers-reduced-motion`.
- La ilustración funciona sin WebGL, Three.js, CDN ni conexión externa. El prototipo 3D anterior se retiró del paquete en la Etapa 33 porque dependía de una biblioteca remota y no se utilizaba en la experiencia pública.
- Cada año presenta una ficha de lectura con su fecha, tipo de registro, numeración editorial y piezas relacionadas.
- Las fotografías y documentos vinculados siguen enlazando a sus fichas originales.
- Se conserva la navegación mediante clic, teclado, arrastre y botones de año anterior/siguiente.
- Se conserva la lista cronológica completa como alternativa lineal.
- Se mantienen los accesos al archivo fotográfico y al archivo documental.
- Los enlaces directos conservan el año seleccionado en `#/linea-de-tiempo/<año>`.

## Materiales protegidos

No se modificaron `js/datos.js`, las fotografías, los documentos originales, las miniaturas, las fuentes ni las rutas de los materiales del archivo. La fotografía de apertura ya formaba parte de `FOTOS`. La paleta raíz se mantiene igual a la etapa 25:

```css
--bg: #f5efe3;
--surf: #ece4d4;
--ink: #1f1c18;
--mut: #5c554a;
--line: #d3c8b3;
--acc: #6a1b2a;
--onacc: #fbf6ec;
```

## Referencias de diseño e investigación

Las referencias se utilizaron para definir principios de interacción, no para copiar su estética ni importar sus imágenes.

- **MARCHIVUM Timeline**: una cronología tridimensional conecta los capítulos de la historia local con el contexto de acontecimientos más amplios. Se toma como referencia la orientación temporal y la navegación entre capítulos; no se reproduce su implementación WebGL. [Proyecto y descripción](https://rulesrulesrules.studio/project/marchivum-timeline).
- **Chicago00**: articula experiencias inmersivas a partir de fotografías, películas y sonidos de un archivo histórico, vinculándolos con lugares y relatos concretos. Se toma como principio que la inmersión debe nacer de las piezas del archivo y su contexto, no de una escenografía genérica. [Proyecto](https://geoffreyalanrhodes.com/Chicago00/).
- **100 Objects from Finland**: combina línea temporal, mapa y vista general; mantiene el año como punto de orientación y permite pasar de una pieza a la colección completa. Se toma la continuidad entre selección temporal y lectura del objeto. No se agrega un mapa a este proyecto porque los datos actuales no contienen ubicaciones geográficas para todos los registros. [Caso de estudio](https://www.haam.co/en/case-studies/100-objects-from-finland).
- **TimeMap**: relaciona momentos, lugares y referencias culturales mediante un sistema de orientación claro. Se toma como criterio la relación explícita entre tiempo y contexto, sin inventar coordenadas o vínculos que el archivo no proporciona. [Proyecto](https://chiaraalduini.it/pages/timemap.html).
- **Olivia Vane, Royal College of Art — Timeline design for visualising cultural heritage data**: analiza distintos enfoques de visualización y sostiene que el diseño debe adecuarse al conjunto de datos, al público y al objetivo de consulta. Se toma este criterio para evitar una línea de tiempo automática genérica. [Investigación](https://researchonline.rca.ac.uk/4325/).

## Archivos modificados

- `js/app.js`
- `css/estilos.css`
- `index.html` (se desactiva la carga remota del prototipo 3D)
- `README.md`

También se incorpora esta documentación y se conserva `ETAPA-26-CONTEXTO-DOCUMENTAL-CRONOLOGIA.md`.

## Verificación y límites

Comprobaciones ejecutables en este paquete:

1. Sintaxis de `js/datos.js` y `js/app.js`.
2. Identificadores únicos y relaciones entre acontecimientos, fotografías y documentos.
3. Existencia y lectura de todas las imágenes referenciadas.
4. Integridad de miniaturas, originales, fuentes y recursos locales.
5. Conservación byte a byte de `js/datos.js`, `img/`, `originales/` y `fonts/` frente a la base de esta etapa.
6. Ausencia de carga de Three.js/CDN en la página pública.
7. Pruebas existentes de interacción de cronología, reflujo, foco, movimiento reducido y colores forzados (se incluyen en `pruebas/`).

**Límite de validación:** la navegación local en Chromium de este entorno está bloqueada por el propio entorno (`ERR_BLOCKED_BY_ADMINISTRATOR`). Por ese motivo no se declara una nueva inspección visual automatizada ni una ejecución completa de las pruebas de navegador sobre esta revisión. Las capturas previas del proyecto sirven como referencia de la base, no como certificación de esta modificación.
