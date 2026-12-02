import fs from 'node:fs';
import assert from 'node:assert/strict';
const app=fs.readFileSync('js/app.js','utf8');
const css=fs.readFileSync('css/estilos.css','utf8');
const checks=[
 ['La portada ya no muestra el paisaje ornamental retirado en etapa 30',!app.includes('memoria-paisaje')&&!css.includes('.memoria-paisaje')&&!css.includes('.archivo-cuidado')&&!css.includes('.sec-cierre-cultural')],
 ['La presentación no atribuye aportes institucionales',!app.includes('Municipalidad')],
 ['La ficha fotográfica muestra título y descripción sin metadatos editoriales',app.includes('<h1 class="titulo-ficha">${titulo}</h1>')&&!app.includes('Época aproximada:')],
 ['Las tarjetas de fotografías muestran título y descripción, sin colección ni época',/function tarjeta\(foto\)[\s\S]*?foto\.titulo[\s\S]*?foto\.descripcion/.test(app)&&!app.includes('Época aproximada:')&&!app.includes('Colección:')],
 ['La página Acerca no expone procedencias ni fuentes',!app.includes('Procedencia y límites de la información')&&!app.includes('fuentes originales')],
 ['La nueva portada tiene adaptación móvil',css.includes('@media (max-width: 650px)')&&css.includes('.umbral')&&css.includes('.pared-del-tiempo')],
 ['Existe tratamiento para movimiento reducido',css.includes('@media (prefers-reduced-motion: reduce)')],
 ['Existe tratamiento para colores forzados',css.includes('@media (forced-colors: active)')],
];
for(const [name,ok] of checks){console.log(`${ok?'OK':'FALLO'} — ${name}`);assert.ok(ok,name)}
console.log(`ETAPA 30 / regresión de identidad cultural: ${checks.length} comprobaciones correctas.`);
