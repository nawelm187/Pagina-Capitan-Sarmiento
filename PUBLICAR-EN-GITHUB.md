# Cómo publicar el museo en GitHub Pages

GitHub Pages publica la web con una dirección `https://`, y eso permite que funcionen en el celular el botón **Compartir** y la apertura en iPhone (cosas que no funcionan al abrir un archivo local).

## Qué subir
- Usá la versión **LIVIANA** (≈3 MB). La COMPLETA incluye `originales/` (≈16 MB de fotos en alta resolución que la web no usa); guardala de respaldo, no hace falta publicarla.
- Subí el **contenido** de la carpeta `memoria-capitan-sarmiento`, de modo que `index.html` quede en la raíz del repositorio (no dentro de otra carpeta). Incluí el archivo oculto `.nojekyll`.
- En la versión LIVIANA, `pruebas/` ya incluye solo `museo_smoke.py`, que usa la prueba automática de GitHub.

## Pasos
1. En GitHub: **New repository** → nombre, por ejemplo `memoria-capitan-sarmiento` → público → crear.
2. Subí los archivos. Esta versión LIVIANA trae solo lo necesario (86 archivos, menos de los 100 que permite la web de GitHub por vez). Incluye la carpeta oculta `.github` (la prueba automática, ver más abajo) y `pruebas/museo_smoke.py`. Si preferís, usá **GitHub Desktop** (arrastrás la carpeta y le das *Commit* y *Push*), que no tiene ese límite.
3. En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. Esperá uno o dos minutos. La dirección será `https://TU-USUARIO.github.io/memoria-capitan-sarmiento/`.
5. Abrila en el celular y seguí la `LISTA-DE-PRUEBA-CELULAR.md`.

## Revisión que ya hice
- Revisé las 60 referencias a imágenes, tipografías, scripts y estilos: todas existen y coinciden en **mayúsculas y minúsculas** (GitHub las distingue, Windows no) y ninguna usa rutas absolutas.
- No hay recursos externos (todo sale del propio repositorio).

## Si algo no carga
- Probá recargar con **Ctrl + F5** (o abrirla en una pestaña privada): GitHub Pages guarda copias antiguas unos minutos.
- Verificá que `index.html` esté en la raíz y que el repositorio sea público.
- Contame qué ves (captura) y lo corrijo.

## Recordatorio
- El avance guardado (sellos, idioma, tesoros) se guarda en cada navegador: al cambiar de dirección web aparece como visitante nuevo.

## Prueba automática en cada cambio (opcional)
El archivo `.github/workflows/prueba-museo.yml` hace que GitHub ejecute solo la prueba del museo (`pruebas/museo_smoke.py`, 21 verificaciones) cada vez que subas un cambio. Los resultados aparecen en la pestaña **Actions** del repositorio: una tilde verde significa que todo pasó; una cruz roja, que algo falló. Es gratis en repositorios públicos. **No pude probar este archivo desde mi entorno** (sin internet): si Actions muestra un error, mandame una captura.
