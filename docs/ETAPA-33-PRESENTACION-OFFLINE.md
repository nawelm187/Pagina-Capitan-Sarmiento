# Etapa 33 — Presentación autónoma sin conexión

## Objetivo

Asegurar que el museo digital pueda abrirse y recorrerse en una computadora sin internet, sin servidor y sin dependencias de terceros durante la exposición.

## Decisiones aplicadas

- Todos los recursos de ejecución se sirven desde la propia carpeta: HTML, CSS, JavaScript, fuentes WOFF2 e imágenes.
- Se añadió una política CSP en el documento: `connect-src 'none'`, scripts y fuentes locales, imágenes locales o embebidas, y bloqueo de `frame`, `object` y `worker` externos.
- Se eliminó el prototipo Three.js no utilizado porque importaba Three.js desde jsDelivr. La locomotora vectorial y sus animaciones CSS existentes permanecen.
- Se retiró la búsqueda por dictado: `SpeechRecognition` puede depender de servicios externos. La búsqueda escrita sigue filtrando el catálogo directamente en memoria.
- La lectura en voz alta solo selecciona voces españolas con `localService === true`. No usa voces remotas ni intenta descargar recursos. Cuando no hay voz local, ofrece un aviso y conserva todo el contenido de texto.
- Se incorporaron accesos de apertura para Windows, macOS y Linux, además de instrucciones para presentación a pantalla completa.
- La declaración de funcionamiento offline se incorporó a la ayuda y al pie del sitio.

## Integridad de contenido

No se modificaron `js/datos.js`, las fotografías, los documentos originales ni las tipografías. No se añadieron recursos visuales o acontecimientos.

## Cómo abrir

1. Extraer la carpeta completa.
2. Abrir `ABRIR-MUSEO.bat` (Windows), `ABRIR-MUSEO.command` (macOS) o `ABRIR-MUSEO.sh` (Linux). También se puede abrir `index.html` directamente.
3. Mantener juntos `css/`, `js/`, `img/` y `fonts/`. No abrir desde la vista previa del ZIP.
4. Usar `F11` para pantalla completa.

## Pruebas específicas

`node pruebas/etapa-33-offline.mjs` comprueba rutas locales, fuentes e imágenes existentes, CSP, ausencia de APIs de red y retirada del reconocimiento de voz. Las pruebas de etapas anteriores se mantienen en `pruebas/`.

## Limitación conocida

La lectura hablada depende del inventario de voces del sistema operativo. No todos los equipos tienen una voz española local instalada. La experiencia principal —lectura, imágenes, documentos, cronología, comparadores y libro— no depende de esa función.
