#!/bin/sh
set -eu
BASE_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
if command -v xdg-open >/dev/null 2>&1; then
  xdg-open "$BASE_DIR/index.html"
elif command -v open >/dev/null 2>&1; then
  open "$BASE_DIR/index.html"
else
  printf '%s\n' "No se encontró un abridor gráfico. Abrí este archivo en el navegador: $BASE_DIR/index.html"
fi
