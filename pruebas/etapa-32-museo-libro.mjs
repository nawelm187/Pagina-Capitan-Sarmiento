import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const app = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'css/estilos.css'), 'utf8');
const datos = fs.readFileSync(path.join(root, 'js/datos.js'), 'utf8');
const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
let total = 0;
let fallos = 0;
const ok = (nombre, condicion) => {
  total++;
  if (!condicion) fallos++;
  console.log(`${condicion ? '✓' : '✗'} ${nombre}`);
};

const datosContexto = {};
vm.runInNewContext(`${datos}\n;globalThis.__catalogo={FOTOS,DOCUMENTOS,HITOS,HISTORIA,RESUMEN};`, datosContexto);
const { FOTOS, DOCUMENTOS, HITOS, HISTORIA } = datosContexto.__catalogo;
const hashDatos = crypto.createHash('sha256').update(datos).digest('hex');
const render = {
  FOTOS, DOCUMENTOS, HITOS, HISTORIA, RESUMEN: datosContexto.__catalogo.RESUMEN,
  ajustes: { facil: false },
  escapar: (valor) => String(valor).replace(/[&<>"']/g, (caracter) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[caracter])),
  imagen: (foto) => `<img data-imagen="${foto.id}" alt="${foto.textoAlternativo}">`,
  tarjetaDocumento: (doc) => `<a data-documento="${doc.id}" href="#/documento/${doc.id}">${doc.titulo}</a>`,
  htmlLsa: () => '',
  contenedor: (html) => html,
  textoBotonFacil: () => 'Ver en lectura fácil',
};
const inicioBloque = app.indexOf('/* La historia se conecta con piezas existentes');
const finBloque = app.indexOf('\nfunction paginaGlosario()', inicioBloque);
if (inicioBloque < 0 || finBloque < 0) throw new Error('No se encontró el bloque del libro histórico');
vm.runInNewContext(`${app.slice(inicioBloque, finBloque)}\nglobalThis.__libro={paginaHistoria,htmlLibroPortada,htmlLibroCapitulo,htmlIndiceLibro};`, render);
const { paginaHistoria, htmlLibroPortada, htmlLibroCapitulo, htmlIndiceLibro } = render.__libro;
const portada = paginaHistoria();
const apertura = portada.html;
const spreads = HISTORIA.map((_, indice) => htmlLibroCapitulo(indice));

ok('se conservan 17 capítulos, 40 hitos, 9 fotografías y 4 documentos', HISTORIA.length === 17 && HITOS.length === 40 && FOTOS.length === 9 && DOCUMENTOS.length === 4);
ok('el catálogo histórico conserva la huella SHA-256 original', hashDatos === 'e45677e3f0ec867ec91916b556bfd249947cdbaa40543c57496ff59d3d45b421');
ok('la portada del libro usa una fotografía existente del archivo', htmlLibroPortada().includes('data-imagen="calle-arbolada-con-comercios"'));
ok('la portada contiene una acción funcional para abrir el libro', apertura.includes('data-libro-abrir') && app.includes('if (abrirLibroBoton) return abrirLibro(0)'));
ok('la cubierta no contiene columnas vacías que desplacen la fotografía o el título', !apertura.includes('libro-portada__lomo') && /grid-template-columns: minmax\(0, 1\.05fr\) minmax\(19rem, \.95fr\)/.test(css));
ok('el libro comienza cerrado y los documentos no irrumpen en la portada', apertura.includes('libro-portada') && /id="historia-documentos"[^>]*hidden/.test(apertura));
ok('el índice contiene los 17 capítulos con la selección actual identificada', HISTORIA.every((capitulo, indice) => htmlIndiceLibro(indice).includes(`data-libro-ir="${indice}"`) && htmlIndiceLibro(indice).includes(capitulo.titulo) && htmlIndiceLibro(indice).includes('aria-current="step"')));
ok('cada capítulo produce una doble página con folios únicos y navegación', spreads.every((html, indice) => html.includes(`data-libro-indice="${indice}"`) && html.includes(`>${String(indice * 2 + 1).padStart(2, '0')}</span>`) && html.includes(`>${String(indice * 2 + 2).padStart(2, '0')}</span>`) && html.includes('data-libro-anterior') && html.includes('data-libro-siguiente')));
const escaparTexto = (valor) => String(valor).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;").replace(/'/g, "&#39;");
ok('todo el texto original aparece una sola vez en su doble página', HISTORIA.every((capitulo, indice) => capitulo.parrafos.every((parrafo) => spreads[indice].split(escaparTexto(parrafo)).length === 2)));
ok('la lectura fácil usa los párrafos del campo facil, sin sustituir el catálogo', app.includes('ajustes.facil ? seccion.facil : seccion.parrafos') && app.includes('Ver en lectura fácil'));
ok('las piezas fotográficas proceden únicamente de IDs existentes', spreads.every((html) => [...html.matchAll(/data-abrir="([^"]+)"/g)].every((match) => FOTOS.some((foto) => foto.id === match[1]))));
ok('las fechas y acontecimientos enlazan con la línea de tiempo existente', spreads.every((html, indice) => (HISTORIA[indice].titulo in { 'El Pago de los Arrecifes': 1, 'Antes de que existiera el pueblo': 1, 'Los campos de Ramona Molina de Urioste': 1, 'La estación': 1, 'La fundación del pueblo': 1, 'La iglesia de San Carlos Borromeo': 1, 'Gerardo Gómez': 1, 'El Monasterio de San Pablo': 1, 'Un pueblo dividido por las vías': 1, 'La Luisa': 1, 'La autonomía': 1, 'El ferrocarril después': 1, 'La Bandera Bonaerense': 1 }) ? /href="#\/linea-de-tiempo\//.test(html) : true));
ok('los cuatro documentos permanecen en el apéndice del libro', DOCUMENTOS.every((doc) => apertura.includes(`data-documento="${doc.id}"`)));
ok('el avance usa una animación de hoja 3D y controles anterior/siguiente reales', app.includes('libro-hoja__frente') && css.includes('@keyframes libro-giro-adelante') && app.includes('pasarPaginaLibro(estadoLibro.indice + 1, 1)'));
ok('el libro soporta flechas de teclado y gesto horizontal', app.includes('ArrowLeft", "ArrowRight') && app.includes('gestoLibro') && app.includes('pointerup'));
ok('las transiciones respetan prefers-reduced-motion', app.includes('prefers-reduced-motion: reduce') && css.includes('@media (prefers-reduced-motion: reduce)') && css.includes('.libro-hoja { animation: none !important; }'));
ok('se mantienen los colores originales de la interfaz', ['--bg: #f5efe3', '--surf: #ece4d4', '--ink: #1f1c18', '--mut: #5c554a', '--line: #d3c8b3', '--acc: #6a1b2a', '--onacc: #fbf6ec'].every((token) => css.includes(token)));
ok('las imágenes del libro no reciben filtros cromáticos', /\.libro-portada__imagen img\s*\{[^}]*filter:\s*none;/s.test(css) && /\.libro-pagina \.historia-pieza img\s*\{[^}]*filter:\s*none;/s.test(css));
ok('el libro se adapta a móvil y mantiene el índice utilizable', css.includes('@media (max-width: 720px)') && css.includes('.libro-doble { grid-template-columns: minmax(0, 1fr); }') && css.includes('.libro-indice nav'));
ok('en móvil el paso de página se adapta a la lectura vertical', css.includes('.libro-hoja { display: none; }') && css.includes('.libro-doble--girando { animation: libro-pasar-movil'));
ok('hay soporte de colores forzados y estados visibles de teclado', css.includes('@media (forced-colors: active)') && css.includes(':focus-visible'));
ok('el foco del título programático no deja un marco decorativo al abrir el capítulo', css.includes('#libro-capitulo-titulo:focus { outline: none; }'));
ok('el recorrido no agrega analítica, peticiones de red ni telemetría', !/sendBeacon|gtag\(|analytics|fetch\(|XMLHttpRequest/i.test(app));
ok('la guía de ayuda explica el libro y sus controles', app.includes('Abrir el libro') && app.includes('deslizamiento horizontal') && app.includes('Índice del libro') && readme.includes('Etapa 32 — Museo digital en forma de libro'));
ok('los enlaces a los capítulos desde la cronología siguen siendo profundos', /href="#\/historia\/\$\{INDICE_CAPITULO_POR_HITO\.get\(evento\.titulo\)\}"/.test(app) && app.includes('const indice = /^\\d+$/'));

console.log(`\n${total} comprobaciones · ${fallos} errores · ${spreads.length} dobles páginas evaluadas`);
if (fallos) process.exitCode = 1;
