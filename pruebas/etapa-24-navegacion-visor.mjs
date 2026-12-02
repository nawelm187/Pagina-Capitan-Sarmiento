import fs from 'node:fs';
import assert from 'node:assert/strict';
const app = fs.readFileSync('js/app.js', 'utf8');
const css = fs.readFileSync('css/estilos.css', 'utf8');
const html = fs.readFileSync('archivo.html', 'utf8');
const checks = [
  ['el visor incorpora navegación anterior y siguiente', /data-visor-nav="-1"/.test(html) && /data-visor-nav="1"/.test(html)],
  ['la posición de la pieza se comunica mediante una región viva', /id="lbpos" aria-live="polite"/.test(html) && /posicion\.textContent = `\$\{indiceVisor \+ 1\} de \$\{visorLista\.length\}`/.test(app)],
  ['la secuencia distingue fotografías y documentos', /visorLista = FOTOS\.some\(\(foto\) => foto\.id === item\.id\) \? FOTOS : DOCUMENTOS/.test(app)],
  ['los controles se desactivan al llegar a los extremos', /anterior\.disabled = indiceVisor <= 0/.test(app) && /siguiente\.disabled = indiceVisor >= visorLista\.length - 1/.test(app)],
  ['la navegación actualiza imagen, título y descripción de la pieza', /function mostrarPiezaEnVisor[\s\S]*?item\.archivo[\s\S]*?item\.titulo[\s\S]*?item\.descripcion/.test(app)],
  ['el zoom vuelve al encuadre completo al cambiar de pieza', /function mostrarPiezaEnVisor[\s\S]*?ajustarZoom\(1\)/.test(app)],
  ['el comparador se reinicia en el extremo antiguo al cambiar de fotografía', /if \(item\.actual\)[\s\S]*?\$\("#rng"\)\.value = 0[\s\S]*?moverDivisor\(0\)/.test(app)],
  ['las flechas del teclado permiten recorrer piezas', /navegarVisor\(evento\.key === "ArrowRight" \? 1 : -1\)/.test(app)],
  ['las flechas no interfieren con controles de formulario', /objetivo\.matches\("input, textarea, select, \[contenteditable='true'\]"\)/.test(app)],
  ['al cerrar se sincroniza la ficha con la última pieza visitada', /location\.hash = `#\/\$\{tipo\}\/\$\{pieza\.id\}`/.test(app)],
  ['si no hubo navegación, se conserva el retorno de foco original', /else if \(botonOrigen && document\.contains\(botonOrigen\)\)\s*\{\s*botonOrigen\.focus\(\)/.test(app)],
  ['los controles tienen tamaño táctil y diseño móvil', /visor__navegacion button \{ min-height: 42px; \}/.test(css) && /@media \(max-width: 560px\)[\s\S]*?visor__navegacion/.test(css)],
  ['se conservan movimiento reducido y colores forzados', /@media \(prefers-reduced-motion: reduce\)[\s\S]*?visor__navegacion/.test(css) && /@media \(forced-colors: active\)[\s\S]*?visor__navegacion/.test(css)],
  ['el visor conserva su barra Antes/Ahora y el control deslizante', /id="lbb"[\s\S]*?id="rng"/.test(html) && /type="range" min="0" max="100"/.test(html)],
  ['el divisor sigue siendo controlado por la posición original de 0 a 100', /function moverDivisor\(valor\)[\s\S]*?Math\.min\(100, Math\.max\(0, Number\(valor\) \|\| 0\)\)/.test(app)],
  ['no se alteran registros históricos ni se agregan fuentes o procedencias', /const FOTOS =/.test(fs.readFileSync('js/datos.js','utf8')) && !/Municipalidad|Procedencia y límites de la información|fue compartido por/.test(app)],
];
for (const [name, ok] of checks) { console.log(`${ok ? 'OK' : 'FALLO'} — ${name}`); assert.ok(ok, name); }
console.log(`\n${checks.length}/${checks.length} verificaciones correctas.`);
