# Etapa 31 — Relato inmersivo

## Idea rectora

La historia se recorre como un libro documental abierto: cada capítulo tiene su lugar, su avance y sus conexiones con los años de la cronología. Las imágenes originales aparecen en los capítulos en los que pueden aportar contexto. No se fabrican escenas históricas ni se añaden ilustraciones, mapas, fotografías, documentos, fuentes tipográficas o información factual.

## Decisiones de experiencia

### 1. El relato como recorrido

- Se conserva el contenido íntegro de `HISTORIA`, sus 17 capítulos, la versión de lectura fácil y la función de lectura en voz alta ya existente.
- Se incorpora un índice de capítulos. En escritorio acompaña la lectura; en pantallas angostas se convierte en una navegación horizontal compacta.
- El índice indica el capítulo que atraviesa el centro de la pantalla y muestra el progreso solo en el navegador de la persona. No escribe cookies, perfiles ni registros de uso y no envía datos.
- Las entradas directas `#/historia/<n>` permiten abrir el relato en un capítulo concreto.

### 2. Imágenes en su contexto, no como decoración

- La estación utiliza la foto enlazada por el hito de 1882. La ficha advierte que el registro fotográfico corresponde a 1910–1940 y no muestra el día de la inauguración.
- San Carlos utiliza las dos fotografías vinculadas al hito de inauguración: 1930 y 1998. Se aclara que ambas son posteriores al acontecimiento de 1891.
- La fundación incorpora la imagen cuya identificación como primera casa/rancho es presunta, y advierte que no es una fotografía de la fundación de 1884.
- La autonomía incorpora el registro que el propio catálogo describe como la primera junta para separarse de Arrecifes; se conserva la indicación de que la fecha no está confirmada.
- La economía incorpora la vista del Banco de la Nación y la calle comercial. La nota aclara que son fragmentos del paisaje urbano, no un registro total de la actividad económica.
- Fiestas e identidad incorpora el acto público de la década de 1960 con una aclaración visible: la descripción del archivo no permite identificar qué acto fue.

Las relaciones explícitas de estación e iglesia se toman de `HITOS[].relacionadas`. Las demás piezas se seleccionan por el contenido literal de su ficha, con su título, fecha y nota de incertidumbre visibles. La foto se abre en el visor original; no se recorta ni se filtra.

### 3. Historia y cronología conectadas

- Las fechas que el catálogo ya vincula con capítulos se muestran como enlaces a `#/linea-de-tiempo/<año>`.
- Los acontecimientos de la cronología que tienen capítulo asociado ofrecen el camino inverso para volver al relato.
- Las fichas de fotografías y documentos siguen abriéndose con los visores y rutas ya existentes.

### 4. Los documentos como piezas

Los cuatro documentos se reúnen al final del relato, en orden cronológico y con sus títulos y descripciones originales. Cada tarjeta abre la ficha existente y desde allí se puede ampliar el documento.

## Movimiento y accesibilidad

- Las apariciones por desplazamiento son breves y de una sola vez.
- El índice sigue el capítulo visible con `IntersectionObserver`; si esa API no está disponible, el texto y los enlaces siguen presentes y utilizables.
- La navegación por índice funciona con clic, toque y teclado.
- Se respeta `prefers-reduced-motion`; no hay reproducción automática de sonido, scroll forzado ni movimiento ambiental continuo.
- Se mantienen los ajustes de lectura fácil, tamaño de texto, tipografía, color y alto contraste.
- Los modos de colores forzados mantienen la distinción del capítulo activo.

## Qué no se hizo

- No se editó `js/datos.js` ni se alteraron títulos, fechas, descripciones o acontecimientos.
- No se añadieron imágenes externas, imágenes generadas, reconstrucciones, mapas, sonidos ni vídeos.
- No se identificó como hecho cierto ningún contenido que la ficha describe como supuesto o no fechado.
- No se añadieron servicios de analítica, píxeles, cookies ni envío de eventos.

## Verificación

Ejecutar `node pruebas/etapa-31-relato-inmersivo.mjs`. La prueba verifica el número de capítulos, los vínculos, las fuentes de las fotografías, las notas de incertidumbre, la paleta, las adaptaciones y la preservación del hash original de `js/datos.js`.

La auditoría estática no sustituye la revisión visual en navegador ni las pruebas con lectores de pantalla y dispositivos físicos. Estas últimas deben completarse antes de declarar la etapa visualmente aprobada.

## Referencias de diseño consultadas

- Rijksmuseum Online Collection: piezas, investigación y comparación visual como vías para explorar la colección.
- Europeana Stories: exposiciones digitales estructuradas alrededor de piezas culturales.
- CyArk Tapestry: relato por escenas, voces, medios de archivo y momentos de interacción; se toma el principio narrativo, no se replica su 3D.
- The National Archives: ventajas y límites de la narrativa no lineal y la necesidad de no fragmentar en exceso un relato.
