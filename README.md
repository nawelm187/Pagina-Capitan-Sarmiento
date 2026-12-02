# Memoria de Capitán Sarmiento

## Museo inmersivo (versión actual)

`index.html` abre el **museo digital inmersivo**: un recorrido por las vías del tiempo (1586–2011) en seis salas, con fotografías que se «revelan», trenes animados, sonido de vapor sintetizado, buscador, línea del tiempo, glosario, audioguía, juegos, boleto y postales descargables, en español, inglés e italiano. Funciona **sin conexión** y sin cuentas ni cookies. El **archivo accesible anterior** (línea de tiempo, libro, glosario, versión para lectores de pantalla) sigue disponible en `archivo.html`.

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Estructura del museo. |
| `css/museo.css` | Estilos del museo. |
| `js/museo.js` | Lógica del museo (salas, animaciones, juegos, sonido, buscador, audioguía, idiomas). |
| `js/datos.js` | **Todo el contenido histórico** (hitos, documentos, fotos, capítulos, glosario). Es compartido con `archivo.html`. |
| `js/traducciones.js` | Traducciones al inglés e italiano (se cargan solo al elegir esos idiomas). |
| `js/testimonios.js` | Testimonios de vecinos (la sala «Voces del pueblo» aparece sola cuando hay al menos uno). |
| `js/fotosdata.js` | Miniaturas de las fotos para las postales descargables. |
| `js/vendor/gsap.min.js` | GSAP 3.13.0 (animación), licencia estándar de GSAP. |
| `fonts/` | Tipografías con licencia SIL OFL y sus textos. |
| `pruebas/museo_smoke.py` | Prueba automática del museo (Python + Playwright). |
| `docs/MUSEO-INMERSIVO.md` | Guía de mantenimiento del museo. |

Para publicar: `PUBLICAR-EN-GITHUB.md`. Para revisar en celular: `LISTA-DE-PRUEBA-CELULAR.md`. Historial completo: `CAMBIOS-MUSEO-INMERSIVO.md`.

---

## Archivo accesible anterior (`archivo.html`)

Archivo web de fotografías y documentos históricos de Capitán Sarmiento. Es una presentación estática y autónoma: no necesita internet, instalación, cuenta ni servidor.

## Abrir la presentación sin conexión

1. Descomprimí la carpeta completa `memoria-capitan-sarmiento` en la computadora o en un pendrive. No abras `index.html` desde la vista previa del ZIP.
2. En Windows, hacé doble clic en `ABRIR-MUSEO.bat`. También podés abrir `index.html` directamente.
3. En macOS, abrí `ABRIR-MUSEO.command`; en Linux, ejecutá `ABRIR-MUSEO.sh`.
4. Para mostrarla a pantalla completa, presioná `F11` en el navegador.

Todos los recursos de ejecución están dentro de esta carpeta: fotografías, documentos, tipografías, estilos y JavaScript. La política de seguridad del documento bloquea conexiones de red, marcos externos y recursos remotos. La búsqueda es local. La lectura en voz alta solo utiliza voces españolas instaladas localmente; si el equipo no tiene una, el texto permanece disponible.

**Importante:** no copies solo `index.html`. Conservá juntos `css/`, `js/`, `img/` y `fonts/` para que funcionen todas las secciones.

## Estructura

| Archivo | Para qué sirve |
|---|---|
| `js/datos.js` | **Todo el contenido**: títulos, descripciones, fechas, lugares y fotos actuales. Es el único archivo que hace falta tocar para editar textos. |
| `js/app.js` | Lógica del sitio (páginas, búsqueda, visor). |
| `css/estilos.css` | Estilos. |
| `index.html` | Estructura base. |
| `fonts/` | Letras propias (licencia SIL OFL, con sus textos). |
| `docs/` | Informe de accesibilidad. |
| `pruebas/` | Pruebas opcionales en navegador real. |
| `img/` | Copias de consulta (hasta 1600 px, sin metadatos). |
| `originales/` | Imágenes tal como llegaron. No se editan. |
| `ABRIR-MUSEO.bat` / `.command` / `.sh` | Accesos directos para abrir la presentación local en cada sistema. |

## Editar el título, la descripción u otros datos de una foto

1. Abrí `js/datos.js` y buscá la foto por su título, o por el número de su archivo (por ejemplo `238430`).
2. Cambiá solo el texto entre comillas. Cada dato tiene al lado un comentario que explica para qué sirve.
3. Guardá y recargá la página.

Si un texto necesita comillas dobles, usá «así» o escribilas `\"así\"`.

Los campos de cada foto:
`id` (la dirección de la ficha), `archivo`, `ancho` y `alto` (en píxeles), `titulo`, `descripcion` (corta), `miniatura` (versión liviana para las listas, o `null`), `encuadre` (qué parte de la foto se ve en las listas, por ejemplo `"50% 0%"`), `epoca` (época aproximada, o `null`), `textoAlternativo` (lo leen los lectores de pantalla), `coleccion`, `destacada` (`true` = aparece en el inicio) y `actual` (`null` si no tiene foto actual).

## Agregar una foto nueva

1. Copiá la imagen a `img/`. Si mide más de 640 px de ancho, guardá además una copia de 640 px en `img/min/` y anotala en `miniatura`: así las listas cargan rápido en celulares.
2. En `js/datos.js`, duplicá un bloque `{ ... }` de `FOTOS`, pegalo al final de la lista y cambiá sus datos. `ancho` y `alto` salen de las propiedades de la imagen.

Para documentos, el procedimiento es el mismo en `DOCUMENTOS`.

## Historia

La página Historia sale de `js/datos.js`: `RESUMEN` es la lista de frases de «En pocas palabras»; `HISTORIA` tiene los apartados, cada uno con un `titulo`, los `parrafos` completos y su versión de lectura fácil en `facil`; `GLOSARIO` tiene las palabras difíciles. Para agregar uno, duplicá un bloque.

## Lengua de señas argentina (LSA)

El sitio está preparado para mostrar un video en LSA junto a cualquier foto, documento, apartado de Historia o hecho de la línea de tiempo: se agrega una línea `lsa: { video: "lsa/archivo.mp4" }` en `js/datos.js`. Todavía no hay videos. La guía completa, con cómo grabarlos y prepararlos, está en `docs/LENGUA-DE-SENAS.md`, y los guiones para quien interprete, en `docs/GUIONES-LSA.md`.

## Línea de tiempo

Es una línea horizontal de años, abajo: al elegir un año aparece, arriba, todo lo que pasó ese año, con sus imágenes y documentos. Un hecho puede llevar fotos del archivo relacionadas con el tema (`relacionadas`). La dirección guarda el año (`#/linea-de-tiempo/1884`). Debajo hay un desplegable con todos los hechos en una lista.

Se arma sola con los bloques de `HITOS` (hechos sin imagen) y con los documentos que tienen `fecha` y `anio`. Para sumar un hecho, duplicá un bloque de `HITOS` y completá `anio` (para ordenar), `fecha` (como se muestra), `titulo` y `descripcion`. Cada hecho se presenta con su fecha, título y descripción.

## Agregar o cambiar la foto actual (barra Antes / Ahora)

1. Copiá la foto actual a `img/` (por ejemplo `img/actual-estacion.jpg`).
2. En el bloque de la foto antigua, reemplazá `actual: null` por:

```js
actual: {
  archivo: "img/actual-estacion.jpg",
  textoAlternativo: "Descripción de la foto actual",
  posicion: "50% 50%",
},
```

`posicion` elige qué parte de la foto actual queda a la vista cuando se recorta para igualar el encuadre de la antigua (horizontal y vertical, en %). Si la foto actual es mucho más ancha que la antigua, probá valores como `"30% 50%"` o `"70% 50%"` hasta que coincida.
Las fotos con `actual` muestran «Con foto actual» en el archivo y una barra al ampliarlas.

## Accesibilidad

**Para entender el contenido**
- **Libro histórico** en Historia: 17 capítulos en dobles páginas, con portada, folios, índice, giro de página, botones anterior/siguiente, flechas del teclado y gesto horizontal. La navegación no guarda ni transmite el recorrido.
- **Lectura fácil** en Historia: cada capítulo tiene una versión de frases cortas, con una idea por frase (campo `facil` de `HISTORIA`). Se activa con un botón en la página o desde «Accesibilidad».
- **Palabras difíciles** (glosario) con 37 términos y una **línea de tiempo horizontal**: se elige un año, se arrastra la línea o se usan las flechas, y debajo aparece todo lo de ese año.
- Íconos junto a cada opción del menú y una guía, **Cómo usar el sitio**, en lenguaje simple.

**Para ver y leer mejor**
- Texto en cinco niveles (hasta «Gigante»), botones «Agrandar texto» y «Achicar texto» en cada página, letra fácil de leer (Atkinson Hyperlegible), negrita, más espacio entre letras y líneas, líneas más cortas y regla de lectura.
- Fondo automático, claro u oscuro; alto contraste; sin colores; cinco fondos suaves (blanco, amarillo, verde, azul y gris). Respeta el contraste alto del sistema y el modo de colores forzados de Windows.
- Enlaces y títulos resaltados, listas solo con texto, impresión limpia.

**Para escuchar**
- **Escuchar esta página**: lectura en voz alta con la voz del dispositivo, bloque por bloque, marcando en pantalla lo que se lee, con velocidad elegible. Siempre visible; si no hay voz o no suena, muestra un aviso.
- **Búsqueda local por texto** en el archivo; no solicita el micrófono ni envía audio.

**Para moverse**
- Botón **Volver**, **Volver arriba**, enlace «Saltar al contenido» y foco que va al título de cada página.
- Marco grueso de foco, botones y enlaces más grandes, cursor grande y una **barra de botones fija abajo** (Volver, Inicio, Escuchar y Accesibilidad) para usar con una mano.
- Todo se maneja con teclado (Tab, Enter, Escape), el divisor Antes / Ahora tiene botones además de la barra, y los botones tienen texto visible para el control por voz.

**Todo se guarda en el dispositivo.** Hay dos «Ajustes rápidos» (Lectura cómoda y Máxima visibilidad) y «Restablecer todo».

**Informe completo:** `docs/ACCESIBILIDAD.md` (hallazgos, correcciones, cobertura y pendientes). Las pruebas en navegador real están en `pruebas/` (ver su `LEEME.md`).

**Cómo se verificó:** se mantienen las auditorías de accesibilidad documentadas en `docs/ACCESIBILIDAD.md`. La autonomía sin conexión se valida por separado con `node pruebas/etapa-33-offline.mjs`. No hubo auditoría externa ni prueba con lectores de pantalla o personas con discapacidad: eso sigue pendiente.

**Límites conocidos:** no hay videos ni audios de LSA; los documentos manuscritos son imágenes y todavía no tienen transcripción (solo una descripción); la lectura en voz alta depende de que el dispositivo tenga una voz española instalada localmente.

Los estilos están al final de `css/estilos.css`; la lógica, en `js/app.js` (secciones «Botón Volver», «Ajustes de accesibilidad» y «Lectura en voz alta»).

## Publicar en GitHub Pages

1. Subí el contenido de esta carpeta a un repositorio.
2. En el repositorio: Settings, Pages, «Deploy from a branch», rama `main`, carpeta `/ (root)`.
3. Esperá unos minutos y abrí la dirección que muestra GitHub.

La presentación normal se abre directamente desde `index.html` y funciona con `file://`. No hace falta ejecutar `python3 -m http.server`; un servidor local es opcional para tareas de desarrollo, no un requisito de la exposición.

## Etapa 17 — Memoria cultural y cuidado editorial

El inicio incorpora una composición ornamental contemporánea, identificada como tal y no presentada como reconstrucción histórica. La presentación pública de fotografías y acontecimientos se limita a títulos y descripciones, sin atribuciones, procedencias, fuentes ni explicaciones adicionales.


## Etapa 18 — presentación limpia y memoria cultural

La presentación pública de las fotografías y los acontecimientos se limita a título y descripción. Las fichas no muestran autorías, procedencias, atribuciones institucionales, fuentes ni notas de contexto. La línea de tiempo conserva la fecha como dato necesario para ordenar los acontecimientos. La página «Acerca» describe únicamente el propósito general del sitio, su accesibilidad y privacidad.

## Etapa 19 — identidad visual y cronología

La etapa 19 refina la presentación general y la línea del tiempo sin eliminar secciones ni cambiar el contenido histórico. Se conserva la estética cálida de archivo —papel, tinta, serifas, bronce y el recorrido ferroviario— con una jerarquía más clara, tarjetas mejor enmarcadas, panel anual más legible y una lista cronológica completa mejor presentada. La cabecera de la cronología muestra cantidades calculadas a partir de los registros existentes. No se incorporan hechos ni datos históricos nuevos. Ver `docs/ETAPA-19-IDENTIDAD-Y-CRONOLOGIA.md`.


## Etapa 20 — dirección editorial artesanal

La etapa 20 refina el lenguaje visual para que el sitio se sienta como un archivo cultural local diseñado con sensibilidad editorial: se reducen efectos de interfaz genéricos, se recupera el protagonismo de la tipografía y los filetes, se simplifican los marcos fotográficos y se conserva el carácter antiguo de la cronología ferroviaria. No se eliminan secciones ni se modifica el contenido histórico. Ver `docs/ETAPA-20-DIRECCION-EDITORIAL-ARTESANAL.md`.

## Etapa 21 — Lectura editorial

Historia presenta sus apartados como capítulos de lectura, con numeración editorial, jerarquía tipográfica y capitular discreta. Los documentos reciben un marco de lámina de archivo. No se alteran los contenidos históricos ni se agregan datos, créditos o procedencias. Ver `docs/ETAPA-21-LECTURA-EDITORIAL.md`.

## Etapa 22 — Álbum fotográfico

Se mejoró la presentación del archivo y las colecciones con una cuadrícula editorial asimétrica, adaptable a móviles. Las fichas visuales muestran título y descripción; las tarjetas de documentos también muestran ambos campos. El visor conserva sus funciones de ampliación y la comparación Antes/Ahora: el control deslizante, los botones de extremos, el rango 0–100 y la superposición de las dos fotografías siguen presentes. Se añadió una lectura porcentual y un indicador discreto en el divisor. No se modificaron los datos ni se añadieron fuentes, créditos, procedencias o imágenes externas. Ver `docs/ETAPA-22-ALBUM-FOTOGRAFICO.md` y ejecutar `node pruebas/etapa-22-album-fotografico.mjs` desde la carpeta del proyecto.

## Etapa 23 — Fichas individuales y visor

Las fichas individuales se presentan como láminas enmarcadas con una lectura editorial del título y la descripción. El visor muestra la descripción original, incorpora un indicador de zoom y permite volver al encuadre completo. Se conserva íntegramente el comparador Antes/Ahora: barra de rango 0–100, superposición de ambas imágenes, divisor y botones para ver cada extremo. No se modificaron los datos históricos ni se añadieron fuentes, créditos, procedencias o imágenes externas. Ver `docs/ETAPA-23-FICHAS-Y-VISOR.md`.

## Etapa 24 — Navegación del visor

El visor permite recorrer fotografías o documentos mediante botones anterior/siguiente y flechas del teclado, con posición anunciada y extremos desactivados. Al cerrar tras cambiar de pieza, se abre la ficha de la última consultada. El comparador Antes/Ahora conserva su control original. Ver `docs/ETAPA-24-NAVEGACION-DEL-VISOR.md` y ejecutar `node pruebas/etapa-24-navegacion-visor.mjs`.

## Etapa 25 — Continuidad del recorrido

Al abrir una pieza desde Archivo, Documentos o Colecciones, se conserva el punto de origen. Al volver, se recuperan la búsqueda, el filtro, la posición de lectura y el foco sobre la pieza consultada. Las migas reflejan la sección de origen y se actualizan si se recorren otras piezas desde el visor. No se modifican los datos históricos ni la comparación Antes/Ahora. Ver `docs/ETAPA-25-CONTEXTO-DE-NAVEGACION.md` y ejecutar `node pruebas/etapa-25-contexto-de-navegacion.mjs`.


## Cronología ferroviaria: ilustración y funcionamiento

La línea de tiempo utiliza una locomotora vectorial integrada en `js/app.js`. Es una ilustración de navegación, no una reconstrucción de un modelo ferroviario documentado. Se desplaza entre años y anima ruedas y bielas al cambiar de estación. No requiere WebGL ni conexiones a CDN. El antiguo prototipo Three.js se retiró porque dependía de una biblioteca remota y no formaba parte de la presentación.

## Etapa 27 — Línea de tiempo editorial inmersiva

La cronología conecta la navegación por años con las piezas reales del archivo. La locomotora vectorial se desplaza entre estaciones y anima sus partes móviles sin depender de WebGL o servicios externos. Se mantienen los datos originales y la identidad visual del archivo. Ver `docs/ETAPA-27-LINEA-DE-TIEMPO-EDITORIAL.md`.

## Etapa 28 — Integridad del archivo visual

Se incorpora una auditoría de correspondencia entre catálogo y recursos: existencia, dimensiones, proporciones de miniaturas, textos alternativos, archivos sin asociación y huellas SHA-256 de datos, imágenes, originales y fuentes. No modifica la presentación pública. Ver `docs/ETAPA-28-INTEGRIDAD-DEL-ARCHIVO.md` y ejecutar `node pruebas/auditoria-recursos-archivo.mjs`.


## Etapa 30 — El archivo como experiencia de visita

La portada se organiza como una visita por las salas del archivo. Usa la fotografía destacada, las cinco parejas de imágenes históricas y actuales ya vinculadas, los cuatro documentos originales y las cinco secciones existentes. El visor a pantalla completa adopta un fondo sobrio de sala tomado de la tinta de la paleta original. Se retira el paisaje ornamental y no se agregan imágenes, datos, colores, filtros ni herramientas de seguimiento. Ver `docs/ETAPA-30-EL-ARCHIVO-COMO-EXPERIENCIA.md` y ejecutar `node pruebas/etapa-30-experiencia-visita.mjs`.

## Etapa 31 — Relato inmersivo

La página Historia se convierte en un recorrido por capítulos con índice activo y progreso de lectura local, sin seguimiento externo. Las fechas de los capítulos conectan con la línea de tiempo y los acontecimientos permiten regresar al capítulo correspondiente. Se integran fotografías existentes en los capítulos sobre estación, fundación, iglesia, autonomía, economía e identidad, con advertencias explícitas cuando una atribución es presunta, la fecha no está confirmada o el acto no puede identificarse. Los cuatro documentos existentes se presentan al cierre del relato. No se agregan imágenes ni información histórica y no se modifica `js/datos.js`. Ver `docs/ETAPA-31-RELATO-INMERSIVO.md` y ejecutar `node pruebas/etapa-31-relato-inmersivo.mjs`.


## Etapa 32 — Museo digital en forma de libro

La página Historia pasa a una experiencia de libro abierto. La portada emplea una fotografía que ya existe en el catálogo. Los 17 capítulos se presentan como dobles páginas con folios consecutivos; el texto de cada capítulo se distribuye entre ambas páginas sin reescritura ni pérdida. Las piezas fotográficas se incorporan únicamente donde ya existe una relación editorial declarada y los hitos enlazan con su año en la cronología. Los cuatro documentos originales se conservan como apéndice del relato.

El cambio de capítulo utiliza una hoja 3D de CSS en escritorio y una transición breve adaptada a la lectura vertical en móvil, con navegación anterior/siguiente, índice desplegable, flechas del teclado y gesto horizontal táctil. Se conserva la lectura fácil, la lectura en voz alta, el visor de originales y los enlaces profundos desde la cronología. Las transiciones se desactivan con `prefers-reduced-motion`. No se añaden datos, fotografías, ilustraciones, tipografías, colores ni servicios externos; tampoco se incorpora seguimiento de visitantes. Ver `docs/ETAPA-32-MUSEO-DIGITAL-EN-FORMA-DE-LIBRO.md` y ejecutar `node pruebas/etapa-32-museo-libro.mjs`.

## Etapa 33 — Presentación autónoma sin conexión

El museo se puede abrir directamente desde `index.html` en una computadora sin internet ni servidor. Todos los recursos necesarios están en la carpeta. La política CSP bloquea conexiones de red, iframes, objetos y workers externos. Se retiró el dictado por micrófono y el prototipo Three.js que dependía de una CDN; la búsqueda se ejecuta localmente y la lectura en voz alta solo usa voces españolas instaladas en el dispositivo. Se agregaron lanzadores para Windows, macOS y Linux e instrucciones de sala. Ver `docs/ETAPA-33-PRESENTACION-OFFLINE.md` y ejecutar `node pruebas/etapa-33-offline.mjs`.
