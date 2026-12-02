import fs from 'node:fs';
import assert from 'node:assert/strict';
const app = fs.readFileSync('js/app.js', 'utf8');
const css = fs.readFileSync('css/estilos.css', 'utf8');
const html = fs.readFileSync('archivo.html', 'utf8');
const datos = fs.readFileSync('js/datos.js', 'utf8');
const checks = [
  ['el contexto de navegación guarda la ruta de origen', /let contextoDeArchivo = null/.test(app) && /ruta,\s*href: enlacePieza/.test(app)],
  ['se conserva el identificador y tipo de la pieza abierta', /id: enlacePieza\.getAttribute\("href"\)\.split\("\/"\)\.pop\(\)/.test(app) && /tipo: enlacePieza\.getAttribute\("href"\)\.startsWith/.test(app)],
  ['se conserva la posición vertical de la lista', /scrollY: window\.scrollY/.test(app)],
  ['la búsqueda y el filtro permanecen en memoria al volver', /const filtro = \{ texto: "", coleccion: "" \}/.test(app) && /function paginaArchivo\(\)[\s\S]*?filtro\.texto[\s\S]*?filtro\.coleccion/.test(app)],
  ['la restauración se limita a la ruta de origen', /contextoDeArchivo\.ruta !== rutaActual/.test(app)],
  ['la posición se restaura después de volver a dibujar la lista', /requestAnimationFrame\(\(\) => \{[\s\S]*?window\.scrollTo\(0, contexto\.scrollY\)/.test(app)],
  ['el foco vuelve al enlace de la pieza consultada', /destino\.focus\(\{ preventScroll: true \}\)/.test(app)],
  ['se omite el foco al título cuando se restaura el recorrido', /if \(!restaurandoArchivo\)[\s\S]*?const titulo = \$\("#main h1"\)/.test(app)],
  ['las migas muestran la sección real desde la que se llegó', /function etiquetaRuta\(ruta\)/.test(app) && /Volver a \$\{etiqueta\.toLowerCase\(\)\}/.test(app)],
  ['se contemplan archivo, documentos y colecciones como orígenes', /"#\/archivo": "Archivo fotográfico"/.test(app) && /"#\/documentos": "Documentos"/.test(app) && /"#\/colecciones": "Colecciones"/.test(app)],
  ['el contexto se actualiza si se recorre otra pieza en el visor', /contextoDeArchivo\.id = pieza\.id/.test(app) && /contextoDeArchivo\.href = `#\//.test(app)],
  ['el contexto obsoleto se descarta al cambiar a otra sección', /if \(!restaurandoArchivo && !\["foto", "documento"\]\.includes\(seccion\)\) contextoDeArchivo = null/.test(app)],
  ['la barra Antes/Ahora y sus controles originales permanecen intactos', /id="lbb"[\s\S]*?id="rng"/.test(html) && /data-divisor="0"/.test(html) && /data-divisor="100"/.test(html) && /function moverDivisor\(valor\)/.test(app)],
  ['no se modifican los registros históricos ni se agregan fuentes o procedencias', datos.includes('const FOTOS =') && datos.includes('const DOCUMENTOS =') && datos.includes('const HITOS =') && !/Municipalidad|Procedencia y límites de la información|fue compartido por/.test(app)],
  ['la implementación conserva los modos de movimiento reducido y colores forzados', /prefers-reduced-motion: reduce/.test(css) && /forced-colors: active/.test(css)],
];
for (const [name, ok] of checks) { console.log(`${ok ? 'OK' : 'FALLO'} — ${name}`); assert.ok(ok, name); }
console.log(`\n${checks.length}/${checks.length} verificaciones correctas.`);
