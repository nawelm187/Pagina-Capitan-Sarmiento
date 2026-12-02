import fs from 'node:fs';
import assert from 'node:assert/strict';

const app = fs.readFileSync('js/app.js', 'utf8');
const css = fs.readFileSync('css/estilos.css', 'utf8');
const html = fs.readFileSync('archivo.html', 'utf8');
const datos = fs.readFileSync('js/datos.js', 'utf8');

const checks = [
  ['la cronología conserva la selección de años', /class="anio-tab"[\s\S]*?aria-selected="\$\{activo\}"/.test(app)],
  ['la cronología conserva la lista completa alternativa', /class="lista-completa cronologia-lista"/.test(app)],
  ['la cabecera de cronología usa cantidades derivadas de los datos', app.includes('${anios.length}') && app.includes('${eventos.length}')],
  ['se mantiene la relación de documentos y fotografías con los hechos', /htmlMediosDelHecho\(evento\)/.test(app)],
  ['se conserva el carácter ferroviario ornamental de la línea', /\.anios::before[\s\S]*?repeating-linear-gradient/.test(css) && /tren-en-via/.test(app)],
  ['la renovación conserva la paleta cálida y el lenguaje de papel', /--papel:[\s\S]*?--bronce:/.test(css) && /\.panel-anio[\s\S]*?repeating-linear-gradient/.test(css)],
  ['las tarjetas mantienen título e imagen', /function tarjeta\(foto\)[\s\S]*?class="cap"[\s\S]*?foto\.titulo/.test(app)],
  ['hay adaptación móvil para la cronología', /@media \(max-width: 640px\)[\s\S]*?\.cronologia-cabecera/.test(css)],
  ['se respeta movimiento reducido', /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.ph/.test(css)],
  ['se conserva el soporte de colores forzados', /@media \(forced-colors: active\)[\s\S]*?\.panel-anio/.test(css)],
  ['no se incorporan datos históricos nuevos al archivo de datos', datos.includes('const HITOS') && datos.includes('const FOTOS')],
  ['se mantienen las rutas principales del sitio', ['#/archivo','#/documentos','#/historia','#/linea-de-tiempo','#/colecciones'].every(x => html.includes(x))],
];
for (const [name, ok] of checks) {
  console.log(`${ok ? 'OK' : 'FALLO'} — ${name}`);
  assert.ok(ok, name);
}
console.log(`\n${checks.length}/${checks.length} verificaciones correctas.`);
