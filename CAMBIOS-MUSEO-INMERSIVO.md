# Registro de cambios — Museo inmersivo (v1)

## Nuevo
- `index.html` ahora es el **museo inmersivo** («La vía del tiempo»): umbral con rieles que se dibujan, recorrido vertical por 6 salas (1586–2011), fotografías que se «revelan» como en un cuarto oscuro, polvo y grano de película, cartel de estación por sala, riel con luz que avanza, visor con Antes/Ahora y **Boleto de memoria** descargable (PNG).
- Sonido ambiente sintetizado en el navegador (sin archivos): zumbido grave y traqueteo de rieles. Opcional.
- Archivos nuevos: `css/museo.css`, `js/museo.js`.
- Sin colores chillones: paleta de tinta, papel viejo, óxido y latón.

## Conservado
- El sitio anterior completo (accesibilidad, línea de tiempo, libro, glosario) pasó a `archivo.html`, enlazado arriba a la derecha y en el pie.
- `js/datos.js`, fotos, documentos y tipografías sin modificar: todo el contenido sale de datos reales del archivo.
- 100 % offline: misma política CSP, sin recursos externos.

## Pendiente / próximas ideas
- Las pruebas de `pruebas/` apuntan al sitio anterior (`index.html`); hay que actualizarlas a `archivo.html`.
- Ideas: sala de Dominguito, mapa de las tierras, entrada de colectividades, pasos de tren con movimiento por scroll.

# v2
## Nuevo
- **Las tierras de Ramona:** esquema proporcional del reparto (4 hijos + herederos de Félix Urioste hijo: 2.445 ha cada uno; Victoria y Agustina Casares: 1.220 ha cada una). El campo donde se fundó la ciudad se ilumina en dorado.
- **Dominguito:** escena con su frase (palabra por palabra) y el hecho de 1866, antes de la sala «Llega el tren».
- **El tren:** ilustración de locomotora y dos vagones que avanza con el scroll, con humo animado.
- **Las colectividades:** Italia, España, Francia, Irlanda, Croacia y Serbia, con contadores animados (23 %, casi 40.000 ha, ≈10.000 ha de Patricio Ham).
- **Marca de agua y pie:** «Hecho por Nahuel Mendoza» en el pie, como marca de agua fija translúcida, dentro del boleto descargable y en el pie de `archivo.html`.
## Notas
- Todas las cifras salen de `js/datos.js`. La locomotora es una ilustración, no una foto del archivo.

# v3
## Nuevo
- **Un pueblo con dos almas:** escena a pantalla dividida (nota de «Caras y Caretas», 1932, a un lado; «en palabras simples» al otro). Los dos paneles se separan con el scroll y aparece una vía dorada en el medio. Va antes de la sala «Dos almas».
- **Salas abiertas:** al final del recorrido, ocho capítulos más del archivo (Gerardo Gómez, Monasterio de San Pablo, La Luisa, La autonomía, El ferrocarril después, La economía del partido, La Bandera Bonaerense, Fiestas e identidad), con texto completo y versión en palabras simples. Todo sale de `js/datos.js`.
## Corregido
- Las pruebas de `pruebas/` ahora apuntan a `archivo.html` (el sitio anterior). No pude ejecutarlas en este entorno: conviene correrlas.

# v4 — pulido (probado en navegador de escritorio y móvil, sin errores de consola)
## Mejorado
- **Umbral:** los rieles ahora nacen bajo el título (antes se cruzaban con el texto) y hay un resplandor de latón en el horizonte.
- **Salas:** numeral gigante del año de fondo en cada sala; carteles y epígrafes entran con aparición suave; los epígrafes tapan el riel para leerse limpios.
- **Línea del tiempo:** cada tarjeta se conecta al riel con un nodo luminoso, alineado con precisión; sombras y marcos más cuidados en fotos y hitos.
- **Cartel de sala (arriba a la izquierda):** ahora tiene fondo propio y siempre muestra la sala correcta (antes podía quedar desactualizado al saltar de posición).
- **Móvil:** el botón del archivo accesible pasó abajo para no pisar el cartel; se corrigió un desborde horizontal de ~20 px en celulares.
## Pendiente
- Probar en tu dispositivo real y con lectores de pantalla; las pruebas automáticas de `pruebas/` siguen sin ejecutarse aquí.

# v5 — accesibilidad, sonido, mapa vivo, pasaporte, kiosco (probado en navegador: sin errores)
## Nuevo
- **El pueblo y sus vías:** esquema ilustrativo (no es un plano; las posiciones son simbólicas) con cinco lugares tocables (Estación, Iglesia, Banco de la Nación, Calle El Fuego, Centro) que abren su fotografía, con Antes/Ahora cuando existe.
- **Sonido por sala** (sintetizado, sin archivos): viento en las salas I y II, silbato en «Llega el tren», campanas en las salas IV y VI.
- **Pasaporte de memoria:** seis sellos que se marcan al recorrer cada sala, sobre el boleto final.
- **Modo kiosco:** recorrido automático que vuelve al inicio al llegar al final y se detiene al tocar, girar la rueda o usar el teclado. También se activa abriendo `index.html?kiosco`.
- **Botón «Efectos»:** apaga grano, polvo y animaciones.
- **Accesibilidad:** enlace «Saltar al recorrido» para teclado.
- **Cierre** con invitación a compartir fotos y recuerdos; **estilos de impresión** (fondo blanco, sin efectos).
## Corregido
- El pie de cada foto (título) quedaba recortado bajo el marco; ahora se ve.
## Pendiente
- Transición con el tren entre salas, sala con foto protagonista y zoom, y testimonios de vecinos (necesitan material tuyo).
- Probar con lector de pantalla y en un celular real; correr `pruebas/`.

# v6 — trenes corregidos (probado en navegador: sin errores)
## Corregido
- **Tren horizontal en reversa:** la locomotora miraba hacia la izquierda mientras avanzaba hacia la derecha. Ahora el frente apunta hacia donde va, y el humo se desplaza hacia atrás. También se corrigió la posición del humo, que salía desfasada de la chimenea.
- **Tren sobre las vías que bajan:** antes solo había un punto de luz. Ahora un tren visto desde arriba (locomotora con faro y dos vagones) baja por el riel central al ritmo del scroll.
## Nuevo
- **Aviso de sala:** al cruzar a una sala nueva aparece un cartel breve («Sala III · Llega el tren»).
- **Zoom en el visor de fotos:** control «Acercar» (1× a 3×) y recorrido moviendo el dedo o el mouse sobre la imagen; funciona también con Antes/Ahora.
## Pendiente
- Testimonios de vecinos y más fotos (necesito material tuyo); probar en celular real y con lector de pantalla; correr `pruebas/`.

# v7 — emoción (probado en navegador: sin errores)
## Nuevo
- **Viaje en el tiempo al entrar:** al pulsar «Entrar», un contador gigante retrocede de 2026 a 1586 («Volvemos al principio») y recién entonces se abre el museo. Se omite si el dispositivo pide reducir animaciones y en el modo kiosco.
- **Linterna:** botón «Linterna» que apaga el museo y deja solo un círculo de luz que sigue el dedo o el mouse, como recorrer un museo de noche.
- **Luz por época:** el color del fondo cambia suavemente de sala en sala (noche azulada, verde de campo, ámbar del tren, sepia, bordó apagado).
- **¿Qué te llevás?:** cinco preguntas con datos del archivo (Caras y Caretas, Ortiz de Zárate, tierras irlandesas, reparto de Ramona, Dominguito). Con 4 o más aciertos se gana el sello «Memoria» en el pasaporte. Se puede repetir.
## Pendiente
- Sala de testimonios de vecinos y más fotos (cuando haya material).
- Probar en celular real y con lector de pantalla; correr `pruebas/`.

# v8 — Sala del silencio (probada en navegador: sin errores)
## Nuevo
- **Sala del silencio**, al final del recorrido (antes del pie): pantalla completa y oscura, con estrellas, un horizonte y la luz de un tren que cruza muy despacio. Cuatro frases aparecen palabra por palabra, con el sonido lejano de un tren y un silbato suave. Se cierra con «Hecho por Nahuel Mendoza». Se sale con el botón «Salir» o con la tecla Esc, y el sonido anterior se restablece.
## Corregido
- Las frases del cierre usaban una tipografía del sistema en lugar de la del museo.
## Pendiente
- Sala de testimonios de vecinos y más fotos (cuando haya material).
- Probar en celular real y con lector de pantalla; correr `pruebas/`.

# v9 — kiosco automático, tren a vapor y más animación (probado en navegador: sin errores)
## Cambiado
- **Modo kiosco automático:** a los 8 segundos de abrir la web arranca solo el recorrido. Si alguien toca, gira la rueda o usa el teclado, se detiene; tras 20 segundos sin actividad se reactiva solo. No arranca mientras haya una foto abierta, la sala del silencio o el viaje de entrada. El botón «Kiosco» ya no se muestra (`?kiosco` sigue funcionando).
## Nuevo
- **Sonido de tren a vapor** (sintetizado, sin archivos): silbato de vapor con tres notas y vibrato, y «chuff-chuff» de pistón.
  - Al entrar con sonido: el tren parte con chuffs que se aceleran mientras retrocede el año.
  - Al llegar a «Llega el tren» (estación): silbato, chuffs que se frenan, soplido de vapor y campana de estación.
  - En la sala del silencio: tren lejano con chuffs suaves y silbato.
- **Tren animado:** ruedas con rayos que giran, biela que sube y baja, balanceo de la locomotora y cinco bocanadas de humo. El faro del tren que baja por el riel pulsa.
## Corregido
- Al armar las ruedas nuevas, la animación de balanceo las desplazaba; se agruparon para que queden sobre las vías.
## Próximas versiones (en este orden)
1. Lectura en voz alta de cada sala (voz del dispositivo, sin internet).
2. Postales descargables con foto y frase.
3. Guía imprimible para escuelas.
4. Detalles señalados dentro de las fotos.
5. Inglés e italiano (interfaz; los textos históricos largos requieren traducción aparte).
6. Sala de testimonios (cuando haya material).

# v10 — voz, postales y guía escolar (probado en navegador: sin errores)
## Nuevo
- **Escuchar cada sala:** botón «Escuchar esta sala» en el cartel de cada sala; lee en voz alta el epígrafe y todos los hitos usando la voz en español del propio dispositivo (funciona sin internet si el dispositivo tiene una voz instalada). Se detiene con el mismo botón. Si el navegador no tiene voz, los botones no aparecen.
- **Postales descargables:** debajo del boleto, se elige una de las 9 fotografías del archivo y se imprime una postal con la idea elegida en el boleto, «Un pueblo con dos almas» y «Hecho por Nahuel Mendoza». Se guarda como PNG. Las fotos se incluyen en `js/fotosdata.js` (≈650 KB, miniaturas) para que la descarga funcione también al abrir la web desde el disco.
- **Guía para escuelas:** `guia-escolar.html`, imprimible (una sala por hoja): hitos de cada sala, una pregunta para conversar, una actividad y líneas para escribir. Enlazada desde el pie del museo.
## Notas
- Las actividades de la guía son propuestas generales; conviene que un docente las revise.
## Próximas versiones
1. Detalles señalados dentro de las fotos (necesito que me digas qué mirar en cada una, o los propongo para que los revises).
2. Inglés e italiano (interfaz y títulos; textos históricos largos aparte).
3. Sala de testimonios (cuando haya material).

# v11 — detalles en las fotos e idiomas (probado en navegador: sin errores)
## Nuevo
- **Detalles señalados en las fotos:** las 9 fotografías muestran puntos numerados en el visor (3 o 4 por foto). Al tocar uno aparece una frase sobre ese detalle (carro a caballo, poste, torre, ciclista, inscripción del banco, etc.). Los puntos se ocultan al acercar con el zoom. Las descripciones se limitan a lo que se ve en la imagen y respetan el aviso del archivo (por ejemplo, el rancho sigue marcado como identificación presunta).
- **Inglés e italiano:** botones ES / EN / IT arriba a la derecha. Se traducen: portada, botones, títulos y epígrafes de las seis salas, avisos de sala, boleto, postal, pasaporte, sala del silencio (con sus cuatro frases), cierre, pie, visor y las cinco preguntas de «¿Qué te llevás?».
## Lo que sigue en español
- Los textos históricos (hitos, documentos, capítulos de «Salas abiertas»), las escenas de Dominguito, las tierras de Ramona y las colectividades, el texto del boleto y de la postal, y la lectura en voz alta. Para traducirlos bien conviene revisión de una persona de confianza.
- Las traducciones de la interfaz las escribí yo; conviene que alguien que hable inglés e italiano las revise.
## Próxima versión
- Sala de testimonios (cuando haya material), y traducción de los textos históricos si se desea.

# v12 — más traducción y tamaño de texto (probado en navegador: sin errores)
## Nuevo
- **Traducción al inglés e italiano de los 40 títulos de hitos**, los títulos de las fotografías y de los 4 documentos, los tipos de documento y **todas las fechas** («12 de septiembre de 1877» → «12 September 1877» / «12 settembre 1877», «Hacia 1810», «Fecha no confirmada», etc.).
- **Botón «A+»** (arriba a la derecha): agranda el texto de toda la web en tres pasos (100 %, 115 %, 130 %), pensado para personas mayores y pantallas de sala.
## Sigue en español
- Las **descripciones** de los hitos (≈6.000 caracteres) y los **17 capítulos** de la historia (≈17.500 caracteres), el texto del boleto y de la postal, y la lectura en voz alta. Es un volumen grande: conviene traducirlo por tandas (una época por vez) y que alguien de confianza lo revise.
- Las traducciones nuevas las escribí yo; conviene una revisión humana en inglés e italiano.
## Ideas para más adelante
- Sala de testimonios (con el material de los vecinos).
- Traducción de descripciones por épocas.

# v13 — reanudación en 5 s, voz sincronizada con el tren y créditos (probado en navegador: sin errores)
## Cambiado
- **Kiosco:** tras un clic, un giro de rueda, un toque o una tecla, se reanuda a los **5 segundos** (antes 20). El arranque inicial al abrir sigue siendo a los 8 segundos.
- **Voz sincronizada:** «Escuchar esta sala» ahora lee **hito por hito** y avanza la pantalla hasta cada uno antes de leerlo (el tren del riel se mueve con el desplazamiento), así la voz ya no se adelanta. Mientras la voz lee, el kiosco automático queda en pausa. Se detiene con el mismo botón.
## Nuevo
- **Créditos:** botón «Créditos» en el pie. Muestra que todo el material histórico (imágenes e información) fue buscado y reunido por **Nahuel Mendoza**, y está traducido a inglés e italiano.
## Nota
- La voz sigue leyendo en español; en la prueba automática verifiqué el orden y el avance, no el sonido de la voz.

# v14 — bienvenida según la hora (probado en navegador: sin errores)
## Nuevo
- **Saludo de portada según la hora del dispositivo:** «Buenos días» (5 a 12 h), «Buenas tardes» (12 a 20 h) y «Buenas noches» (resto), seguido de «Pasá: el tren sale en un momento». La noche añade «La estación está en calma».
- El color de fondo de la portada cambia con el momento del día (más cálido de día, azulado de noche).
- Traducido a inglés e italiano.
## Ideas propuestas (aún sin hacer)
- «Un día como hoy»: efemérides automáticas con las fechas exactas del archivo.
- Cuenta regresiva al aniversario del pueblo (11 de junio de 1884).
- «Mi familia llegó de…»: postal personal para descendientes de inmigrantes.
- Tesoros ocultos que solo se descubren con la linterna.

# v15 — cuatro ideas nuevas (probado en navegador: sin errores)
## Nuevo
- **«Un día como hoy»:** la portada compara la fecha de hoy con las fechas exactas del archivo (día y mes). Si coincide, muestra el hito; si no, muestra la **próxima fecha del archivo** con su hito.
- **Cuenta regresiva al cumpleaños del pueblo** (11 de junio, fundación en 1884): «Faltan N días… cumple N años», y un mensaje especial el mismo día.
- **«Mi familia llegó de…»:** se elige Italia, España, Francia, Irlanda, Croacia o Serbia y se genera una postal descargable (PNG) con un dato del archivo sobre esa colectividad (donantes del templo parroquial inaugurado el 4 de noviembre de 1891; irlandeses: 23 % de las tierras en 1890; croatas y serbios: se asentaron en el partido). Se redibuja al cambiar de idioma.
- **Tesoros ocultos:** 5 objetos escondidos (reloj de bolsillo, llave, farol, boleto, brújula) que solo se ven y se pueden tocar con la **linterna** encendida. Al encontrar los 5 se gana el sello «Linterna» en el pasaporte. Son símbolos, no objetos históricos del archivo.
- Todo traducido a inglés e italiano.
## Nota
- Los datos de cada colectividad se limitan a lo que dice el archivo; para Italia y España el archivo indica que fueron las más numerosas en el partido.

# v16 — recorrido de 3 minutos, sala de voces y traducción por épocas (probado en navegador: sin errores)
## Nuevo
- **Recorrido de 3 minutos:** botón en la portada. Pasa solo por 13 escenas: el cartel de cada una de las seis salas (8 s) y siete hitos clave (18 s cada uno): Ortiz de Zárate, Dominguito, la estación, la fundación del pueblo, «Caras y Caretas», la creación del partido y la Bandera Bonaerense. Termina llevando al boleto. Se detiene con el botón «Detener recorrido» o al tocar, girar la rueda o usar el teclado. Mientras corre, el kiosco automático queda en pausa.
- **Sala «Voces del pueblo» (lista para completar):** aparece sola cuando `js/testimonios.js` tenga al menos un testimonio; hoy está vacío, así que no se muestra. Instrucciones en `testimonios-LEEME.md`. No se incluyó ningún testimonio inventado.
- **Traducción por épocas (primera tanda):** descripciones completas en inglés e italiano de los 15 hitos de 1586 a 1877 (salas I y II).
## Pendiente
- Descripciones de los hitos desde 1880 y los 17 capítulos de la historia (siguientes tandas, una época por vez).
- Revisión humana de todas las traducciones.

# v17 — traducción por épocas (segunda tanda; probado en navegador: sin errores)
## Nuevo
- Descripciones completas en inglés e italiano de los 15 hitos de 1880 a 1931 (salas III y IV): rieles, estación, fundación del pueblo, plano, loteo, templo parroquial, Retiro San Pablo, Gerardo Gómez, mensura, Libro de Bautismos, colegio, cambios de nombre del partido y de la estación, polo club.
## Pendiente
- Descripciones de los hitos desde 1932 (salas V y VI) y los 17 capítulos de la historia.
- Revisión humana de todas las traducciones.

# v18 — traducción de todos los hitos (tercera tanda; probado en navegador: sin errores)
## Nuevo
- Descripciones en inglés e italiano de los 10 hitos de 1932 a 2011 (salas V y VI): «Caras y Caretas», nombre Bartolomé Mitre, Monasterio, proyecto de autonomía, creación del partido (ley 6485), fin de los trenes de pasajeros, Bandera Bonaerense (ley 11.997), cuna de la bandera y erección de la ciudad.
- **Verificado:** los 40 hitos (títulos y descripciones) quedan completamente traducidos a inglés e italiano.
## Pendiente
- Los 17 capítulos de la historia («Salas abiertas», Dominguito, colectividades, etc.), unos 17.500 caracteres.
- Revisión humana de todas las traducciones.

# v19 — los 17 capítulos en inglés e italiano (nivel «palabras simples»; probado en navegador: sin errores)
## Nuevo
- **Títulos de los 17 capítulos y sus 56 frases «en palabras simples»** traducidos al inglés e italiano (territorio, Pago de los Arrecifes, Ramona, estación, fundación, iglesia, Gerardo Gómez, colectividades, Monasterio, «Caras y Caretas», La Luisa, autonomía, ferrocarril, economía, Bandera Bonaerense, fiestas).
- En **Salas abiertas**, al estar en inglés o italiano se muestra primero el resumen traducido y una nota («Texto completo disponible en español»), seguido del texto completo original. Al cambiar de idioma el capítulo abierto se actualiza solo.
- También se traducen los paneles de la escena «Un pueblo con dos almas» (botón «En palabras simples»).
## Limitación honesta
- Los **párrafos largos** de los capítulos (≈12.000 caracteres) siguen en español. No cabían en esta entrega junto con el resto; quedan para una próxima tanda, de a pocos capítulos.
- Todas las traducciones las escribí yo y conviene que una persona las revise antes de publicar.

# v20 — traducción completa de los 17 capítulos (probado en navegador: sin errores)
## Nuevo
- **Todos los párrafos largos de los 17 capítulos** (≈12.300 caracteres) traducidos al inglés e italiano. Verificado en «Salas abiertas»: los 8 capítulos se muestran traducidos en ambos idiomas, y el panel «La nota» de «Un pueblo con dos almas» también.
- En inglés e italiano, cada capítulo muestra primero el resumen «en palabras simples» y luego el texto completo traducido. Se quitó la nota «Texto completo disponible en español», que ya no corresponde.
## Estado de la traducción
- Interfaz, salas, 40 hitos (título y descripción), fechas, documentos, fotos, 17 capítulos y trivia: traducidos a inglés e italiano.
- Sin traducir: el texto del boleto y de las postales (usa las ideas clave en español) y la lectura en voz alta (voz en español).
- Las traducciones las escribí yo; conviene una revisión humana (términos como curato, enfiteusis, partido, pago, malón y nombres de leyes).

# v21 — boleto y postales en el idioma elegido, fotos enteras (probado en navegador: sin errores)
## Corregido
- **Postal con foto:** la imagen se recortaba para llenar el recuadro. Ahora se ve **entera**, con marco de papel y sombra, sobre un fondo de la misma foto desenfocado y en sepia (en navegadores sin soporte de filtros de canvas queda un fondo liso). Se probó con una foto vertical (Banco de la Nación) y una horizontal.
## Nuevo
- **Boleto y postal traducidos:** el boleto, la postal con foto y la postal familiar salen en el idioma elegido (español, inglés o italiano): encabezados, la idea clave de cada una de las seis y los pies. Al cambiar de idioma se redibujan solos, y la lista de fotos de la postal también cambia de idioma.
## Pendiente
- Lectura en voz alta en inglés e italiano (hoy lee en español).
- Revisión humana de las traducciones.

# v22 — lectura en voz alta en inglés e italiano (probado con voz simulada: sin errores)
## Nuevo
- **«Escuchar esta sala» en el idioma elegido:** lee el título, la frase de la sala y cada hito ya traducidos, con voz en inglés (en-US) o italiano (it-IT) según el idioma activo, manteniendo el avance hito por hito sincronizado con el tren. Los botones («Listen to this room» / «Ascolta questa sala», «Stop» / «Ferma») también se traducen.
## Nota
- La voz depende de las voces instaladas en el dispositivo; si no hay una voz en ese idioma, el navegador usa la predeterminada. No pude escuchar el sonido en esta prueba, solo verificar idioma, texto y orden.
## Pendiente
- Revisión humana de las traducciones y prueba en celular real.
- Sala de testimonios (cuando haya material).

# v23 — buscador, ir a un año, compartir y versión liviana (probado en navegador: sin errores)
## Nuevo
- **Buscador sin conexión** (botón «Buscar»): escribe «iglesia», «Dominguito» o «1884» y busca en hitos, capítulos, fotos y documentos, sin acentos y en el idioma activo (también encuentra «station» en inglés). Al elegir un resultado la web viaja hasta ese hito, foto o documento y lo resalta; los capítulos abren «Salas abiertas» en ese capítulo (ahora con los 17 capítulos como opciones).
- **Ir a un año:** barra de 1586 a 2011 dentro del mismo diálogo; muestra el hito más cercano y el botón «Ir» salta hasta él.
- **Compartir:** botón «Compartir» junto a guardar el boleto, la postal y la postal familiar. En celulares y navegadores con esa función abre el menú de compartir (WhatsApp, etc.) con la imagen; si no existe, el botón no aparece y queda «Guardar». Verificado con soporte simulado.
- **Versión liviana** (archivo aparte): sin la carpeta `originales/` (fotos en alta resolución que la web no usa; solo se mencionan en un texto de `archivo.html`), sin `pruebas/node_modules` y con las imágenes recomprimidas (máx. 1500 px). Funciona igual.
## Notas
- La búsqueda lee el texto en el idioma activo; las fotos y documentos se buscan por título y descripción.

# v24 — glosario emergente y corrección en los capítulos (probado en navegador: sin errores)
## Nuevo
- **Glosario emergente:** las palabras del glosario del archivo (curato, enfiteusis, malón, estancia, partido, pago, etc.; 37 términos) aparecen subrayadas con puntos dentro de los hitos, capítulos, frases de sala y paneles. Al tocar una, se abre una tarjeta con su significado (se cierra sola a los 12 s o al tocar fuera). Cada término se marca una vez por párrafo.
- **En inglés e italiano:** las 37 definiciones y nombres están traducidos y los términos se detectan también en esos idiomas (por ejemplo «parish», «fort», «malones», «diramazione»).
## Corregido (error mío)
- **Capítulos en «Salas abiertas»:** al elegir un capítulo con el sitio ya en inglés o italiano, los párrafos largos aparecían todavía en español (solo se traducían si se cambiaba de idioma con el capítulo abierto). Mi verificación de la v20 estaba mal planteada y no lo detectó. Ahora los párrafos se traducen al abrir el capítulo; verificado en ambos órdenes.
## Notas
- Las definiciones en inglés e italiano las escribí yo; conviene una revisión humana.

# v25 — Ordená la historia, humo entre salas y zoom lento en el kiosco (probado en navegador: sin errores)
## Nuevo
- **Ordená la historia:** juego de 5 hitos (Ortiz de Zárate, estación, fundación del pueblo, partido, Bandera Bonaerense) en orden aleatorio. Se tocan del más antiguo al más reciente; al terminar muestra cuántos acertaste y revela el año real en cada carta. Con el orden perfecto se gana el sello «Orden» (⏳) en el pasaporte. Botón «Reiniciar», traducido a inglés e italiano. Va antes de «Mi familia llegó de…».
- **Humo entre salas:** al pasar a una sala nueva, una cortina de humo blanco sube por la pantalla (≈1,9 s), con un chuff suave si el sonido está activo. En la sala «Llega el tren» conserva el silbato y la llegada a la estación. Se omite si el dispositivo pide menos movimiento.
- **Zoom lento en las fotos durante el kiosco y el recorrido de 3 minutos:** las fotografías se acercan suavemente (≈9 %) para dar vida a la pantalla fija. Se detiene al tocar, junto con el kiosco.
## Nota
- El juego usa tocar en orden en lugar de arrastrar, para que funcione bien con el dedo, el teclado y lectores de pantalla.

# v26 — menú para celulares (probado en navegador de 390 px de ancho)
## Corregido
- **Barra de botones en celular:** con todas las funciones nuevas, los 9 botones (Buscar, A+, ES/EN/IT, Linterna, Efectos, Archivo) se apilaban sobre el contenido y los botones de la portada. Ahora, en pantallas angostas aparece un solo botón **«Menú»** arriba a la derecha que despliega esas opciones en una columna; el idioma activo queda resaltado. En computadora todo sigue como antes.
- La portada deja espacio arriba para que el botón no tape el saludo.
- El tren de las vías ya no se asoma en la portada antes de entrar.
## Ideas pendientes de revisar
- Cargar las traducciones solo cuando se elige inglés o italiano (hoy `museo.js` pesa ≈175 KB), para que la primera carga sea más rápida.
- Auditoría de accesibilidad con lector de pantalla y revisión del contraste de textos pequeños.
- Botones táctiles más grandes en celular (hoy ≈35 px de alto; lo recomendado es 44 px).

# v27 — seis mejoras (probado en navegador de escritorio y celular simulado: sin errores; prueba automática 10/10)
## Nuevo
1. **Carga más rápida:** las traducciones salieron de `museo.js` a `js/traducciones.js` (≈119 KB), que solo se carga cuando se elige inglés o italiano. `museo.js` pasó de ≈175 KB a ≈59 KB. En español no se descarga.
2. **Botones más cómodos al tacto:** en pantallas táctiles o angostas, botones, sellos, puntos de las fotos, cartas del juego y lugares del plano tienen al menos 44 px (los de la portada miden 50 px).
3. **Accesibilidad (parcial):** se midió el contraste de todos los textos sobre el fondo oscuro. Los rótulos en color óxido (3,5:1) y los sellos sin ganar (2,7:1) se aclararon; los textos de portada y pie se subieron; la marca de agua pasó de 30 % a 42 % de opacidad. **No se pudo probar con un lector de pantalla real.**
4. **Avance guardado en el dispositivo** (sin internet ni cuentas): sellos del pasaporte, tesoros encontrados, sellos «Memoria», «Linterna» y «Orden», idioma elegido y tamaño del texto. Se restauran al volver a abrir la web. Botón **«Borrar mi avance»** en el pie, para empezar de cero (útil en pantallas compartidas).
5. **Ayuda la primera vez:** una tarjeta que aparece una sola vez al entrar al museo (no en el kiosco) explicando Buscar, idiomas, Linterna y los 5 tesoros. Traducida a inglés e italiano.
6. **Prueba automática del museo:** `pruebas/museo_smoke.py` (Python + Playwright, instrucciones en el encabezado). Verifica 10 cosas: hitos y saludo, inglés, buscador, glosario, capítulos traducidos, juego, guardado y restauración del avance, errores de consola y menú en celular. Resultado actual: 10 de 10. Las pruebas anteriores de `pruebas/` siguen apuntando a `archivo.html`.
## Notas
- El avance se guarda por navegador y dispositivo; en un kiosco compartido conviene usar «Borrar mi avance».
- Falta una auditoría con lector de pantalla (NVDA, VoiceOver o TalkBack) y una prueba en un celular real.

# v28 — lista de prueba en celular real y lector de pantalla
## Nuevo
- `LISTA-DE-PRUEBA-CELULAR.md`: guía de 10 secciones (portada, recorrido, fotos, funciones, boleto y postales, voz, sin conexión, orientación y lector de pantalla con TalkBack/VoiceOver) para revisar con tus propios ojos lo que no pude verificar. Incluye cómo abrir la web en Android e iPhone y qué datos enviar si algo falla.
## Nota
- En iPhone, abrir `index.html` desde Archivos suele no ejecutar el sitio; la guía propone abrirlo desde una computadora en la misma red Wi‑Fi.

# v29 — preparación para GitHub Pages
## Nuevo
- `PUBLICAR-EN-GITHUB.md`: guía paso a paso para publicar con GitHub Pages (qué subir, cómo, cómo obtener la dirección y qué hacer si algo no carga).
- `.nojekyll`: evita que GitHub procese los archivos con Jekyll.
## Verificado
- Las 60 referencias a archivos del sitio existen y coinciden en mayúsculas y minúsculas; no hay rutas absolutas ni recursos externos (los 10 avisos de mi revisión fueron plantillas de código y un dibujo SVG interno, no archivos faltantes).
## Ventaja de publicar
- Con dirección `https://` funcionan el botón «Compartir» y la apertura en iPhone; el modo sin conexión de la versión descargada se mantiene.

## Ajuste
- La guía aclara el límite de 100 archivos por subida de la web de GitHub: la versión liviana tiene 112 (75 sin `pruebas/`).

# v30 — traducción realmente completa (corrección; probado en navegador: sin errores, prueba automática 14/14)
## Corregido
- **Textos que seguían en español al elegir inglés o italiano.** Revisé la web con una auditoría de texto y encontré, además de los hitos, estas partes que nunca había traducido (y que no figuraban como pendientes en mis avisos):
  - Descripciones de las 9 fotografías y los 4 documentos en el visor.
  - Las frases de los 31 puntos señalados dentro de las fotos (y sus títulos).
  - Las escenas «Las tierras de Ramona» (texto y etiquetas del esquema), «Dominguito» (incluida su frase, que ahora se escribe palabra por palabra en el idioma elegido), «El tren llega», «Las colectividades» (textos y cifras), «Un pueblo con dos almas» y «El pueblo y sus vías» (incluidos los nombres de los lugares).
  - Las etiquetas «Ver» y «Antes / Ahora» de cada foto.
- Verificado en inglés e italiano: los 40 hitos (título y descripción), los documentos y el visor aparecen sin español.
## Nuevo
- La prueba `pruebas/museo_smoke.py` ahora comprueba que los 40 hitos y el visor estén traducidos en ambos idiomas (14 verificaciones).
## Aclaración sobre lo que viste
- Las traducciones se hicieron por tandas: la v16 tradujo solo las salas I y II, la v17 las III y IV y la v18 las V y VI. Si probaste una versión anterior a la v18, es probable que vieras solo las primeras salas traducidas. Si con la v30 todavía ves algo en español, mandame una captura y la sala o el texto.
- Los textos que siguen en español a propósito son los nombres propios (por ejemplo «Banco de la Nación Argentina») y las citas originales de documentos.

# v31 — GSAP preparado (aún sin la librería) y sonido de vapor rehecho
## Lo que NO pude hacer
- **No incluí `gsap.min.js`:** mi entorno no tiene internet y no pude descargarlo. Dejé todo el código listo; al copiar el archivo a `js/vendor/` (instrucciones en `js/vendor/LEEME-GSAP.md`, 1 minuto) se activa. **No lo probé con la librería real:** lo probé con una versión simulada de GSAP para comprobar que el código se ejecuta bien, con la web sin GSAP (funciona como antes) y con «movimiento reducido» (GSAP queda inactivo).
- **No puedo conseguir grabaciones reales de locomotoras:** no tengo acceso a bancos de sonidos ni puedo grabar. Hice dos cosas: mejoré el sonido sintetizado y preparé el museo para usar grabaciones reales si las agregás (ver `audio/LEEME.md`).
## Nuevo
- **GSAP (al agregar el archivo):** título de portada letra por letra con rebote y textos escalonados; trenes (vertical y horizontal) con movimiento suave; rastro dorado detrás del tren en el riel; humo entre salas con tamaños y posiciones al azar. Se omite con «movimiento reducido».
- **Sonido de vapor rehecho (sintetizado):** pulso de cuatro tiempos por vuelta de rueda con acento, golpe grave y chisporroteo de vapor; silbato de tres notas con vibrato y soplido; a la llegada, frenada chirriante, soplido de vapor y campana de estación con dos toques; ambiente de locomotora lejana más suave.
- **Grabaciones reales opcionales:** si existen `audio/vapor-parte.mp3` y `audio/vapor-llega.mp3`, el museo las usa en lugar del sonido sintetizado; si faltan, usa la síntesis sin errores.
## Aviso
- No pude escuchar nada en mi entorno: verifiqué que los sonidos se generan sin errores, no cómo suenan. Probalos y contame.

# v32 — accesibilidad, tipografía opcional y revisión de seguridad (probado en navegador: prueba automática 14/14)
## Revisión hecha (sin cambios necesarios)
- **Seguridad:** no hay claves, contraseñas ni correos en el código; los 4 usos de `innerHTML` del museo son de texto fijo (los testimonios, el buscador y los datos se muestran como texto plano); no hay recursos externos ni cookies. Con `pruebas/node_modules` fuera del repositorio público, no quedan dependencias de terceros salvo GSAP (opcional).
- **Accesibilidad (revisión propia, no axe):** 1 título principal sin saltos de nivel, 0 imágenes sin descripción, 0 botones o campos sin nombre, 0 identificadores repetidos, diálogos con nombre, idioma declarado. La herramienta axe de `pruebas/` no se pudo usar: su carpeta en el zip estaba vacía.
## Mejorado
- **Foco del teclado:** al entrar al museo, el foco pasa al contenido (antes quedaba en el botón de la portada, ya oculto), útil para teclado y lectores de pantalla.
- **Enlaces del pie** («Guía para escuelas», «Archivo completo…»): de 21 px a 38 px de alto, más fáciles de tocar.
## Nuevo (opcional)
- **Tipografía para títulos:** el museo usa una letra distinta en títulos, años grandes y portada si agregás `fonts/titulo-regular.woff2` y `fonts/titulo-italic.woff2` (instrucciones y sugerencias en `fonts/LEEME-tipografia.md`). Sin esos archivos no cambia nada.
## Recomendaciones que dependen de vos
- Activar verificación en dos pasos en GitHub y «Enforce HTTPS» en Pages; no subir `originales/` ni datos personales (el repositorio es público).
- Pasar Lighthouse (F12 en Chrome) sobre la dirección publicada y revisar la dirección con Mozilla Observatory.

# v33 — portada corregida para ventanas bajas (a partir de tu captura; probado en 7 tamaños de pantalla)
## Corregido
- **Textos de la portada tapados por la barra de botones y corridos hacia arriba:** en ventanas poco altas (como 1358 × 640) el saludo y la línea «Museo digital…» quedaban bajo los botones, porque el bloque central se subía 9 % de la altura y era más alto que la ventana. Ahora la portada reserva espacio arriba para la barra, deja de subir el contenido y reduce tamaños y espacios cuando la ventana es baja.
- **Animación de las vías invisible:** el dibujo de los rieles estaba escalado al ancho y quedaba cortado fuera de pantalla en ventanas anchas y bajas. Se rehízo para que siempre se vea entero en la parte inferior, sin pisar los textos.
- **Celulares:** el texto de abajo («Próxima fecha…», cumpleaños) quedaba cortado; se compactaron espacios y, en pantallas muy bajas, se ocultan dos líneas secundarias.
## Nuevo
- **Un tren recorre la portada** de izquierda a derecha, con ruedas giratorias y humo, para que la entrada tenga movimiento desde el primer segundo (se detiene con «movimiento reducido»).
## Prueba
- `pruebas/museo_smoke.py` ahora verifica que la portada no quede tapada ni cortada en 1358×640, 1024×600, 390×780 y 360×640 (18 verificaciones).
## Pendiente
- Cuando copies `gsap.min.js` (ver `LEEME-GSAP-activar.md`), revisá la portada: el título aparece letra por letra. Si ves algo raro, mandame una captura.

# v34 — audioguía, línea del tiempo horizontal y prueba automática en GitHub (prueba local 21/21)
## Nuevo
- **Audioguía continua** (botón en la barra, «Audio guide» / «Audioguida» en los otros idiomas): recorre y lee las seis salas, una tras otra, hito por hito, avanzando la pantalla junto con la voz, y termina en el boleto. Se detiene con el mismo botón o al girar la rueda o deslizar el dedo. Usa la voz del dispositivo en el idioma activo; el kiosco queda en pausa mientras lee.
- **Línea del tiempo horizontal** (botón «Línea del tiempo»): los 40 hitos en una tira horizontal con rótulos por sala y colores por época, alternados arriba y abajo de un riel. Se recorre con la rueda, el dedo o el teclado; al tocar un hito, el museo viaja hasta él. Traducida a inglés e italiano.
- **Prueba automática en GitHub:** `.github/workflows/prueba-museo.yml` ejecuta `pruebas/museo_smoke.py` en cada subida (21 verificaciones, que ahora incluyen la línea del tiempo y la audioguía). **No probado en GitHub** (mi entorno no tiene internet).
- **`GUIA-PLANO-1887-Y-TESTIMONIOS.md`:** dónde buscar el plano de 1887 (Archivo Histórico de Geodesia de ARBA, Registro de la Propiedad y Consejo de Agrimensura, Archivo «Ricardo Levene», archivos locales) y cómo reunir testimonios (permiso, preguntas, registro y carga).
## Cambiado
- La versión LIVIANA incluye solo `pruebas/museo_smoke.py` (no las demás pruebas) y la carpeta `.github`; `PUBLICAR-EN-GITHUB.md` se actualizó.

# v35 — consola limpia, imágenes sin avisos y trenes corregidos (a partir de tu captura; prueba 22/22)
## Corregido
- **Error «Failed to load resource … titulo-regular.woff2» en la consola:** venía de la tipografía opcional, que se pedía aunque no hubieras agregado el archivo. Ahora las opciones se activan desde `js/opciones.js` (`gsap`, `tipografia`, `audio`; las tres en `false` por defecto). Con `false` no se pide ningún archivo opcional y no hay errores.
- **«13 problemas» en Chrome:** eran avisos informativos («LazyLoadImageIssue») por usar `loading="lazy"` en las 13 imágenes. Ahora las imágenes se cargan con un sistema propio (un poco antes de llegar a ellas), sin avisos. Verificado con la herramienta de diagnóstico de Chrome: 0 avisos.
- **El tren del riel se asomaba sobre la portada** (se veía a la izquierda en el celular cuando arrancaba el recorrido automático): ahora el riel y su tren quedan recortados y aparecen solo dentro del museo.
- **El tren de la portada casi no se veía en PC:** ahora es más grande (24 % del ancho), más claro, con brillo, y ya está en pantalla desde el primer segundo.
## Importante
- **GSAP:** ahora se activa con `gsap:true` en `js/opciones.js` (viene en `false`). Si ya copiaste `gsap.min.js` a `js/vendor/`, solo tenés que cambiar eso a `true`. Si me enviás el archivo, lo incluyo en los zips y viene activado.
## Prueba
- `pruebas/museo_smoke.py` ahora verifica también que no haya errores ni avisos en la consola y que Chrome no marque problemas (22 verificaciones).

# v36 — GSAP incluido y verificado, opciones frágiles eliminadas, barra superior ordenada (prueba 23/23)
## Corregido
- **El error `titulo-regular.woff2` seguía apareciendo:** en `js/opciones.js` estaban las tres opciones en `true` (`gsap`, `tipografia` y `audio`) sin tener los archivos de la tipografía ni de los sonidos. Para que no vuelva a pasar, **eliminé por completo esas opciones**: ya no existe `js/opciones.js`, ni la carga de tipografía, ni la de sonidos reales. Ahora el museo no pide ningún archivo que no venga dentro del zip.
- **GSAP:** usé el `gsap.min.js` (versión 3.13.0) que enviaste y ahora **viene incluido** en `js/vendor/` y se carga siempre, sin activar nada. Lo probé con la librería real (antes solo con una versión simulada): título letra por letra, tren del riel con inercia (se desplaza suavemente hacia su posición en vez de saltar), rastro dorado que crece detrás, tren horizontal con el frente hacia donde avanza y humo entre salas que aparece y se desvanece. Sin errores ni avisos en la consola.
- **Barra superior encima del cartel de la sala:** los botones se superponían con el nombre de la sala y dejaban ver el texto por debajo. Ahora tienen fondo sólido, son más compactos, nunca pisan el cartel, y por debajo de 1300 px de ancho (o con las herramientas de desarrollo abiertas) se agrupan en el botón «Menú».
## Cambiado
- Se quitaron del zip `audio/`, `fonts/LEEME-tipografia.md` y las guías de sonidos y tipografía opcionales. Si más adelante querés una tipografía propia o grabaciones reales de tren, enviámelas y las incluyo ya integradas, igual que GSAP.
- `js/vendor/LEEME-GSAP.md` explica que GSAP ya viene incluido y cómo quitarlo si hiciera falta.
## Prueba
- `pruebas/museo_smoke.py` verifica ahora también que GSAP esté cargado (23 verificaciones: portada en 4 tamaños, idiomas, buscador, glosario, juego, línea del tiempo, audioguía, avance guardado, consola sin errores y sin avisos de Chrome).

# v37 — versión final para subir (tipografía, créditos y documentación; prueba 23/23)
## Nuevo
- **Tipografía propia integrada:** títulos, años grandes, frases de sala, cartel del boleto y postales usan ahora **Cardo** (David J. Perry, licencia SIL OFL), una serif de aire académico e histórico. Estaba disponible en mi entorno, así que **no hace falta que descargues ni envíes nada**. Se incluyó solo el conjunto de letras necesario (Regular, Cursiva y Negrita, ≈ 75 KB en total) y su licencia en `fonts/LICENCIA-cardo.txt`. Si la letra no cargara, el museo usa la anterior sin errores.
- **Créditos ampliados:** la ventana «Créditos» ahora menciona las tipografías (Cardo, Source Serif 4, Source Sans 3 y Atkinson Hyperlegible, todas OFL), GSAP y una nota sobre los derechos de fotos y documentos. Traducido al inglés e italiano.
- **Documentación al día:** `README.md` describe ahora el museo (el archivo anterior pasó a una segunda sección), nueva `docs/MUSEO-INMERSIVO.md` (cómo agregar contenido, qué verificar, licencias) y `LISTA-FINAL-ANTES-DE-SUBIR.md`.
## Verificado
- Consola de Chrome sin errores ni avisos (con GSAP real y las tipografías), referencias de HTML y CSS existentes y con las mayúsculas correctas, 23 verificaciones automáticas aprobadas.
## Sin resolver (no dependen de mí)
- Derechos de las imágenes, prueba en celular real y con lector de pantalla, revisión humana de traducciones, sonidos reales, testimonios, plano de 1887 y video.

# v38 — voz de lectura más natural (probado con voces simuladas; prueba automática 23/23)
## Contexto
- La voz que se oía «robótica» es la que trae el navegador o el dispositivo (la web no puede crear una voz propia sin archivos de audio). Por eso no se puede garantizar el resultado en todos los equipos, pero sí elegir mejor y dar control.
## Nuevo
- **Elección automática de la voz más natural:** la web ordena las voces instaladas y toma primero las «Natural»/«Neural» (por ejemplo las de Microsoft Edge), las de Siri/«Premium»/«Enhanced» (iPhone) y las de Google, y prefiere español de Argentina, luego Latinoamérica. Descarta las voces tipo eSpeak.
- **Lectura por frases:** el texto se divide en frases de hasta 200 caracteres y se lee una por una, con pausas y entonación más naturales (y sin los cortes que algunos navegadores hacen en textos largos). Aplica a «Escuchar esta sala» y a la audioguía.
- **Botón «Voz»:** permite elegir manualmente entre las voces del dispositivo para el idioma activo (la elegida automáticamente va marcada con ★), ajustar la velocidad (0,70 a 1,20) y probarla. La elección se recuerda al volver. Traducido a inglés e italiano.
- **Barra superior:** en pantallas de hasta 1400 px de ancho los botones se agrupan en «Menú» (antes 1300 px), para que el nuevo botón no la sature.
## Para conseguir la voz más humana (depende de tu dispositivo)
- En **Microsoft Edge** (Windows) aparecen voces «Online (Natural)», como «Microsoft Elena Online (Natural) – Spanish (Argentina)», mucho más humanas; necesitan internet. Abrí el museo en Edge, tocá «Voz» y elegí una que diga «Natural».
- En **iPhone:** Ajustes → Accesibilidad → Contenido hablado → Voces → bajá una voz «Mejorada» o «Premium».
- En **Android:** Ajustes → Idioma → Salida de texto a voz → motor de Google.
- Para una voz **totalmente humana y siempre igual** se puede grabar una narración (por ejemplo de vecinos o docentes) y agregarla como audio; es una opción para más adelante.
