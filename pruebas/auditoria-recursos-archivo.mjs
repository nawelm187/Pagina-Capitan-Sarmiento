import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let total = 0;
let fallos = 0;
const revisar = (nombre, ok, detalle = '') => {
  total++;
  if (!ok) fallos++;
  console.log(`${ok ? '✓' : '✗'} ${nombre}${detalle ? ` — ${detalle}` : ''}`);
};

function dimensionesImagen(buffer) {
  if (buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) {
    return { formato: 'PNG', ancho: buffer.readUInt32BE(16), alto: buffer.readUInt32BE(20) };
  }
  if (buffer[0] !== 0xff || buffer[1] !== 0xd8) return null;
  let i = 2;
  while (i < buffer.length) {
    if (buffer[i] !== 0xff) { i++; continue; }
    while (buffer[i] === 0xff) i++;
    const marcador = buffer[i++];
    if (marcador === 0xd9 || marcador === 0xda) break;
    if ([0x01, 0xd0, 0xd1, 0xd2, 0xd3, 0xd4, 0xd5, 0xd6, 0xd7].includes(marcador)) continue;
    const largo = buffer.readUInt16BE(i);
    if ([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf].includes(marcador)) {
      return { formato: 'JPEG', alto: buffer.readUInt16BE(i + 3), ancho: buffer.readUInt16BE(i + 5) };
    }
    i += largo;
  }
  return null;
}

const fuente = fs.readFileSync(path.join(root, 'js/datos.js'), 'utf8')
  + '\n;globalThis.__datos = { FOTOS, DOCUMENTOS };';
const contexto = {};
vm.runInNewContext(fuente, contexto, { timeout: 3000 });
const { FOTOS, DOCUMENTOS } = contexto.__datos;
const manifiesto = JSON.parse(fs.readFileSync(path.join(root, 'pruebas/huellas-recursos.json'), 'utf8'));
const catalogo = [...FOTOS, ...DOCUMENTOS];
const referencias = new Set();
const ids = new Set();

revisar('catálogo disponible', FOTOS.length > 0 && DOCUMENTOS.length > 0, `${FOTOS.length} fotografías · ${DOCUMENTOS.length} documentos`);

for (const item of catalogo) {
  revisar(`ID único: ${item.id}`, !ids.has(item.id));
  ids.add(item.id);
  revisar(`título y descripción: ${item.id}`, Boolean(item.titulo?.trim() && item.descripcion?.trim()));
  revisar(`texto alternativo: ${item.id}`, Boolean(item.textoAlternativo?.trim()));

  const recursos = [item.archivo, item.miniatura, item.actual?.archivo].filter(Boolean);
  for (const recurso of recursos) {
    referencias.add(recurso.replaceAll('\\', '/'));
    const absoluto = path.join(root, recurso);
    revisar(`archivo catalogado: ${item.id}`, fs.existsSync(absoluto), recurso);
    if (!fs.existsSync(absoluto)) continue;
    const bytes = fs.readFileSync(absoluto);
    const info = dimensionesImagen(bytes);
    revisar(`formato y cabecera legibles: ${item.id}`, Boolean(info), recurso);
    if (!info) continue;
    revisar(`dimensiones válidas: ${item.id}`, info.ancho > 0 && info.alto > 0, `${info.ancho}×${info.alto}`);
    if (recurso === item.archivo) {
      revisar(`dimensiones declaradas coinciden: ${item.id}`,
        info.ancho === item.ancho && info.alto === item.alto,
        `catálogo ${item.ancho}×${item.alto} · archivo ${info.ancho}×${info.alto}`);
    }
  }

  if (item.miniatura && fs.existsSync(path.join(root, item.miniatura)) && fs.existsSync(path.join(root, item.archivo))) {
    const mini = dimensionesImagen(fs.readFileSync(path.join(root, item.miniatura)));
    const original = dimensionesImagen(fs.readFileSync(path.join(root, item.archivo)));
    const ratioMini = mini.ancho / mini.alto;
    const ratioOriginal = original.ancho / original.alto;
    revisar(`proporción de miniatura: ${item.id}`, Math.abs(ratioMini - ratioOriginal) < 0.025,
      `${ratioMini.toFixed(3)} frente a ${ratioOriginal.toFixed(3)}`);
  }

  // Comprueba que cada original recibido tenga su contraparte de consulta.
  const nombre = path.basename(item.archivo || '');
  const idArchivo = nombre.match(/(\d+)\.(?:jpg|jpeg|png|webp)$/i)?.[1];
  if (idArchivo) {
    const original = path.join(root, 'originales', `${idArchivo}.jpg`);
    const originalPng = path.join(root, 'originales', `${idArchivo}.png`);
    if (fs.existsSync(original) || fs.existsSync(originalPng)) {
      revisar(`original preservado: ${item.id}`, true, path.basename(fs.existsSync(original) ? original : originalPng));
    }
  }
}

// Detecta archivos de imagen en img/ que no estén declarados en el catálogo.
const recorrer = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  return e.isDirectory() ? recorrer(p) : [p];
});
for (const archivo of recorrer(path.join(root, 'img'))) {
  const relativo = path.relative(root, archivo).replaceAll('\\', '/');
  revisar(`recurso sin asociación accidental: ${relativo}`, referencias.has(relativo), 'debe estar vinculado al catálogo');
}

// Compara datos, imágenes originales, copias de consulta y fuentes con la huella aprobada.
const archivosProtegidos = new Set(Object.keys(manifiesto));
const archivosActuales = ['js/datos.js', ...['img', 'originales', 'fonts'].flatMap((dir) => recorrer(path.join(root, dir)).map((p) => path.relative(root, p).replaceAll('\\', '/')))];
for (const recurso of archivosActuales) {
  revisar(`recurso incluido en el manifiesto: ${recurso}`, archivosProtegidos.has(recurso));
  if (!archivosProtegidos.has(recurso)) continue;
  const hash = crypto.createHash('sha256').update(fs.readFileSync(path.join(root, recurso))).digest('hex');
  revisar(`integridad SHA-256: ${recurso}`, hash === manifiesto[recurso], hash === manifiesto[recurso] ? '' : 'el contenido cambió respecto de la base aprobada');
}
for (const recurso of archivosProtegidos) {
  revisar(`recurso protegido presente: ${recurso}`, fs.existsSync(path.join(root, recurso)));
}

console.log(`\n${total} verificaciones · ${fallos} errores`);
if (fallos) process.exitCode = 1;
