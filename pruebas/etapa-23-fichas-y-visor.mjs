import fs from 'node:fs';
import assert from 'node:assert/strict';
const app = fs.readFileSync('js/app.js', 'utf8');
const css = fs.readFileSync('css/estilos.css', 'utf8');
const html = fs.readFileSync('archivo.html', 'utf8');
const datos = fs.readFileSync('js/datos.js', 'utf8');
const ficha = app.slice(app.indexOf('function paginaFicha'), app.indexOf('/* Archivo: búsqueda'));
const checks = [
  ['las fichas conservan el título y la descripción originales', /ficha__lectura[\s\S]*?titulo-ficha[\s\S]*?item\.descripcion/.test(app)],
  ['las fichas distinguen solo el tipo general fotografía/documento', /const tipo = esDocumento \? "Documento" : "Fotografía"/.test(app)],
  ['la imagen principal conserva su apertura accesible al visor', /class="zoomable" data-abrir="\$\{item\.id\}"/.test(app) && /aria-label="Ampliar imagen/.test(app)],
  ['se mantiene el botón de ampliación y comparación en las fichas', app.includes('data-abrir="${item.id}">${textoBoton}')],
  ['las descripciones no se sustituyen por metadatos inventados', /escapar\(item\.descripcion\)/.test(ficha) && !/item\.epoca|procedencia|autoría|fuente/i.test(ficha)],
  ['las fichas usan una lámina enmarcada y lectura editorial adaptable', /ficha__marco/.test(css) && /ficha-archivo/.test(css) && /@media \(max-width: 899px\)/.test(css)],
  ['el visor presenta la descripción original junto al título', /id="lbd"/.test(html) && /\$\("#lbd"\)\.textContent = item\.descripcion/.test(app)],
  ['el visor mantiene los controles de zoom y agrega encajar', /data-zoom="-1"/.test(html) && /data-zoom="1"/.test(html) && /data-zoom-reset/.test(html)],
  ['el porcentaje de zoom se actualiza y se anuncian los cambios', /id="lbz" aria-live="polite"/.test(html) && /lecturaZoom\.textContent = `\$\{Math\.round\(nivelZoom \* 100\)\} %`/.test(app)],
  ['el visor limita el zoom entre 100 y 400 por ciento', /Math\.min\(4, Math\.max\(1, nivel\)\)/.test(app)],
  ['la barra Antes/Ahora mantiene sus identificadores y rango 0–100', /id="lbb"/.test(html) && /id="rng"/.test(html) && /type="range" min="0" max="100"/.test(html)],
  ['la superposición de las dos fotografías y el divisor se mantienen', /function htmlComparador\(item\)[\s\S]*?class="actual"[\s\S]*?class="divisor"/.test(app) && /clip-path: inset\(0 calc\(100% - var\(--p,0%\)\) 0 0\)/.test(css)],
  ['se conservan los botones de foto antigua y foto actual', /data-divisor="0"/.test(html) && /data-divisor="100"/.test(html)],
  ['el foco vuelve al control que abrió el visor', /visor\.addEventListener\("close"[\s\S]*?botonOrigen\.focus\(\)/.test(app)],
  ['se conservan los ajustes de accesibilidad del sistema', /prefers-reduced-motion: reduce/.test(css) && /forced-colors: active/.test(css)],
  ['no se incorporan procedencias, créditos ni referencias institucionales', !/Municipalidad|Procedencia y límites de la información|fue compartido por/.test(app)],
  ['los datos de fotos, documentos e hitos permanecen en su archivo original', datos.includes('const FOTOS') && datos.includes('const DOCUMENTOS') && datos.includes('const HITOS')],
];
for (const [name, ok] of checks) { console.log(`${ok ? 'OK' : 'FALLO'} — ${name}`); assert.ok(ok, name); }
console.log(`\n${checks.length}/${checks.length} verificaciones correctas.`);
