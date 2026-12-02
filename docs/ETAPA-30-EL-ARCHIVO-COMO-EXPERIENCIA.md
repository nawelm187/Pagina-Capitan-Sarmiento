# Etapa 30 — El archivo como experiencia de visita

## Dirección de diseño

La portada deja de utilizar el paisaje ornamental abstracto y pasa a construirse exclusivamente con las fotografías y los documentos que ya existen en el catálogo. La idea rectora es tratar la web como una exposición sobre Capitán Sarmiento: una imagen abre la visita, las secciones funcionan como salas y las parejas de fotografías permiten observar un mismo lugar en dos momentos.

La referencia conceptual no es copiar la identidad gráfica de otro museo, sino aplicar tres principios observables en experiencias como Rijksmuseum Online Collection, Europeana y las exposiciones digitales del Smithsonian:

- La pieza original tiene prioridad sobre la interfaz.
- La exploración debe ofrecer caminos claros, sin convertir cada elemento en una tarjeta decorativa.
- El visitante puede profundizar en una pieza y continuar hacia otras relacionadas, con controles accesibles.

## Qué se hizo

### 1. Nuevo umbral de entrada

- El título y el texto de presentación se reúnen con una fotografía ya marcada como destacada en `js/datos.js`.
- Se conserva la fotografía completa en su archivo original; no se aplica sepia, saturación, filtros ni recoloración.
- Se priorizan el tamaño de la imagen, la jerarquía tipográfica y el espacio negativo.
- La entrada ofrece accesos directos al archivo y a la línea de tiempo.

### 2. Las secciones como salas

- Se reorganizan los accesos existentes: Archivo fotográfico, Documentos históricos, Historia, Línea de tiempo y Colecciones.
- Los textos descriptivos reutilizan los textos de presentación que ya estaban en las páginas correspondientes.
- No se agregan categorías históricas, datos, créditos ni procedencias.

### 3. Parejas de fotografías «Antes / Ahora»

- Se muestran las fotografías cuyo registro ya contiene una imagen `actual`.
- Cada pareja usa el archivo histórico y su fotografía actual asociada.
- Al activar una pareja se abre el visor existente, con el comparador deslizante, zoom y navegación ya implementados.
- Las cinco parejas se obtienen dinámicamente de `FOTOS.filter(foto => foto.actual)`. No se duplica el catálogo ni se inventan relaciones.

### 4. Archivo documental

- La portada presenta los documentos existentes con las mismas funciones de ficha y ampliación.
- El visor de pantalla completa adopta un fondo de sala basado en la tinta original de la paleta; los controles permanecen legibles y la foto no recibe ningún filtro.
- Se mantienen sus originales, metadatos y textos.

### 5. Movimiento con propósito

- Las salas aparecen suavemente cuando entran en el campo visual. Cada elemento se revela una sola vez.
- Al cambiar de página se aplica una transición breve al contenido.
- El movimiento de la locomotora permanece asociado al cambio de estación en la cronología.
- Se eliminan las animaciones ambientales del farol y del vapor: el movimiento se reserva para acciones que comunican navegación.
- `prefers-reduced-motion` mantiene el contenido visible y desactiva las transiciones.
- Sin `IntersectionObserver`, el contenido permanece visible; no se depende de esa API para acceder al archivo.

## Qué se evita deliberadamente

- No se modifica la paleta original ni se incorporan nuevos colores.
- No se agregan imágenes, ilustraciones, mapas, texturas, símbolos de fantasía ni fondos generados.
- No se aplican filtros de color a las fotografías. El fondo oscuro solo pertenece al visor y usa los tonos de tinta ya definidos en la paleta original.
- No se agregan audios automáticos, música, partículas, parallax, cursores personalizados ni desplazamiento forzado.
- No se añaden rastreadores ni analítica de visitantes. La web indica que no utiliza herramientas de análisis; medir tiempo de lectura, profundidad de desplazamiento o recorridos requiere una decisión explícita sobre privacidad y consentimiento.

## Archivos modificados

- `js/app.js`: portada de recorrido, parejas enlazadas con el visor y revelado mediante `IntersectionObserver`.
- `css/estilos.css`: composición de portada, navegación editorial, comparaciones y movimiento reducido; se anulan los filtros visuales y el fondo ornamental anterior.
- `pruebas/etapa-30-experiencia-visita.mjs`: verificaciones de estructura y preservación de recursos.
- `pruebas/etapa-17-memoria-cultural.mjs` y `pruebas/etapa-19-identidad-y-cronologia.mjs`: se actualizan expectativas antiguas para reflejar la portada y cronología vigentes.
- `pruebas/LEEME.md` y `README.md`: se documentan la etapa y su prueba.

## Verificación y límites

La regresión estática ejecutada suma 561 comprobaciones/verificaciones entre las etapas 17 y 30, la integridad histórica y la auditoría de recursos. También pasan la sintaxis de los tres archivos JavaScript, el análisis de 625 reglas CSS y las huellas SHA-256 de los 52 recursos originales.

La revisión visual final en navegador real no pudo completarse en este entorno: Chromium está instalado, pero el proceso headless no termina de iniciar y no produce una captura. Por eso no se declara aprobada la revisión visual en escritorio ni en móvil. Las pruebas de navegador real descritas en `pruebas/LEEME.md` siguen siendo necesarias en un entorno donde Chromium pueda ejecutarse.
