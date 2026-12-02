# Sonidos reales de tren a vapor (opcional)

El museo suena con **sonidos sintetizados** (silbato, «chuff», campana). Si querés que suenen grabaciones reales, poné acá estos archivos MP3 con **estos nombres exactos**; el museo los usa solos y, si falta alguno, vuelve al sonido sintetizado.

| Archivo | Cuándo suena | Duración sugerida |
|---|---|---|
| `vapor-parte.mp3` | al entrar con sonido (tren que arranca: silbato + locomotora que acelera) | 5 a 6 s |
| `vapor-llega.mp3` | al llegar a la sala «Llega el tren» (frenado, vapor y campana de estación) | 6 a 7 s |

## Dónde conseguirlos (con licencia libre)
- **Freesound.org:** filtrá por licencia **Creative Commons 0** (no pide crédito).
- **Pixabay → Sound Effects:** buscá «steam train» (licencia de Pixabay, uso libre).
- **Wikimedia Commons:** revisá la licencia de cada archivo.
- Si un sonido es **CC BY**, hay que dar crédito al autor: agregalo en la ventana «Créditos».

## Cómo prepararlos
Con FFmpeg: `ffmpeg -i original.wav -ac 2 -b:a 128k vapor-parte.mp3`. Cada archivo debería pesar menos de 500 KB para que la web siga liviana.

## Importante
Lo ideal es usar grabaciones de una locomotora a vapor argentina o de época similar; si no, el sonido igual transmite la idea.
