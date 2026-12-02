import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let total = 0;
let errors = 0;
const check = (description, condition) => {
  total += 1;
  if (!condition) errors += 1;
  console.log(`${condition ? '✓' : '✗'} ${description}`);
};
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const exists = (file) => fs.existsSync(path.join(root, file));

const html = read('archivo.html');
const css = read('css/estilos.css');
const app = read('js/app.js');
const data = read('js/datos.js');
const csp = html.match(/Content-Security-Policy" content="([^"]+)"/i)?.[1] || '';

check('El documento incluye una política CSP.', Boolean(csp));
check('La política bloquea conexiones de red (connect-src none).', /connect-src 'none'/.test(csp));
check('La política permite scripts propios y archivos locales file://.', /script-src 'self' file:/.test(csp));
check('La política permite fuentes propias y archivos locales file://.', /font-src 'self' file:/.test(csp));
check('La política bloquea marcos, objetos y workers externos.', /frame-src 'none'/.test(csp) && /object-src 'none'/.test(csp) && /worker-src 'none'/.test(csp));

const localAssets = [
  ...[...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => ({ from: 'archivo.html', value: m[1] })).filter((x) => !x.value.startsWith('#') && !x.value.startsWith('data:') && !x.value.startsWith('mailto:')),
  ...[...css.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map((m) => ({ from: 'css/estilos.css', value: m[1] })).filter((x) => !x.value.startsWith('data:')),
];
for (const asset of localAssets) {
  const clean = asset.value.split(/[?#]/)[0];
  const absolute = path.resolve(root, path.dirname(asset.from), clean);
  check(`Recurso local disponible: ${asset.from} → ${clean}`, fs.existsSync(absolute));
}

const imagePaths = [...data.matchAll(/(?:archivo|miniatura):\s*"(img\/[^"]+)"/g)].map((m) => m[1]);
for (const image of new Set(imagePaths)) check(`Imagen del catálogo incluida: ${image}`, exists(image));

const fontPaths = [...css.matchAll(/url\(["']?\.\.\/fonts\/([^"')]+)["']?\)/g)].map((m) => `fonts/${m[1]}`);
for (const font of new Set(fontPaths)) check(`Fuente local incluida: ${font}`, exists(font));
check('Hay archivos WOFF2 empaquetados.', fs.readdirSync(path.join(root, 'fonts')).some((f) => f.endsWith('.woff2')));

const runtime = `${html}\n${css}\n${app}\n${data}`;
const runtimeWithoutSvgNamespace = runtime.replaceAll('http://www.w3.org/2000/svg', '');
check('No hay direcciones HTTP/HTTPS en recursos de ejecución.', !/https?:\/\//i.test(runtimeWithoutSvgNamespace));
check('No hay fetch, XMLHttpRequest, WebSocket ni EventSource.', !/\bfetch\s*\(|XMLHttpRequest|new\s+WebSocket|new\s+EventSource/i.test(runtime));
check('No hay importaciones dinámicas remotas ni referencias a CDN.', !/import\s*\(\s*["']https?:|three\.module|jsdelivr|unpkg|cdnjs/i.test(runtime));
check('No se usa reconocimiento de voz ni se solicita micrófono.', !/SpeechRecognition|webkitSpeechRecognition|getUserMedia|id="hablar"/i.test(runtime));
check('La lectura de voz solo admite voces declaradas locales.', /voz\.localService\s*===\s*true/.test(app));
check('La búsqueda de imágenes se filtra en el catálogo local.', /FOTOS\.filter\(coincide\)/.test(app));
check('La política no permite formularios fuera del paquete.', /form-action 'self'/.test(csp));
check('Existe el acceso de apertura de Windows.', exists('ABRIR-MUSEO.bat'));
check('Existe el acceso de apertura de macOS.', exists('ABRIR-MUSEO.command'));
check('Existe el acceso de apertura de Linux.', exists('ABRIR-MUSEO.sh'));
check('Existe la hoja de instrucciones de exposición offline.', exists('INSTRUCCIONES-PRESENTACION-OFFLINE.txt'));
check('Se retiró el prototipo Three.js que dependía de una CDN.', !exists('js/locomotora-3d.js'));

console.log(`\n${total} comprobaciones · ${errors} errores`);
if (errors) process.exitCode = 1;
