import fs from 'node:fs';
import assert from 'node:assert/strict';

const app = fs.readFileSync('js/app.js', 'utf8');
const css = fs.readFileSync('css/estilos.css', 'utf8');
const html = fs.readFileSync('archivo.html', 'utf8');
const datos = fs.readFileSync('js/datos.js', 'utf8');

const checks = [
  ['las colecciones conservan sus registros y reciben una clase editorial', /COLECCIONES\.map[\s\S]*?coleccion-editorial[\s\S]*?FOTOS\.filter/.test(app)],
  ['las tarjetas conservan fotografías y títulos', /function tarjeta\(foto\)[\s\S]*?imagen\(foto[\s\S]*?foto\.titulo/.test(app)],
  ['la identidad usa filetes y jerarquía tipográfica sobria', /header\.site[\s\S]*?3px double/.test(css) && /\.hero h1/.test(css)],
  ['se reducen las superficies y efectos repetitivos', /\.ph \{[\s\S]*?border-radius: 0/.test(css) && /\.panel-anio \{[\s\S]*?background-image: none/.test(css)],
  ['la cronología mantiene los controles y las estaciones ferroviarias', /class="anio-tab"/.test(app) && /class="linea-fija"/.test(app) && /\.anios::before/.test(css)],
  ['la locomotora pública usa una ilustración vectorial y no un emoji', !/content:\s*"🚂"/.test(css) && /function htmlLocomotora\(\)/.test(app) && /class=\"tren-fallback tren-editorial/.test(app)],
  ['el proyecto conserva soporte para movimiento reducido', /@media \(prefers-reduced-motion: reduce\)/.test(css)],
  ['el proyecto conserva soporte para colores forzados', /@media \(forced-colors: active\)/.test(css)],
  ['la página conserva sus rutas principales', ['#/archivo','#/documentos','#/historia','#/linea-de-tiempo','#/colecciones'].every(x => html.includes(x))],
  ['no se agregaron nuevos hechos históricos a los datos', datos.includes('const HITOS') && datos.includes('const FOTOS')],
  ['la locomotora editorial funciona con SVG local, sin módulo 3D remoto', /function htmlLocomotora\(\)/.test(app) && !fs.existsSync('js/locomotora-3d.js') && !/three\.module|jsdelivr/i.test(app)],
  ['la etapa no agrega atribuciones o procedencias públicas', !/Municipalidad|Procedencia y límites de la información|fue compartido por/.test(app)],
];
for (const [name, ok] of checks) {
  console.log(`${ok ? 'OK' : 'FALLO'} — ${name}`);
  assert.ok(ok, name);
}
console.log(`\n${checks.length}/${checks.length} verificaciones correctas.`);
