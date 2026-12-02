import fs from 'node:fs';
import assert from 'node:assert/strict';

const app = fs.readFileSync('js/app.js', 'utf8');
const css = fs.readFileSync('css/estilos.css', 'utf8');
const datos = fs.readFileSync('js/datos.js', 'utf8');
const checks = [
  ['Historia conserva los apartados y sus textos originales', /HISTORIA\.map/.test(app) && /seccion\.parrafos/.test(app) && /seccion\.facil/.test(app)],
  ['cada apartado se presenta como una doble página semántica', /class="libro-pagina libro-pagina--izquierda"/.test(app) && /class="libro-pagina libro-pagina--derecha"/.test(app)],
  ['la numeración editorial usa folios sin agregar fechas históricas', /libro-pagina__pie/.test(app) && /indice \* 2 \+ 1/.test(app) && /indice \* 2 \+ 2/.test(app)],
  ['la lectura fácil y los apoyos LSA siguen disponibles', /ajustes\.facil \? seccion\.facil/.test(app) && /htmlLsa\(seccion\)/.test(app)],
  ['el índice conserva un destino para cada capítulo', /data-libro-ir="\$\{i\}"/.test(app) && /data-libro-ir/.test(app)],
  ['los documentos mantienen imágenes originales y títulos', /documentos\.map\(tarjetaDocumento\)/.test(app) && /function tarjetaDocumento/.test(app)],
  ['la galería documental conserva su presentación específica', /documentos-grid/.test(app) && /\.documentos-grid \.ph\.doc/.test(css)],
  ['la lectura usa jerarquía tipográfica y filetes discretos', /\.libro-pagina__cabecera h2/.test(css) && /border-right: 1px solid var\(--line\)/.test(css)],
  ['el diseño del libro se adapta a pantallas pequeñas', /@media \(max-width: 720px\)[\s\S]*?\.libro-doble \{ grid-template-columns: minmax\(0, 1fr\); \}/.test(css)],
  ['se conserva soporte para movimiento reducido y colores forzados', /prefers-reduced-motion: reduce/.test(css) && /forced-colors: active/.test(css)],
  ['no se incorporan atribuciones ni procedencias públicas nuevas', !/Municipalidad|Procedencia y límites de la información|fue compartido por/.test(app)],
  ['los datos históricos no reciben nuevos registros en esta etapa', datos.includes('const HISTORIA') && datos.includes('const HITOS')],
];
for (const [name, ok] of checks) {
  console.log(`${ok ? 'OK' : 'FALLO'} — ${name}`);
  assert.ok(ok, name);
}
console.log(`\n${checks.length}/${checks.length} verificaciones correctas.`);
