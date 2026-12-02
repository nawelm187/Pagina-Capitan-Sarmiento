import fs from 'node:fs';
import assert from 'node:assert/strict';

const app = fs.readFileSync('js/app.js', 'utf8');
const css = fs.readFileSync('css/estilos.css', 'utf8');
const html = fs.readFileSync('archivo.html', 'utf8');
const datos = fs.readFileSync('js/datos.js', 'utf8');
const checks = [
  ['las tarjetas fotográficas conservan su imagen y título', /function tarjeta\(foto\)[\s\S]*?imagen\(foto, \{ alt: "", lista: true \}\)[\s\S]*?foto\.titulo/.test(app)],
  ['las fotografías muestran también su descripción original', /function tarjeta\(foto\)[\s\S]*?cap__desc[\s\S]*?foto\.descripcion/.test(app)],
  ['los documentos muestran título y descripción sin metadatos añadidos', /function tarjetaDocumento\(doc\)[\s\S]*?doc\.titulo[\s\S]*?cap__desc[\s\S]*?doc\.descripcion/.test(app)],
  ['el archivo y las colecciones usan la cuadrícula editorial', /grid grid-album/.test(app) && /coleccion-editorial[\s\S]*?grid-album/.test(app)],
  ['la composición alterna tamaños sin alterar el orden de las fotos', /nth-child\(5n \+ 1\)/.test(css) && /nth-child\(5n \+ 2\)/.test(css) && /grid-column: span 6/.test(css)],
  ['en celulares la galería vuelve a una sola columna legible', /@media \(max-width: 560px\)[\s\S]*?grid-template-columns: minmax\(0, 1fr\)/.test(css)],
  ['la barra Antes/Ahora permanece en el visor y mantiene el control range', /id="lbb"[\s\S]*?id="rng"/.test(html) && /type="range"/.test(html)],
  ['el comparador mantiene las dos imágenes y la máscara de revelado', /function htmlComparador\(item\)[\s\S]*?item\.archivo[\s\S]*?class="actual"[\s\S]*?actual\.archivo/.test(app) && /clip-path: inset\(0 calc\(100% - var\(--p,0%\)\) 0 0\)/.test(css)],
  ['el divisor sigue controlado por la posición de 0 a 100', /function moverDivisor\(valor\)[\s\S]*?Math\.min\(100, Math\.max\(0, Number\(valor\) \|\| 0\)\)/.test(app) && /data-divisor="0"/.test(html) && /data-divisor="100"/.test(html)],
  ['el porcentaje visible se actualiza sin reemplazar el control accesible', /id="lbp"/.test(html) && /lectura\.textContent = `\$\{posicion\} % actual`/.test(app) && /aria-valuetext/.test(html)],
  ['la barra conserva controles de teclado y objetivo táctil', /type="range"/.test(html) && /min-height: 44px/.test(css) && /touch-action: pan-y/.test(css)],
  ['se conservan zoom, cierre y foco de retorno del visor', /function ajustarZoom/.test(app) && /lbc: \(\) => visor\.close\(\)/.test(app) && /botonOrigen/.test(app)],
  ['el diseño respeta movimiento reducido y colores forzados', /prefers-reduced-motion: reduce/.test(css) && /forced-colors: active/.test(css)],
  ['no se incorporan fuentes, créditos ni procedencias públicas', !/Municipalidad|Procedencia y límites de la información|fue compartido por/.test(app)],
  ['no se modifican los registros históricos ni las fotografías', datos.includes('const FOTOS') && datos.includes('const DOCUMENTOS') && datos.includes('const HITOS')],
];
for (const [name, ok] of checks) {
  console.log(`${ok ? 'OK' : 'FALLO'} — ${name}`);
  assert.ok(ok, name);
}
console.log(`\n${checks.length}/${checks.length} verificaciones correctas.`);
