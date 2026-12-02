import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let errores = 0;
let pruebas = 0;
const comprobar = (nombre, condicion, detalle = '') => {
  pruebas++;
  const ok = Boolean(condicion);
  if (!ok) errores++;
  console.log(`${ok ? '✓' : '✗'} ${nombre}${detalle ? ` — ${detalle}` : ''}`);
};

const datosScript = fs.readFileSync(path.join(root, 'js/datos.js'), 'utf8')
  + '\n;globalThis.__archivo = { FOTOS, DOCUMENTOS, HITOS, HISTORIA, GLOSARIO };';
const contexto = {};
vm.runInNewContext(datosScript, contexto, { timeout: 3000 });
const { FOTOS, DOCUMENTOS, HITOS, HISTORIA, GLOSARIO } = contexto.__archivo;

comprobar('el archivo de datos se interpreta', Boolean(FOTOS && DOCUMENTOS && HITOS));
comprobar('conteo de fotografías conservado', FOTOS.length === 9, `${FOTOS.length}`);
comprobar('conteo de documentos conservado', DOCUMENTOS.length === 4, `${DOCUMENTOS.length}`);
comprobar('conteo de acontecimientos conservado', HITOS.length === 40, `${HITOS.length}`);
comprobar('capítulos y glosario están presentes', HISTORIA.length === 17 && GLOSARIO.length === 37, `${HISTORIA.length} capítulos · ${GLOSARIO.length} términos`);

for (const [nombre, lista] of [['fotografías', FOTOS], ['documentos', DOCUMENTOS]]) {
  const ids = lista.map((x) => x.id);
  comprobar(`identificadores únicos en ${nombre}`, new Set(ids).size === ids.length);
}

const idsFoto = new Set(FOTOS.map((x) => x.id));
const idsDoc = new Set(DOCUMENTOS.map((x) => x.id));
for (const foto of FOTOS) {
  comprobar(`archivo fotográfico existente: ${foto.id}`, fs.existsSync(path.join(root, foto.archivo)), foto.archivo);
  if (foto.miniatura) comprobar(`miniatura existente: ${foto.id}`, fs.existsSync(path.join(root, foto.miniatura)), foto.miniatura);
  if (foto.actual?.archivo) comprobar(`foto actual existente: ${foto.id}`, fs.existsSync(path.join(root, foto.actual.archivo)), foto.actual.archivo);
}
for (const doc of DOCUMENTOS) {
  comprobar(`archivo documental existente: ${doc.id}`, fs.existsSync(path.join(root, doc.archivo)), doc.archivo);
  if (doc.miniatura) comprobar(`miniatura documental existente: ${doc.id}`, fs.existsSync(path.join(root, doc.miniatura)), doc.miniatura);
  comprobar(`fecha documental válida: ${doc.id}`, Boolean(doc.fecha && Number.isInteger(doc.anio)), `${doc.fecha} · ${doc.anio}`);
}
for (const hito of HITOS) {
  comprobar(`acontecimiento completo: ${hito.anio} ${hito.titulo}`, Number.isInteger(hito.anio) && hito.fecha && hito.titulo && hito.descripcion);
  for (const id of hito.relacionadas || []) comprobar(`relación fotográfica válida: ${hito.anio} → ${id}`, idsFoto.has(id));
  for (const id of hito.documentos || []) comprobar(`relación documental válida: ${hito.anio} → ${id}`, idsDoc.has(id));
}

const eventos = [...HITOS, ...DOCUMENTOS.filter((d) => d.fecha).map((d) => ({ anio: d.anio }))]
  .sort((a, b) => a.anio - b.anio);
const anios = [...new Set(eventos.map((x) => x.anio))];
comprobar('rango cronológico derivado de los datos', anios[0] === 1586 && anios.at(-1) === 2011, `${anios[0]}–${anios.at(-1)}`);
comprobar('años con registros derivados de los datos', anios.length === 38, `${anios.length}`);
comprobar('total de entradas cronológicas derivado de los datos', eventos.length === 44, `${eventos.length}`);

const app = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'archivo.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'css/estilos.css'), 'utf8');
comprobar('locomotora vectorial integrada en la cronología', app.includes('function htmlLocomotora()') && app.includes('class="tren-fallback tren-editorial"'));
comprobar('ilustración ferroviaria con ruedas, bielas y vapor', ['tren-ruedas', 'tren-rueda', 'tren-bielas', 'tren-humo'].every((clase) => app.includes(`class="${clase}"`)));
comprobar('la locomotora acompaña el año elegido en su propia pista', app.includes('tren.style.left = `${centro}px`') && app.includes('function centrarEnPista'));
comprobar('el desplazamiento de la pista solo ocurre al acercarse a un borde', app.includes('necesitaDesplazamiento') && app.includes('pista.scrollTo({ left: destino, behavior: "smooth" })'));
comprobar('la ilustración no se anuncia como documento histórico', app.includes('no representa un modelo ferroviario identificado en el archivo'));
comprobar('animaciones asociadas al cambio de estación', app.includes('classList.add("en-marcha")') && css.includes('@keyframes cronologia-rueda') && css.includes('@keyframes cronologia-vapor'));
comprobar('el movimiento reducido está contemplado', css.includes('@media (prefers-reduced-motion: reduce)') && app.includes('prefers-reduced-motion: reduce'));
comprobar('no se carga Three.js ni el prototipo remoto en la página pública', !html.includes('locomotora-3d.js') && !html.includes('three.module.js'));
comprobar('la URL permite abrir un año concreto', app.includes('#/linea-de-tiempo/${anio}') && app.includes('history.replaceState'));
comprobar('la cronología conserva la lista completa', app.includes('cronologia-lista') && app.includes('Consultar todos los acontecimientos'));
comprobar('la paleta base original se conserva', ['--bg: #f5efe3', '--surf: #ece4d4', '--ink: #1f1c18', '--mut: #5c554a', '--line: #d3c8b3', '--acc: #6a1b2a', '--onacc: #fbf6ec'].every((v) => css.includes(v)));

// Comprueba referencias locales al HTML y a las hojas de estilo.
for (const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
  const raw = match[1];
  if (/^(?:https?:|data:|mailto:|tel:)/i.test(raw)) continue;
  comprobar(`recurso local de HTML existente: ${raw}`, fs.existsSync(path.join(root, raw)));
}
for (const match of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
  const raw = match[1].trim();
  if (/^(?:https?:|data:)/i.test(raw)) continue;
  comprobar(`recurso local de CSS existente: ${raw}`, fs.existsSync(path.resolve(root, 'css', raw)));
}

console.log(`\n${pruebas} comprobaciones · ${errores} errores`);
if (errores) process.exitCode = 1;
