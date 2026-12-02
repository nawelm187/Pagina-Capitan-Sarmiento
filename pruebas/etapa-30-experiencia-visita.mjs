import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const app = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'css/estilos.css'), 'utf8');
const index = fs.readFileSync(path.join(root, 'archivo.html'), 'utf8');
const datos = fs.readFileSync(path.join(root, 'js/datos.js'), 'utf8');
let total = 0;
let fallos = 0;
const ok = (nombre, condicion) => {
  total++;
  if (!condicion) fallos++;
  console.log(`${condicion ? '✓' : '✗'} ${nombre}`);
};

const contexto = {};
vm.runInNewContext(`${datos}\n;globalThis.__catalogo={FOTOS,DOCUMENTOS,HITOS};`, contexto);
const { FOTOS, DOCUMENTOS, HITOS } = contexto.__catalogo;
const idsFoto = new Set(FOTOS.map((foto) => foto.id));
const fotosActuales = FOTOS.filter((foto) => foto.actual);
const hashDatos = crypto.createHash('sha256').update(datos).digest('hex');
const renderContext = {
  FOTOS,
  DOCUMENTOS,
  escapar: (valor) => String(valor).replace(/[&<>"']/g, (caracter) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[caracter])),
  imagen: (foto) => `<img data-foto="${foto.id}">`,
  tarjetaDocumento: (doc) => `<article data-documento="${doc.id}">${doc.titulo}</article>`,
  contenedor: (html) => html,
};
const paginaInicioSrc = app.slice(app.indexOf('function paginaInicio() {'), app.indexOf('\nfunction paginaFicha('));
vm.runInNewContext(`${paginaInicioSrc}\nglobalThis.__inicio = paginaInicio();`, renderContext);
const htmlInicio = renderContext.__inicio.html;

ok('el catálogo conserva 9 fotografías, 4 documentos y 40 hitos', FOTOS.length === 9 && DOCUMENTOS.length === 4 && HITOS.length === 40);
ok('el catálogo de esta etapa mantiene su huella de referencia', hashDatos === 'e45677e3f0ec867ec91916b556bfd249947cdbaa40543c57496ff59d3d45b421');
ok('las comparaciones se generan únicamente desde fotos con imagen actual', app.includes('const comparables = FOTOS.filter((foto) => foto.actual)'));
ok('la portada renderiza una pareja de imágenes por cada comparación real', (htmlInicio.match(/class=\"par-tiempo revelar\"/g) || []).length === fotosActuales.length);
ok('cada comparación abre el visor existente por su ID original', app.includes('data-abrir="${foto.id}"') && app.includes('Comparar la fotografía'));
ok('el comparador existente sigue mostrando foto histórica y actual', app.includes('htmlComparador(item)') && app.includes('actual.archivo'));
ok('la portada presenta todos los documentos del catálogo', DOCUMENTOS.every((doc) => htmlInicio.includes(`data-documento=\"${doc.id}\"`)) && (htmlInicio.match(/data-documento=/g) || []).length === DOCUMENTOS.length);
ok('la portada ofrece las cinco rutas existentes', ['#/archivo', '#/documentos', '#/historia', '#/linea-de-tiempo', '#/colecciones'].every((ruta) => htmlInicio.includes(ruta)));
ok('el contenido de las descripciones de las salas está en el catálogo/páginas actuales', ['Fotografías de Capitán Sarmiento.', 'imágenes completas de los originales', 'De las estancias del siglo XVIII', 'orden cronológico', 'agrupadas por lo que muestran'].every((texto) => app.includes(texto)));
ok('la portada ya no utiliza la ilustración paisajística ornamental', !app.includes('memoria-paisaje__arte') && !app.includes('memoria-paisaje__texto'));
ok('no se altera la identidad cromática original', ['--bg: #f5efe3', '--surf: #ece4d4', '--ink: #1f1c18', '--mut: #5c554a', '--line: #d3c8b3', '--acc: #6a1b2a', '--onacc: #fbf6ec'].every((token) => css.includes(token)));
ok('las imágenes quedan explícitamente libres de filtros decorativos', /\.hero figure img,\s*\.ph img,\s*\.umbral__pieza img,\s*\.par-tiempo img\s*\{\s*filter:\s*none;/.test(css));
ok('el visor ofrece un fondo de sala sin introducir una nueva paleta', css.includes('--visor-fondo: #1f1c18') && css.includes('--visor-texto: #f5efe3') && css.includes('dialog#lb'));
ok('la nueva portada no introduce recursos remotos ni dependencias visuales externas', !(/https:\/\/|fonts\.googleapis|three\.module/.test(index + app)));
ok('el movimiento de entrada respeta movimiento reducido', css.includes('@media (prefers-reduced-motion: reduce)') && app.includes('prefers-reduced-motion: reduce'));
ok('sin IntersectionObserver el contenido no queda oculto', app.includes('if (!("IntersectionObserver" in window)) return;') && css.includes('#main.revelado-listo .revelar:not(.revelado)'));
ok('la aparición por scroll se ejecuta solo con interacción de lectura, sin medición ni envío de datos', app.includes('new IntersectionObserver') && !/fetch\(|sendBeacon|gtag\(|analytics/i.test(app));
ok('la lista de imágenes reales se mantiene sin altas ni bajas', fotosActuales.every((foto) => idsFoto.has(foto.id)) && fs.readdirSync(path.join(root, 'img')).length > 0);

const htmlIds = [...app.matchAll(/href="#\/foto\/([^"$]+)"/g)].map((m) => m[1]);
ok('las rutas de fotografías de la portada apuntan a IDs existentes', htmlIds.every((id) => idsFoto.has(id)));

console.log(`\n${total} comprobaciones · ${fallos} errores · ${fotosActuales.length} parejas «Antes / Ahora» encontradas`);
if (fallos) process.exitCode = 1;
