# Guía de mantenimiento del museo inmersivo

## Cómo está armado
- Las **salas** se generan en `js/museo.js` a partir de `js/datos.js` (hitos, documentos y fotos), agrupadas por época (I 1586–1790, II 1791–1879, III 1880–1884, IV 1885–1931, V 1932–1961, VI 1962–2011).
- Las escenas especiales (tierras de Ramona, Dominguito, tren, colectividades, un pueblo con dos almas, plano simbólico, juego de orden) están en el mismo archivo.
- Los textos en inglés e italiano están en `js/traducciones.js`; se aplican recorriendo el texto de la página y buscando cada frase exacta del español.

## Cómo agregar o corregir contenido
1. **Un hito, foto o capítulo nuevo o corregido:** editá `js/datos.js`. Si cambiás un texto en español, la traducción deja de coincidir: actualizá también su frase en `js/traducciones.js` (la clave es el texto en español exacto).
2. **Un testimonio:** editá `js/testimonios.js` (ver `testimonios-LEEME.md`).
3. **Detalles señalados en una foto:** están en `js/museo.js` (constante `DT`), por identificador de foto.
4. **Textos del boleto y de las postales:** la lista `RESUMEN` está en `js/datos.js`.

## Qué verificar después de cambiar algo
- Ejecutar `python pruebas/museo_smoke.py` (necesita Python y Playwright; las instrucciones están al comienzo del archivo).
- Abrir la consola de Chrome (F12): no debe haber errores ni avisos.
- Probar en un celular o con el modo dispositivo de Chrome (F12 → ícono del celular).

## Licencias de terceros
- GSAP 3.13.0: licencia estándar de GSAP (https://gsap.com/standard-license).
- Cardo, Source Serif 4, Source Sans 3 y Atkinson Hyperlegible: SIL Open Font License (textos en `fonts/`).
