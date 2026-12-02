# Etapa 32 — Museo digital en forma de libro

## Dirección de experiencia

La sección Historia se convierte en un libro de memoria local. No busca imitar un libro antiguo mediante filtros, texturas exageradas o adornos añadidos; usa la paleta institucional, la tipografía propia y los registros del archivo para construir una doble página de lectura.

## Estructura

- **Portada:** fotografía auténtica del catálogo y acción explícita para abrir el libro.
- **17 capítulos:** cada capítulo ocupa una apertura de dos páginas, con folios consecutivos. El texto existente se reparte entre las dos páginas en el mismo orden y sin resumirlo.
- **Contexto documental:** las fotografías aparecen únicamente cuando hay una relación editorial ya declarada en el proyecto. Se conservan sus fechas, descripciones, avisos de atribución presunta y el visor original.
- **Acontecimientos:** los hitos asociados a cada capítulo enlazan con el año que les corresponde en la línea de tiempo.
- **Apéndice:** los cuatro documentos originales siguen disponibles al finalizar el relato y se pueden examinar con el visor ya existente.

## Interacción

- Portada y botón «Abrir el libro».
- Botones anterior y siguiente, índice desplegable y dirección profunda `#/historia/<capítulo>`.
- En escritorio, giro 3D de una hoja CSS entre capítulos; el contenido se reemplaza al concluir la transición. En móvil, donde las páginas se apilan verticalmente, el paso usa un desplazamiento breve del pliego completo para evitar una hoja 3D desproporcionada.
- Flechas izquierda/derecha y gesto horizontal sobre la superficie del libro.
- Lectura fácil y lectura en voz alta existentes.
- `prefers-reduced-motion` desactiva los giros, el desplazamiento móvil y la apertura animada.
- El índice y la posición solo existen en el estado de la página y en el fragmento de URL; no se envían a ningún servidor.

## Integridad editorial

No se modificó `js/datos.js`. No se agregaron hechos, fechas, fotografías, documentos, audio, ilustraciones, mapas ni reconstrucciones históricas. No se aplican filtros cromáticos a las fotografías. La paleta raíz permanece: `--bg`, `--surf`, `--ink`, `--mut`, `--line`, `--acc` y `--onacc`.

Los capítulos de distinto largo no se fuerzan a una misma cantidad de texto por página: se reparten por párrafos, manteniendo orden y contenido. Los elementos visuales acompañan la narración solo cuando el catálogo ya establece una relación.

## Verificaciones

Ejecutar `node pruebas/etapa-32-museo-libro.mjs`. La prueba verifica catálogo, huella SHA-256 de los datos, texto original, estructura de dobles páginas, folios, enlaces, fotos permitidas, documentos, navegación y preferencias de movimiento. La estructura se inspeccionó en Chromium con el HTML, CSS, JavaScript, fuentes e imágenes del proyecto cargados: se recorrieron los 17 capítulos; las ocho fotografías vinculadas a capítulos y las cuatro miniaturas documentales cargaron correctamente. Se verificaron índice, navegación anterior/siguiente, flechas, gesto horizontal, enlaces y ausencia de errores de JavaScript o peticiones a servicios externos. No hubo desbordamiento horizontal a 320, 390, 768, 1024 ni 1440 px. Queda pendiente la revisión en Safari y Firefox, y las pruebas con lectores de pantalla y personas usuarias; esta inspección no sustituye esas comprobaciones.

Una prueba estática no reemplaza la inspección visual ni las pruebas con personas y tecnologías de asistencia.
