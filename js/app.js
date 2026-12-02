/* Memoria de Capitán Sarmiento — lógica del sitio.
   Los textos de fotos, documentos y hitos están en js/datos.js. */
"use strict";

const NOMBRE_SITIO = "Memoria de Capitán Sarmiento";
const TODOS = [...FOTOS, ...DOCUMENTOS];
const COLECCIONES = [...new Set(FOTOS.map((foto) => foto.coleccion))];

/* ---------- Utilidades ---------- */

const $ = (selector, raiz = document) => raiz.querySelector(selector);

const ENTIDADES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escapar = (texto) => String(texto).replace(/[&<>"']/g, (c) => ENTIDADES[c]);

const contenedor = (html) => `<div class="wrap">${html}</div>`;

/* ---------- Piezas reutilizables ---------- */

// En las listas se usa la miniatura (si existe) para no gastar datos; la ficha y el visor usan la imagen completa
function imagen(item, { alt = item.textoAlternativo, prioritaria = false, lista = false, adaptable = false } = {}) {
  const carga = prioritaria ? 'fetchpriority="high"' : 'loading="lazy"';
  const archivo = lista && item.miniatura ? item.miniatura : item.archivo;
  const conjunto = adaptable && item.miniatura
    ? ` srcset="${item.miniatura} 640w, ${item.archivo} ${item.ancho}w" sizes="(min-width: 900px) 45vw, 100vw"`
    : "";
  // «encuadre» (opcional) elige qué parte de la foto queda a la vista cuando la miniatura se recorta
  const encuadre = lista && item.encuadre ? ` style="object-position:${escapar(item.encuadre)}"` : "";
  return `<img src="${archivo}"${conjunto}${encuadre} width="${item.ancho}" height="${item.alto}" alt="${escapar(alt)}" ${carga} decoding="async">`;
}

function tarjeta(foto) {
  return `<a class="ph" href="#/foto/${foto.id}">${imagen(foto, { alt: "", lista: true })}
    <span class="cap"><b>${escapar(foto.titulo)}</b><span class="cap__desc">${escapar(foto.descripcion)}</span></span></a>`;
}

function tarjetaDocumento(doc) {
  return `<a class="ph doc" href="#/documento/${doc.id}">${imagen(doc, { alt: "", lista: true })}
    <span class="cap"><b>${escapar(doc.titulo)}</b><span class="cap__desc">${escapar(doc.descripcion)}</span></span></a>`;
}

/* Video en lengua de señas argentina (LSA). Se muestra solo si el contenido tiene un campo «lsa» en datos.js. */
function htmlLsa(item) {
  const lsa = item.lsa;
  if (!lsa || !lsa.video) return "";
  // Los subtítulos se piden recién cuando la persona abre el video (ver el evento «toggle» más abajo)
  const subtitulos = lsa.subtitulos ? ` data-subtitulos="${lsa.subtitulos}"` : "";
  const poster = lsa.poster ? ` poster="${lsa.poster}"` : "";
  return `<details class="lsa">
    <summary>Ver en lengua de señas argentina (LSA)</summary>
    <video controls preload="none" playsinline${poster}${subtitulos} aria-label="${escapar(item.titulo)}, en lengua de señas argentina">
      <source src="${lsa.video}">
      Tu navegador no puede reproducir este video.
    </video>
  </details>`;
}

// Conserva el punto exacto desde el que se abrió una pieza para que la vuelta
// recupere búsqueda, colección, posición y foco sin alterar la URL pública.
let contextoDeArchivo = null;

function etiquetaRuta(ruta) {
  const etiquetas = {
    "#/archivo": "Archivo fotográfico",
    "#/documentos": "Documentos",
    "#/colecciones": "Colecciones",
  };
  return etiquetas[ruta] || null;
}

function migas(seccion, enlace, titulo, id, esDocumento) {
  const tipo = esDocumento ? "documento" : "foto";
  const contextoValido = contextoDeArchivo && contextoDeArchivo.id === id && contextoDeArchivo.tipo === tipo;
  const ruta = contextoValido ? contextoDeArchivo.ruta : enlace;
  const etiqueta = contextoValido ? etiquetaRuta(ruta) : seccion;
  const textoEnlace = contextoValido && etiqueta ? `Volver a ${etiqueta.toLowerCase()}` : seccion;
  return `<nav class="crumb wrap" aria-label="Ruta"><a href="#/">Inicio</a> / <a href="${ruta}">${escapar(textoEnlace)}</a> / <span>${escapar(titulo)}</span></nav>`;
}

/* ---------- Páginas ----------
   Cada página devuelve { titulo, html }, o null si no existe. */

function paginaInicio() {
  const destacadas = FOTOS.filter((foto) => foto.destacada);
  const principal = destacadas[0];
  const comparables = FOTOS.filter((foto) => foto.actual);
  const salas = [
    {
      numero: "01",
      titulo: "Archivo fotográfico",
      descripcion: "Fotografías de Capitán Sarmiento. Buscá por título o descripción, o elegí una colección.",
      enlace: "#/archivo",
    },
    {
      numero: "02",
      titulo: "Documentos históricos",
      descripcion: "Se muestran las imágenes completas de los originales.",
      enlace: "#/documentos",
    },
    {
      numero: "03",
      titulo: "Historia de Capitán Sarmiento",
      descripcion: "De las estancias del siglo XVIII a la Bandera Bonaerense, con los hechos que se pueden fechar.",
      enlace: "#/historia",
    },
    {
      numero: "04",
      titulo: "Línea de tiempo",
      descripcion: "Acontecimientos y documentos reunidos en orden cronológico.",
      enlace: "#/linea-de-tiempo",
    },
    {
      numero: "05",
      titulo: "Colecciones",
      descripcion: "Las fotografías agrupadas por lo que muestran.",
      enlace: "#/colecciones",
    },
  ];

  const htmlComparables = comparables.map((foto) => `
    <button type="button" class="par-tiempo revelar" data-abrir="${foto.id}"
      aria-label="Comparar la fotografía ${escapar(foto.titulo)} con la fotografía actual">
      <span class="par-tiempo__imagenes">
        <span class="par-tiempo__cara">
          ${imagen(foto, { alt: "", lista: true })}
          <span>Antes</span>
        </span>
        <span class="par-tiempo__cara">
          <img src="${escapar(foto.actual.archivo)}" alt="" loading="lazy" decoding="async">
          <span>Ahora</span>
        </span>
      </span>
      <span class="par-tiempo__pie">
        <strong>${escapar(foto.titulo)}</strong>
        <span>Ver la comparación completa <span aria-hidden="true">↗</span></span>
      </span>
    </button>`).join("");

  const htmlSalas = salas.map((sala) => `
    <a class="entrada-sala revelar" href="${sala.enlace}">
      <span class="entrada-sala__numero" aria-hidden="true">${sala.numero}</span>
      <span class="entrada-sala__texto">
        <strong>${escapar(sala.titulo)}</strong>
        <span>${escapar(sala.descripcion)}</span>
      </span>
      <span class="entrada-sala__flecha" aria-hidden="true">↗</span>
    </a>`).join("");

  return {
    titulo: "Inicio",
    html: contenedor(`
      <div class="inicio-museo">
        <section class="umbral" aria-labelledby="umbral-titulo">
          <div class="umbral__texto">
            <p class="kick">Archivo fotográfico y documental</p>
            <h1 id="umbral-titulo">Memoria de Capitán Sarmiento</h1>
            <p class="lead">Fotografías y documentos para consultar, comparar y conservar la historia de Capitán Sarmiento, en la provincia de Buenos Aires.</p>
            <div class="umbral__acciones">
              <a class="btn" href="#/archivo">Entrar al archivo</a>
              <a class="umbral__enlace" href="#/linea-de-tiempo">Recorrer el tiempo <span aria-hidden="true">→</span></a>
            </div>
            <p class="umbral__procedencia">Capitán Sarmiento · Provincia de Buenos Aires</p>
          </div>
          <figure class="umbral__pieza">
            <a href="#/foto/${principal.id}" aria-label="Abrir fotografía: ${escapar(principal.titulo)}">
              ${imagen(principal, { prioritaria: true, adaptable: true })}
            </a>
            <figcaption>
              <span>Una imagen del archivo</span>
              <strong>${escapar(principal.titulo)}</strong>
              <span>${escapar(principal.descripcion)}</span>
            </figcaption>
          </figure>
          <a class="umbral__continuar" href="#salas-de-memoria">
            <span>Continuar el recorrido</span>
            <span aria-hidden="true">↓</span>
          </a>
        </section>

        <section class="salas-memoria" id="salas-de-memoria" aria-labelledby="salas-titulo">
          <header class="cabecera-sala">
            <p class="kick">El archivo</p>
            <h2 id="salas-titulo">Elegí por dónde querés entrar.</h2>
            <p>Cada sección abre una forma distinta de acercarse a la memoria del pueblo.</p>
          </header>
          <nav class="entradas-salas" aria-label="Salas del archivo">
            ${htmlSalas}
          </nav>
        </section>

        ${comparables.length ? `
          <section class="sala-del-tiempo" aria-labelledby="tiempo-titulo">
            <header class="cabecera-sala cabecera-sala--ancha">
              <p class="kick">El paso del tiempo</p>
              <h2 id="tiempo-titulo">Un mismo lugar. Otra época.</h2>
              <p>Algunas fotografías del archivo tienen también una imagen actual. Abrí cada pareja y mové el comparador para recorrer el cambio entre las dos.</p>
            </header>
            <div class="pared-del-tiempo">${htmlComparables}</div>
          </section>` : ""}

        <section class="sala-documental" aria-labelledby="documentos-titulo">
          <header class="cabecera-sala cabecera-sala--linea">
            <div>
              <p class="kick">Archivo documental</p>
              <h2 id="documentos-titulo">La memoria también queda escrita.</h2>
              <p>Imágenes de los documentos originales reunidos en el archivo.</p>
            </div>
            <a href="#/documentos">Ver todos los documentos <span aria-hidden="true">→</span></a>
          </header>
          <div class="grid documentos-grid">${DOCUMENTOS.map(tarjetaDocumento).join("")}</div>
        </section>

        <section class="visita-cierre" aria-labelledby="visita-cierre-titulo">
          <p class="kick">Seguir explorando</p>
          <h2 id="visita-cierre-titulo">La historia no termina en una sola imagen.</h2>
          <p>Volvé a las fotografías, consultá los documentos o seguí los acontecimientos en la línea de tiempo.</p>
          <div class="visita-cierre__enlaces">
            <a href="#/linea-de-tiempo">Entrar en la línea de tiempo <span aria-hidden="true">→</span></a>
            <a href="#/historia">Leer la historia del pueblo <span aria-hidden="true">→</span></a>
          </div>
        </section>

        <section class="accesibilidad-inicio" aria-labelledby="accesibilidad-inicio-titulo">
          <div>
            <p class="kick">Una visita para todos</p>
            <h2 id="accesibilidad-inicio-titulo">Leé y recorré a tu manera.</h2>
            <p>Podés escuchar la página, agrandar las letras y ajustar la lectura desde las opciones de accesibilidad.</p>
          </div>
          <div class="accesibilidad-inicio__acciones">
            <button type="button" class="btn sm ghost" id="abrir-acc-inicio">Opciones de accesibilidad</button>
            <a href="#/ayuda">Cómo usar el sitio</a>
          </div>
        </section>
      </div>`),
  };
}

function paginaFicha(lista, id, esDocumento) {
  const item = lista.find((x) => x.id === id);
  if (!item) return null;

  const titulo = escapar(item.titulo);
  const seccion = esDocumento ? ["Documentos", "#/documentos"] : ["Archivo", "#/archivo"];
  const textoBoton = item.actual ? "Ampliar y comparar con hoy" : "Ver en tamaño grande";
  const aviso = item.actual
    ? "En el visor podés deslizar para comparar la imagen antigua con la actual."
    : esDocumento ? "La imagen se presenta completa, sin recortes." : "";
  const tipo = esDocumento ? "Documento" : "Fotografía";

  return {
    titulo: item.titulo,
    html: migas(seccion[0], seccion[1], item.titulo, item.id, esDocumento) + contenedor(`
      <article class="ficha ficha-archivo">
        <figure class="ficha__lamina">
          <div class="ficha__marco">
            <button type="button" class="zoomable" data-abrir="${item.id}" aria-label="Ampliar imagen: ${titulo}">${imagen(item)}</button>
          </div>
          <figcaption class="ficha__pie">
            <span>${tipo}</span>
            <button type="button" class="btn sm ghost" data-abrir="${item.id}">${textoBoton}</button>
          </figcaption>
        </figure>
        <div class="ficha__lectura">
          <p class="ficha__rotulo">${tipo}</p>
          <h1 class="titulo-ficha">${titulo}</h1>
          <div class="ficha__filete" aria-hidden="true"><span></span></div>
          <p class="descripcion">${escapar(item.descripcion)}</p>
          ${aviso ? `<p class="nota ficha__aviso">${aviso}</p>` : ""}
          ${htmlLsa(item)}
        </div>
      </article>`),
  };
}

/* Archivo: búsqueda y filtro por colección */
const filtro = { texto: "", coleccion: "" };

function paginaArchivo() {
  const opciones = COLECCIONES
    .map((nombre) => `<option ${nombre === filtro.coleccion ? "selected" : ""}>${escapar(nombre)}</option>`)
    .join("");
  return {
    titulo: "Archivo fotográfico",
    html: contenedor(`
      <h1 class="titulo-pagina">Archivo fotográfico</h1>
      <p class="lead intro">Fotografías de Capitán Sarmiento. Buscá por título o descripción, o elegí una colección.</p>
      <form class="tools" role="search" id="buscador">
        <label>Buscar<input type="search" id="q" value="${escapar(filtro.texto)}" placeholder="Título o descripción" autocomplete="off" enterkeyhint="search"></label>
        <label>Colección<select id="col"><option value="">Todas</option>${opciones}</select></label>
        <button type="button" class="btn sm ghost" id="rst">Restablecer</button>
      </form>
      <p class="nota">La búsqueda se realiza directamente en el archivo de este dispositivo. No usa el micrófono ni necesita conexión.</p>
      <div id="res" class="archivo-resultados"></div>`),
  };
}

// Con avisar = false (al abrir la página) no se anuncia el conteo: el foco en el título ya informa dónde estás
function actualizarResultados(avisar = true) {
  const texto = filtro.texto.trim().toLowerCase();
  const coincide = (foto) =>
    (!filtro.coleccion || foto.coleccion === filtro.coleccion) &&
    (!texto || [foto.titulo, foto.descripcion, foto.coleccion, foto.epoca].join(" ").toLowerCase().includes(texto));
  const resultado = FOTOS.filter(coincide);

  $("#res").innerHTML = resultado.length
    ? `<div class="grid grid-album">${resultado.map(tarjeta).join("")}</div>`
    : `<div class="empty"><h2>Sin resultados</h2><p>Ninguna fotografía coincide con la búsqueda. Probá con otra palabra o restablecé los filtros.</p></div>`;
  if (avisar) anunciar(`${resultado.length} ${resultado.length === 1 ? "fotografía" : "fotografías"}`);
}

function reiniciarFiltros() {
  filtro.texto = "";
  filtro.coleccion = "";
  $("#q").value = "";
  $("#col").value = "";
  actualizarResultados();
}

function paginaDocumentos() {
  return {
    titulo: "Documentos históricos",
    html: contenedor(`
      <h1 class="titulo-pagina">Documentos históricos</h1>
      <p class="lead intro">Se muestran las imágenes completas de los originales.</p>
      <div class="documentos-intro" aria-hidden="true"><span></span><span></span><span></span></div>
      <div class="grid documentos-grid">${DOCUMENTOS.map(tarjetaDocumento).join("")}</div>`),
  };
}

/* La historia se conecta con piezas existentes solo cuando el propio catálogo
   o la cronología ya establecen esa relación. No se generan imágenes ni hechos. */
const MEDIOS_POR_CAPITULO = {
  "La estación": {
    hito: "Se habilita la estación Capitán Sarmiento",
    nota: "La fotografía está fechada entre 1910 y 1940. Es un registro posterior a la habilitación de la estación en 1882; no muestra el día de su inauguración.",
  },
  "La fundación del pueblo": {
    fotos: ["rancho-con-caballos-y-aves"],
    nota: "El catálogo atribuye esta imagen de manera presunta a una primera casa o rancho y la fecha entre 1890 y 1930. No es una fotografía del acto de fundación de 1884.",
  },
  "La iglesia de San Carlos Borromeo": {
    hito: "Se inaugura el templo parroquial",
    nota: "El archivo conserva estas dos vistas de 1930 y 1998. Son registros posteriores a la inauguración del templo en 1891.",
  },
  "La autonomía": {
    fotos: ["sala-de-lectura"],
    nota: "El catálogo identifica esta imagen como la primera junta en Capitán Sarmiento para separarse de Arrecifes y constituirse como partido independiente. Su fecha no está confirmada.",
  },
  "La economía del partido": {
    fotos: ["banco-de-la-nacion-argentina", "calle-arbolada-con-comercios"],
    nota: "Estas vistas muestran un edificio bancario y una calle con comercios en las primeras décadas del siglo XX. Son fragmentos del paisaje económico y urbano, no un registro completo de la actividad del partido.",
  },
  "Fiestas e identidad": {
    fotos: ["acto-publico-en-esquina"],
    nota: "La fotografía registra un acto público de la década de 1960. La descripción del archivo no permite identificar qué acto fue, por eso no se presenta como una fiesta patronal concreta.",
  },
};

const HITOS_POR_CAPITULO = {
  "El Pago de los Arrecifes": [
    "Ortiz de Zárate cruza el río de los Arrecifes",
    "Se erige el curato de Arrecifes",
    "Primer fortín de Arrecifes",
    "La campaña de Buenos Aires se divide en cinco partidos",
    "La capilla de Arrecifes pasa a ser parroquia",
    "Se crea el Partido de Arrecifes",
    "La zona, dentro del corredor seguro de la Primera Junta",
  ],
  "Antes de que existiera el pueblo": [
    "Dos grandes estancias en la zona",
    "Se suprime la orden betlemita",
    "Cesión de derechos sobre las tierras",
    "Compra de las tierras al gobierno",
  ],
  "Los campos de Ramona Molina de Urioste": ["Ramona Molina de Urioste dona sus campos"],
  "La estación": [
    "Muere Dominguito Sarmiento",
    "Primeros rieles",
    "Se habilita la estación Capitán Sarmiento",
    "Se termina el ramal Victoria–Pergamino",
  ],
  "La fundación del pueblo": [
    "Se funda el pueblo",
    "Plano del pueblo",
    "Primer loteo de terrenos",
    "Mensura del pueblo",
  ],
  "La iglesia de San Carlos Borromeo": [
    "Se inaugura el templo parroquial",
    "Se inicia el Libro de Bautismos de la iglesia",
  ],
  "Gerardo Gómez": ["Muere Gerardo Gómez"],
  "El Monasterio de San Pablo": [
    "Se coloca la piedra fundamental del Monasterio de San Pablo",
    "Empieza a funcionar el colegio del Retiro San Pablo",
    "Se construye el cementerio del Monasterio",
  ],
  "Un pueblo dividido por las vías": [
    "Nota de «Caras y Caretas» sobre el pueblo",
    "Se aclara que el pueblo se sigue llamando Arrecifes",
  ],
  "La Luisa": ["La estación Saavedra pasa a llamarse La Luisa"],
  "La autonomía": [
    "Proyecto de autonomía del diputado Antonio Montes",
    "Se crea el Partido de Capitán Sarmiento",
  ],
  "El ferrocarril después": ["Dejan de circular los trenes de pasajeros"],
  "La Bandera Bonaerense": [
    "Nace la Bandera Bonaerense",
    "Cuna de la Bandera Bonaerense",
    "Monumento a la Bandera Bonaerense",
  ],
};

const INDICE_CAPITULO_POR_HITO = new Map();
HISTORIA.forEach((seccion, indice) => {
  for (const titulo of HITOS_POR_CAPITULO[seccion.titulo] || []) {
    if (!INDICE_CAPITULO_POR_HITO.has(titulo)) INDICE_CAPITULO_POR_HITO.set(titulo, indice);
  }
});

function htmlPiezasDelCapitulo(seccion) {
  const relacion = MEDIOS_POR_CAPITULO[seccion.titulo];
  if (!relacion) return "";
  const hitoRelacionado = relacion.hito ? HITOS.find((hito) => hito.titulo === relacion.hito) : null;
  const ids = relacion.fotos || hitoRelacionado?.relacionadas || [];
  const fotos = ids.map((id) => FOTOS.find((foto) => foto.id === id)).filter(Boolean);
  if (!fotos.length) return "";
  const piezas = fotos.map((foto) => `
    <figure class="historia-pieza">
      <button type="button" data-abrir="${escapar(foto.id)}" aria-label="Ampliar fotografía: ${escapar(foto.titulo)}">
        ${imagen(foto, { alt: foto.textoAlternativo, lista: true })}
        <span class="historia-pieza__abrir">Ampliar la fotografía <span aria-hidden="true">↗</span></span>
      </button>
      <figcaption>
        <span class="historia-pieza__fecha">${escapar(foto.epoca || "Fecha no confirmada")}</span>
        <strong>${escapar(foto.titulo)}</strong>
        <span>${escapar(foto.descripcion)}</span>
      </figcaption>
    </figure>`).join("");
  return `<aside class="capitulo-historia__medios${fotos.length > 1 ? " capitulo-historia__medios--doble" : ""}" aria-label="Fotografías relacionadas con este capítulo">
    <p class="historia-piezas__rotulo">En el archivo fotográfico</p>
    <div class="historia-piezas">${piezas}</div>
    <p class="historia-piezas__nota">${escapar(relacion.nota)}</p>
  </aside>`;
}


/* ---------- Libro histórico: doble página, navegación por capítulos ----------
   Cada doble página usa texto y piezas ya presentes en HISTORIA, HITOS, FOTOS y DOCUMENTOS.
   La transición de hoja es puramente visual: el contenido se sustituye al terminar el giro. */
const estadoLibro = { indice: 0, abierto: false, girando: false, temporizador: null };

function htmlAcontecimientosDelCapitulo(seccion) {
  const titulos = HITOS_POR_CAPITULO[seccion.titulo] || [];
  const acontecimientos = titulos
    .map((titulo) => HITOS.find((hito) => hito.titulo === titulo))
    .filter(Boolean);
  if (!acontecimientos.length) return "";
  return `<aside class="libro-acontecimientos" aria-label="Acontecimientos de este capítulo">
    <p class="libro-acontecimientos__rotulo">En la línea del tiempo</p>
    <ol>${acontecimientos.map((hito) => `<li>
      <a href="#/linea-de-tiempo/${hito.anio}">
        <time>${escapar(hito.fecha)}</time><span>${escapar(hito.titulo)}</span><span aria-hidden="true">↗</span>
      </a>
    </li>`).join("")}</ol>
  </aside>`;
}

function htmlParrafosLibro(parrafos, clase) {
  if (!parrafos.length) return "";
  return `<div class="libro-texto ${clase}">${parrafos.map((texto) => `<p>${escapar(texto)}</p>`).join("")}</div>`;
}

function htmlIndiceLibro(indice) {
  return `<details class="libro-indice">
    <summary>Índice del libro <span>${HISTORIA.length} capítulos</span></summary>
    <nav aria-label="Índice de capítulos"><ol>${HISTORIA.map((seccion, i) => `<li>
      <button type="button" data-libro-ir="${i}"${i === indice ? ' aria-current="step"' : ""}>
        <span>${String(i + 1).padStart(2, "0")}</span><span>${escapar(seccion.titulo)}</span>
      </button>
    </li>`).join("")}</ol></nav>
  </details>`;
}

function htmlLibroPortada() {
  const portada = FOTOS.find((foto) => foto.id === "calle-arbolada-con-comercios") || FOTOS.find((foto) => foto.destacada);
  return `<section class="libro-portada" aria-labelledby="libro-portada-titulo">
    <figure class="libro-portada__imagen">
      ${imagen(portada, { alt: portada.textoAlternativo, prioritaria: true, adaptable: true })}
      <figcaption><span>Del archivo fotográfico</span><strong>${escapar(portada.titulo)}</strong></figcaption>
    </figure>
    <div class="libro-portada__cubierta">
      <p class="libro-portada__sello">Archivo de memoria local</p>
      <p class="libro-portada__sobrelinea">Un recorrido por nuestra memoria</p>
      <h2 id="libro-portada-titulo">Memoria de<br>Capitán Sarmiento</h2>
      <span class="libro-portada__filete" aria-hidden="true"></span>
      <p class="libro-portada__descripcion">Una historia contada a través de sus tierras, sus caminos, sus instituciones y las personas que formaron el pueblo.</p>
      <p class="libro-portada__datos"><span>${HISTORIA.length} capítulos</span><span>${HITOS.length} acontecimientos fechados</span></p>
      <button type="button" class="libro-abrir" data-libro-abrir>
        <span>Abrir el libro</span><span aria-hidden="true">→</span>
      </button>
      <a class="libro-portada__archivo" href="#/documentos">O entrar directamente a los documentos</a>
    </div>
  </section>`;
}

function htmlLibroCapitulo(indice) {
  const seccion = HISTORIA[indice];
  const parrafos = ajustes.facil ? seccion.facil : seccion.parrafos;
  const corte = Math.ceil(parrafos.length / 2);
  const primeraParte = parrafos.slice(0, corte);
  const segundaParte = parrafos.slice(corte);
  const piezas = htmlPiezasDelCapitulo(seccion);
  const piezasIzquierda = Boolean(piezas && segundaParte.length > 0);
  const piezasDerecha = Boolean(piezas && !piezasIzquierda);
  const acontecimientos = htmlAcontecimientosDelCapitulo(seccion);
  const numeroIzq = String(indice * 2 + 1).padStart(2, "0");
  const numeroDer = String(indice * 2 + 2).padStart(2, "0");
  const siguiente = HISTORIA[indice + 1];

  return `<div class="libro-vista" data-libro-vista>
    <div class="libro-barra">
      <div class="libro-barra__progreso">
        <span>Capítulo ${String(indice + 1).padStart(2, "0")} de ${HISTORIA.length}</span>
        <progress value="${indice + 1}" max="${HISTORIA.length}" aria-label="Progreso de lectura"></progress>
      </div>
      ${htmlIndiceLibro(indice)}
      <button type="button" class="btn sm ghost libro-volver-portada" data-libro-portada>Volver a la portada</button>
    </div>
    <div class="libro-doble" data-libro-indice="${indice}" aria-label="Doble página ${numeroIzq} y ${numeroDer}">
      <article class="libro-pagina libro-pagina--izquierda" aria-labelledby="libro-capitulo-titulo">
        <header class="libro-pagina__cabecera">
          <p class="libro-pagina__marca">Memoria de Capitán Sarmiento</p>
          <p class="libro-pagina__capitulo">Capítulo ${String(indice + 1).padStart(2, "0")}</p>
          <h2 id="libro-capitulo-titulo" tabindex="-1">${escapar(seccion.titulo)}</h2>
        </header>
        ${htmlParrafosLibro(primeraParte, "libro-texto--primera")}
        ${piezasIzquierda ? piezas : ""}
        <footer class="libro-pagina__pie"><span>Archivo de memoria local</span><span>${numeroIzq}</span></footer>
      </article>
      <article class="libro-pagina libro-pagina--derecha" aria-label="Continuación del capítulo ${String(indice + 1).padStart(2, "0")}">
        <p class="libro-pagina__marca libro-pagina__marca--derecha">${escapar(seccion.titulo)}</p>
        ${htmlLsa(seccion)}
        ${htmlParrafosLibro(segundaParte, "libro-texto--continuacion")}
        ${piezasDerecha ? piezas : ""}
        ${acontecimientos}
        <footer class="libro-pagina__pie"><span>Historia de Capitán Sarmiento</span><span>${numeroDer}</span></footer>
      </article>
    </div>
    <nav class="libro-controles" aria-label="Pasar las páginas del libro">
      <button type="button" class="libro-control libro-control--anterior" data-libro-anterior>
        <span aria-hidden="true">←</span><span><small>${indice === 0 ? "Regresar" : "Capítulo anterior"}</small><strong>${indice === 0 ? "Portada del libro" : escapar(HISTORIA[indice - 1].titulo)}</strong></span>
      </button>
      <p class="libro-folios">Páginas ${numeroIzq}–${numeroDer} <span>de ${String(HISTORIA.length * 2).padStart(2, "0")}</span></p>
      <button type="button" class="libro-control libro-control--siguiente" data-libro-siguiente>
        <span><small>${siguiente ? "Pasar la página" : "Fin del relato"}</small><strong>${siguiente ? escapar(siguiente.titulo) : "Ver los documentos"}</strong></span><span aria-hidden="true">${siguiente ? "→" : "↘"}</span>
      </button>
    </nav>
    <p class="libro-ayuda-teclado">También podés avanzar con las teclas ← y → o deslizando sobre el libro.</p>
    <div class="sr" id="libro-anuncio" role="status" aria-live="polite"></div>
  </div>`;
}

function actualizarHistoria() {
  const escenario = $("#libro-escenario");
  if (!escenario || !estadoLibro.abierto) return;
  escenario.innerHTML = htmlLibroCapitulo(estadoLibro.indice);
  const documentos = $("#historia-documentos");
  if (documentos) documentos.hidden = false;
  const titulo = $("#libro-capitulo-titulo");
  if (titulo) titulo.focus({ preventScroll: true });
}

function abrirLibro(indice = 0) {
  estadoLibro.indice = Math.max(0, Math.min(HISTORIA.length - 1, indice));
  estadoLibro.abierto = true;
  estadoLibro.girando = false;
  if (estadoLibro.temporizador) clearTimeout(estadoLibro.temporizador);
  const escenario = $("#libro-escenario");
  if (!escenario) return;
  escenario.innerHTML = htmlLibroCapitulo(estadoLibro.indice);
  escenario.classList.remove("libro-escenario--abriendo");
  void escenario.offsetWidth;
  escenario.classList.add("libro-escenario--abriendo");
  const documentos = $("#historia-documentos");
  if (documentos) documentos.hidden = false;
  actualizarRutaLibro(estadoLibro.indice);
  const titulo = $("#libro-capitulo-titulo");
  if (titulo) titulo.focus({ preventScroll: true });
}

function cerrarLibro() {
  estadoLibro.abierto = false;
  estadoLibro.girando = false;
  if (estadoLibro.temporizador) clearTimeout(estadoLibro.temporizador);
  const escenario = $("#libro-escenario");
  if (escenario) escenario.innerHTML = htmlLibroPortada();
  const documentos = $("#historia-documentos");
  if (documentos) documentos.hidden = true;
  if (location.hash !== "#/historia") history.replaceState(null, "", "#/historia");
  const titulo = $("#libro-portada-titulo");
  if (titulo) titulo.focus({ preventScroll: true });
}

function actualizarRutaLibro(indice) {
  const ruta = `#/historia/${indice}`;
  if (location.hash !== ruta) history.replaceState(null, "", ruta);
}

function pasarPaginaLibro(destino, direccion = 1, animar = true) {
  if (!estadoLibro.abierto || estadoLibro.girando) return;
  if (destino < 0) return cerrarLibro();
  if (destino >= HISTORIA.length) {
    const documentos = $("#historia-documentos");
    if (documentos) documentos.scrollIntoView({ behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    return;
  }
  if (destino === estadoLibro.indice) return;
  const libro = $(".libro-doble");
  const reducirMovimiento = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const usarGiro = animar && libro && !reducirMovimiento;
  const completar = () => {
    estadoLibro.indice = destino;
    estadoLibro.girando = false;
    estadoLibro.temporizador = null;
    actualizarRutaLibro(destino);
    actualizarHistoria();
    const anuncio = $("#libro-anuncio");
    if (anuncio) anuncio.textContent = `Capítulo ${destino + 1} de ${HISTORIA.length}: ${HISTORIA[destino].titulo}`;
  };
  if (!usarGiro) return completar();

  estadoLibro.girando = true;
  const hoja = document.createElement("div");
  hoja.className = `libro-hoja libro-hoja--${direccion > 0 ? "adelante" : "atras"}`;
  hoja.setAttribute("aria-hidden", "true");
  hoja.innerHTML = `<span class="libro-hoja__frente">${String(estadoLibro.indice * 2 + (direccion > 0 ? 2 : 1)).padStart(2, "0")}</span><span class="libro-hoja__dorso"><span>${escapar(HISTORIA[destino].titulo)}</span></span>`;
  libro.append(hoja);
  libro.classList.add("libro-doble--girando");
  estadoLibro.temporizador = setTimeout(completar, 740);
}

const textoBotonFacil = () => (ajustes.facil ? "Ver la versión completa" : "Ver en lectura fácil");

function alternarFacil() {
  ajustes.facil = !ajustes.facil;
  guardarAjustes();
  aplicarAjustes();
  actualizarHistoria();
  anunciar(ajustes.facil ? "Lectura fácil activada" : "Versión completa");
}

function paginaHistoria(id) {
  const indice = /^\d+$/.test(id || "") && Number(id) < HISTORIA.length ? Number(id) : null;
  estadoLibro.abierto = indice !== null;
  estadoLibro.indice = indice === null ? 0 : indice;
  const documentos = [...DOCUMENTOS].sort((a, b) => (a.anio || 0) - (b.anio || 0));
  return {
    titulo: "Historia",
    html: contenedor(`
      <header class="historia-apertura">
        <p class="kick">Un libro de nuestra memoria</p>
        <h1 class="titulo-pagina">Historia de Capitán Sarmiento</h1>
        <p class="lead intro">Abrí sus páginas y recorré los hechos, los lugares y las personas que dieron forma al pueblo.</p>
      </header>
      <div class="historia-herramientas">
        <div class="herramientas-texto">
          <button type="button" class="btn sm ghost" id="alternar-facil">${textoBotonFacil()}</button>
          <a href="#/glosario">Palabras difíciles: ver el glosario</a>
        </div>
        <p class="nota" id="aviso-facil" ${ajustes.facil ? "" : "hidden"}>Estás leyendo la versión de lectura fácil: frases cortas y una idea por frase.</p>
      </div>
      <section class="historia-libro" aria-label="Libro de historia de Capitán Sarmiento">
        <div id="libro-escenario">${indice === null ? htmlLibroPortada() : htmlLibroCapitulo(indice)}</div>
      </section>
      <section class="historia-documentos" id="historia-documentos" aria-labelledby="historia-documentos-titulo" ${indice === null ? "hidden" : ""}>
        <header>
          <p class="kick">Piezas originales</p>
          <h2 id="historia-documentos-titulo">Después del relato, los documentos.</h2>
          <p>Cuatro documentos conservados en el archivo. Cada uno puede abrirse para examinar su imagen completa y leer la descripción disponible.</p>
        </header>
        <div class="grid documentos-grid">${documentos.map(tarjetaDocumento).join("")}</div>
        <a class="historia-documentos__todos" href="#/documentos">Entrar al archivo documental <span aria-hidden="true">→</span></a>
      </section>
      <nav class="historia-final" aria-label="Continuar el recorrido">
        <a href="#/linea-de-tiempo"><span>Seguir explorando</span><strong>Recorrer todos los años</strong><span aria-hidden="true">→</span></a>
        <a href="#/archivo"><span>Volver a las piezas</span><strong>Explorar las fotografías</strong><span aria-hidden="true">→</span></a>
      </nav>`),
  };
}

function paginaGlosario() {
  const ordenado = [...GLOSARIO].sort((a, b) => a.termino.localeCompare(b.termino, "es"));
  let letra = "";
  let html = "";
  for (const { termino, significado } of ordenado) {
    const inicial = termino[0].toUpperCase();
    if (inicial !== letra) {
      if (letra) html += "</dl>";
      letra = inicial;
      html += `<h2>${letra}</h2><dl class="glosario">`;
    }
    html += `<dt>${escapar(termino)}</dt><dd>${escapar(significado)}</dd>`;
  }
  return {
    titulo: "Palabras difíciles",
    html: contenedor(`
      <h1 class="titulo-pagina">Palabras difíciles</h1>
      <p class="lead intro">Palabras que aparecen en el sitio, explicadas con palabras simples.</p>
      <div class="texto">${html}</dl></div>`),
  };
}

/* ---------- Línea de tiempo horizontal ----------
   Arriba se muestra todo lo del año elegido (texto, imágenes y documentos) y abajo queda la línea con los años.
   La línea se arrastra, se desliza con el dedo o se recorre con las flechas. */

let LINEA = { anios: [], porAnio: new Map() };

// Hechos de HITOS y documentos con fecha, ordenados por año
function eventosDeLaLinea() {
  const delArchivo = DOCUMENTOS.filter((doc) => doc.fecha).map((doc) => ({
    anio: doc.anio,
    fecha: doc.fecha,
    titulo: doc.titulo,
    documento: doc,
    descripcion: doc.descripcion,
  }));
  // sort es estable: a igual año se respeta el orden de datos.js
  return [...HITOS, ...delArchivo].sort((a, b) => a.anio - b.anio);
}

const textoHechos = (cantidad) => `${cantidad} ${cantidad === 1 ? "hecho" : "hechos"}`;
const enlaceDelEvento = (evento) => (evento.documento ? `#/documento/${evento.documento.id}` : null);

const NUMEROS_ROMANOS = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"];
const sigloDe = (anio) => NUMEROS_ROMANOS[Math.floor((anio - 1) / 100) + 1];

// Imágenes y documentos que acompañan a un hecho
function htmlMediosDelHecho(evento) {
  const fotos = (evento.relacionadas || []).map((id) => FOTOS.find((foto) => foto.id === id)).filter(Boolean);
  const tarjetas = [
    ...(evento.documento ? [tarjetaDocumento(evento.documento)] : []),
    ...fotos.map(tarjeta),
  ];
  if (!tarjetas.length) return "";
  return `<div class="hecho-medios">${tarjetas.join("")}</div>`;
}

function htmlEventosDelAnio(anio, lista) {
  const hechos = lista.map((evento, indice) => {
    const medios = htmlMediosDelHecho(evento);
    const tipo = evento.documento ? "Documento histórico" : "Acontecimiento";
    return `<article class="hecho-anio${medios ? " con-medios" : ""}">
      <span class="hecho-anio__indice" aria-hidden="true">${String(indice + 1).padStart(2, "0")}</span>
      <div class="hecho-texto">
        <p class="fecha">${escapar(evento.fecha)}</p>
        <p class="hecho-anio__tipo">${tipo}</p>
        <h3>${escapar(evento.titulo)}</h3>
        <p>${escapar(evento.descripcion)}</p>
        ${INDICE_CAPITULO_POR_HITO.has(evento.titulo) ? `<p class="hecho-anio__capitulo"><a href="#/historia/${INDICE_CAPITULO_POR_HITO.get(evento.titulo)}">Leer el capítulo relacionado <span aria-hidden="true">→</span></a></p>` : ""}
        ${htmlLsa(evento)}
      </div>
      ${medios}
    </article>`;
  });
  return `<header class="panel-anio__cabecera">
      <p class="kick">Año documentado</p>
      <h2 class="anio-grande">${anio}</h2>
      <p class="cuenta-anio">${textoHechos(lista.length)} disponibles</p>
    </header>
    <div class="panel-anio__hechos">${hechos.join("")}</div>`;
}

function htmlLocomotora() {
  // Ilustración editorial original: no pretende reconstruir un modelo histórico concreto.
  return `<svg class="tren-fallback tren-editorial" viewBox="0 0 280 128" xmlns="http://www.w3.org/2000/svg" focusable="false" aria-hidden="true">
    <defs>
      <linearGradient id="locomotora-caldera" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--mut)"/>
        <stop offset=".2" stop-color="var(--ink)"/>
        <stop offset="1" stop-color="var(--ink)"/>
      </linearGradient>
      <linearGradient id="locomotora-cabina" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--acc)"/>
        <stop offset="1" stop-color="var(--ink)"/>
      </linearGradient>
      <linearGradient id="locomotora-laton" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--onacc)"/>
        <stop offset=".45" stop-color="var(--bronce)"/>
        <stop offset="1" stop-color="var(--mut)"/>
      </linearGradient>
    </defs>

    <g class="tren-humo" transform="translate(0 8)" fill="none" stroke="var(--mut)" stroke-linecap="round">
      <path class="humo humo-a" d="M187 28c-8-7-7-13 1-18 6-4 5-7 1-10" stroke-width="3"/>
      <path class="humo humo-b" d="M196 26c-6-6-4-11 4-16 5-3 6-5 3-8" stroke-width="2.5"/>
      <path class="humo humo-c" d="M178 25c-5-5-4-9 1-13" stroke-width="2"/>
    </g>

    <ellipse cx="139" cy="116" rx="111" ry="4.5" fill="var(--ink)" opacity=".12"/>

    <g class="tren-carroceria" stroke="var(--ink)" stroke-linejoin="round" stroke-linecap="round">
      <!-- Cabina trasera -->
      <path d="M24 40 31 26 42 20h38l10 10v51H24z" fill="url(#locomotora-cabina)" stroke-width="2.2"/>
      <path d="M33 31h17v24H33zM57 31h16v24H57z" fill="var(--surf)" stroke="var(--bronce)" stroke-width="1.8"/>
      <path d="M53 29v49M26 61h61" fill="none" stroke="var(--bronce)" stroke-width="1.5"/>
      <path d="M20 22h67l7 6H16z" fill="var(--ink)" stroke-width="2"/>
      <path d="M25 18h57l6 4H21z" fill="url(#locomotora-laton)" stroke-width="1.2"/>
      <path d="M32 76h49v6H32z" fill="var(--ink)" stroke-width="1.2"/>

      <!-- Caldera y caja de humos -->
      <path d="M82 45h103c13 0 22 9 24 22l2 12H79V54c0-5 1-8 3-9z" fill="url(#locomotora-caldera)" stroke-width="2.2"/>
      <path d="M91 49h91" fill="none" stroke="var(--onacc)" stroke-width="1.2" opacity=".28"/>
      <path d="M96 43v35M133 43v35M169 43v35" fill="none" stroke="var(--bronce)" stroke-width="2.8"/>
      <path d="M83 79h132v7H83z" fill="var(--bronce)" stroke-width="1.5"/>
      <path d="M89 84h127v4H89z" fill="var(--ink)" stroke-width="1.2"/>

      <!-- Chimenea, domo y válvulas -->
      <path d="M174 43v-20h12v20z" fill="var(--ink)" stroke-width="1.8"/>
      <path d="M170 22h20v5h-20zM173 18h14v4h-14z" fill="url(#locomotora-laton)" stroke-width="1.4"/>
      <path d="M123 43v-8c0-7 5-10 11-10s11 3 11 10v8z" fill="url(#locomotora-laton)" stroke-width="1.7"/>
      <path d="M127 26v-5h13v5M132 21v-5h4v5" fill="var(--ink)" stroke-width="1.2"/>
      <path d="M101 43v-7h6v7M104 36v-6" fill="none" stroke="var(--bronce)" stroke-width="2"/>

      <!-- Caja de humos, farol y paragolpes -->
      <path d="M202 48c9 2 15 10 16 22l-1 13h-17V51z" fill="var(--ink)" stroke-width="2"/>
      <circle cx="211" cy="57" r="5.7" fill="var(--bronce)" stroke-width="1.4"/>
      <circle cx="211" cy="57" r="2.7" fill="var(--onacc)" stroke="none"/>
      <path d="M216 76h25l13 12h-39z" fill="var(--ink)" stroke-width="1.7"/>
      <path d="M230 82h19l8 6h-22z" fill="var(--bronce)" stroke-width="1.2"/>
      <path d="M219 68h17v5h-17z" fill="var(--acc)" stroke-width="1.1"/>

      <!-- Detalles finos de caldera -->
      <path d="M88 58h108M88 62h108M92 68h98" fill="none" stroke="var(--onacc)" stroke-width=".8" opacity=".2"/>
      <path d="M99 87h101" fill="none" stroke="var(--bronce)" stroke-width="1.1"/>
    </g>

    <!-- Bielas visibles, por delante del bastidor. -->
    <g class="tren-bielas" fill="none" stroke="var(--bronce)" stroke-linecap="round" stroke-linejoin="round">
      <path d="M75 98 132 94 187 98" stroke-width="3.2"/>
      <path d="M75 98 132 94 187 98" stroke="var(--onacc)" stroke-width=".8" opacity=".55"/>
      <circle cx="75" cy="98" r="3.8" fill="var(--bronce)" stroke="var(--ink)" stroke-width="1"/>
      <circle cx="132" cy="94" r="3.8" fill="var(--bronce)" stroke="var(--ink)" stroke-width="1"/>
      <circle cx="187" cy="98" r="3.8" fill="var(--bronce)" stroke="var(--ink)" stroke-width="1"/>
    </g>

    <!-- Tres ruedas motrices con radios. -->
    <g class="tren-ruedas">
      <g class="tren-rueda" transform="translate(75 98)">
        <circle r="17.2" fill="var(--ink)" stroke="var(--bronce)" stroke-width="2.5"/>
        <circle r="13.4" fill="none" stroke="var(--onacc)" stroke-width="1" opacity=".55"/>
        <path d="M0-12.5V12.5M-12.5 0H12.5M-8.8-8.8 8.8 8.8M8.8-8.8-8.8 8.8" stroke="var(--bronce)" stroke-width="1.55"/>
        <circle r="3.4" fill="var(--bronce)" stroke="var(--ink)" stroke-width="1"/>
      </g>
      <g class="tren-rueda" transform="translate(132 98)">
        <circle r="19" fill="var(--ink)" stroke="var(--bronce)" stroke-width="2.7"/>
        <circle r="14.8" fill="none" stroke="var(--onacc)" stroke-width="1" opacity=".55"/>
        <path d="M0-14V14M-14 0H14M-9.9-9.9 9.9 9.9M9.9-9.9-9.9 9.9" stroke="var(--bronce)" stroke-width="1.7"/>
        <circle r="3.7" fill="var(--bronce)" stroke="var(--ink)" stroke-width="1"/>
      </g>
      <g class="tren-rueda" transform="translate(187 98)">
        <circle r="17.2" fill="var(--ink)" stroke="var(--bronce)" stroke-width="2.5"/>
        <circle r="13.4" fill="none" stroke="var(--onacc)" stroke-width="1" opacity=".55"/>
        <path d="M0-12.5V12.5M-12.5 0H12.5M-8.8-8.8 8.8 8.8M8.8-8.8-8.8 8.8" stroke="var(--bronce)" stroke-width="1.55"/>
        <circle r="3.4" fill="var(--bronce)" stroke="var(--ink)" stroke-width="1"/>
      </g>
    </g>
  </svg>`;
}

function paginaLineaDeTiempo(id) {
  const eventos = eventosDeLaLinea();
  const porAnio = new Map();
  for (const evento of eventos) porAnio.set(evento.anio, [...(porAnio.get(evento.anio) || []), evento]);
  const anios = [...porAnio.keys()];
  LINEA = { anios, porAnio };
  const elegido = anios.includes(Number(id)) ? Number(id) : anios[0];
  const primerAnio = anios[0];
  const ultimoAnio = anios[anios.length - 1];
  const documentosFechados = DOCUMENTOS.filter((doc) => doc.fecha).length;
  const fotoApertura = FOTOS.find((foto) => foto.id === "calle-arbolada-con-comercios");

  const tabs = anios.map((anio, indice) => {
    const cantidad = porAnio.get(anio).length;
    const activo = anio === elegido;
    // Los intervalos amplios reciben más aire, sin deformar la navegación en pantallas chicas.
    const salto = indice === 0 ? 0 : Math.min(40, anio - anios[indice - 1]);
    const primeroDelSiglo = indice === 0 || sigloDe(anio) !== sigloDe(anios[indice - 1]);
    return `<button type="button" role="tab" class="anio-tab" id="anio-${anio}" data-anio="${anio}"
      aria-selected="${activo}" aria-controls="panel-anio" tabindex="${activo ? 0 : -1}"
      aria-label="${anio}, ${textoHechos(cantidad)}" data-cuenta="${cantidad > 1 ? cantidad : ""}"
      data-siglo="${primeroDelSiglo ? `Siglo ${sigloDe(anio)}` : ""}" style="--salto:${salto}">
      <span class="punto" aria-hidden="true"></span><span class="anio">${anio}</span></button>`;
  });

  const filas = eventos.map((evento) => {
    const enlace = enlaceDelEvento(evento);
    const titulo = enlace ? `<a href="${enlace}">${escapar(evento.titulo)}</a>` : escapar(evento.titulo);
    return `<li>
      <p class="fecha">${escapar(evento.fecha)}</p>
      <h3 class="hecho">${titulo}</h3>
      <p>${escapar(evento.descripcion)}</p>
    </li>`;
  });

  const fotografiaApertura = fotoApertura ? `
    <figure class="cronologia-apertura__archivo">
      <a class="cronologia-apertura__imagen" href="#/foto/${fotoApertura.id}"
        aria-label="Abrir ficha de la fotografía: ${escapar(fotoApertura.titulo)}">
        ${imagen(fotoApertura, { prioritaria: true })}
      </a>
      <figcaption>
        <span class="cronologia-apertura__sello">Del archivo fotográfico</span>
        <strong>${escapar(fotoApertura.titulo)}</strong>
        <span>${escapar(fotoApertura.descripcion)}</span>
        <a href="#/foto/${fotoApertura.id}">Consultar la fotografía</a>
      </figcaption>
    </figure>` : "";

  return {
    titulo: "Línea de tiempo",
    html: contenedor(`
      <section class="cronologia-apertura" aria-labelledby="cronologia-titulo">
        <div class="cronologia-apertura__texto">
          <p class="kick">Memoria de Capitán Sarmiento · Cronología</p>
          <h1 id="cronologia-titulo">Un pueblo,<br>en el tiempo.</h1>
          <p class="lead">Acontecimientos y documentos reunidos en orden cronológico. Cada año abre los registros disponibles y las piezas del archivo que están vinculadas con ellos.</p>
          <div class="cronologia-apertura__datos" aria-label="Extensión de la cronología">
            <span><b>${primerAnio}</b><small>Primer año con registro</small></span>
            <span><b>${ultimoAnio}</b><small>Último año con registro</small></span>
            <span><b>${eventos.length}</b><small>Entradas cronológicas</small></span>
          </div>
        </div>
        ${fotografiaApertura}
      </section>

      <section class="cronologia" aria-labelledby="cronologia-recorrido-titulo">
        <div class="cronologia-cabecera">
          <div>
            <p class="kick">El recorrido</p>
            <h2 id="cronologia-recorrido-titulo">Elegí una estación en el tiempo</h2>
          </div>
          <p class="cronologia-resumen">
            <span><b>${anios.length}</b> ${anios.length === 1 ? "año" : "años"} con registros</span>
            <span class="separador" aria-hidden="true">·</span>
            <span><b>${HITOS.length}</b> ${HITOS.length === 1 ? "acontecimiento" : "acontecimientos"}</span>
            <span class="separador" aria-hidden="true">·</span>
            <span><b>${documentosFechados}</b> ${documentosFechados === 1 ? "documento" : "documentos"} fechados</span>
          </p>
        </div>

        <div class="linea-fija" id="linea-fija">
          <div class="pista" id="pista" role="region" aria-label="Recorrido cronológico por años, de izquierda a derecha">
            <div class="anios" role="tablist" aria-label="Años con registros" aria-orientation="horizontal">
              <div class="tren-en-via" id="tren-en-via" aria-hidden="true" role="presentation">
                ${htmlLocomotora()}
              </div>
              ${tabs.join("")}
            </div>
          </div>
          <div class="cronologia-controles" aria-label="Controles para recorrer los años">
            <button type="button" class="btn sm ghost" id="anio-anterior"><span aria-hidden="true">←</span> Año anterior</button>
            <span class="posicion-anio" id="posicion-anio">Estación ${anios.indexOf(elegido) + 1} de ${anios.length} · ${elegido}</span>
            <button type="button" class="btn sm ghost" id="anio-siguiente">Año siguiente <span aria-hidden="true">→</span></button>
          </div>
        </div>
        <p class="cronologia-leyenda">Ilustración de navegación: no representa un modelo ferroviario identificado en el archivo.</p>

        <section class="panel-anio" id="panel-anio" role="tabpanel" aria-labelledby="anio-${elegido}">
          ${htmlEventosDelAnio(elegido, porAnio.get(elegido))}
        </section>
      </section>

      <details class="lista-completa cronologia-lista">
        <summary>Consultar todos los acontecimientos y documentos en una lista</summary>
        <ol class="tl">${filas.join("")}</ol>
      </details>

      <nav class="cronologia-cierre" aria-label="Continuar explorando el archivo">
        <a href="#/archivo"><span>Archivo fotográfico</span><strong>Explorar las fotografías</strong></a>
        <a href="#/documentos"><span>Archivo documental</span><strong>Consultar los documentos</strong></a>
      </nav>`),
  };
}

// Deja el año elegido en el centro de la línea
let temporizadorMovimientoTren = 0;

function centrarEnPista(tab, { inicio = false, animar = false } = {}) {
  const pista = $("#pista");
  if (!pista || !tab) return;

  const centro = tab.offsetLeft + tab.offsetWidth / 2;
  const posicionVisible = centro - pista.scrollLeft;
  const margen = Math.min(150, pista.clientWidth * 0.24);
  const necesitaDesplazamiento = posicionVisible < margen || posicionVisible > pista.clientWidth - margen;

  // Al abrir un enlace directo, el año queda centrado. Durante la exploración,
  // la locomotora puede recorrer los años visibles sin que la pista la persiga.
  if (inicio || necesitaDesplazamiento) {
    const destino = Math.max(0, centro - pista.clientWidth / 2);
    const reducirMovimiento = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (inicio || reducirMovimiento) pista.scrollLeft = destino;
    else pista.scrollTo({ left: destino, behavior: "smooth" });
  }

  const tren = $("#tren-en-via");
  if (!tren) return;
  const posicionAnterior = Number.parseFloat(tren.style.left) || centro;
  const distancia = Math.abs(centro - posicionAnterior);
  const reducirMovimiento = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const duracion = reducirMovimiento ? 0 : Math.max(.72, Math.min(1.65, .72 + distancia / 520));
  tren.style.setProperty("--duracion-recorrido", `${duracion}s`);
  tren.style.left = `${centro}px`;

  if (animar && !reducirMovimiento) {
    window.clearTimeout(temporizadorMovimientoTren);
    tren.classList.remove("en-marcha");
    // Forzar un nuevo ciclo para que las ruedas y el vapor respondan a cada selección.
    void tren.offsetWidth;
    tren.classList.add("en-marcha");
    temporizadorMovimientoTren = window.setTimeout(() => tren.classList.remove("en-marcha"), 1250);
  }
}

function elegirAnio(anio, { enfocar = false, avisar = false } = {}) {
  const lista = LINEA.porAnio.get(anio);
  if (!lista) return;
  document.querySelectorAll(".anio-tab").forEach((tab) => {
    const activo = Number(tab.dataset.anio) === anio;
    tab.setAttribute("aria-selected", String(activo));
    tab.tabIndex = activo ? 0 : -1;
    if (activo) {
      centrarEnPista(tab, { animar: true });
      if (enfocar) tab.focus();
    }
  });
  const panelAnio = $("#panel-anio");
  panelAnio.classList.remove("cambio-anio");
  panelAnio.innerHTML = htmlEventosDelAnio(anio, lista);
  panelAnio.setAttribute("aria-labelledby", `anio-${anio}`);
  if (!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    void panelAnio.offsetWidth;
    panelAnio.classList.add("cambio-anio");
  }
  $("#posicion-anio").textContent = `Estación ${LINEA.anios.indexOf(anio) + 1} de ${LINEA.anios.length} · ${anio}`;
  // La dirección guarda el año elegido para poder compartirla, sin sumar pasos al historial
  try {
    history.replaceState(history.state, "", `#/linea-de-tiempo/${anio}`);
  } catch (error) {
    // Sin acceso al historial: la línea funciona igual
  }
  if (avisar) anunciar(`Año ${anio}: ${textoHechos(lista.length)}`);
}

function anioElegido() {
  const tab = $('.anio-tab[aria-selected="true"]');
  return tab ? Number(tab.dataset.anio) : null;
}

function moverAnio(paso, opciones = {}) {
  const indice = LINEA.anios.indexOf(anioElegido()) + paso;
  if (indice < 0 || indice >= LINEA.anios.length) {
    return anunciar(paso < 0 ? "Es el primer año de la línea." : "Es el último año de la línea.");
  }
  elegirAnio(LINEA.anios[indice], { avisar: true, ...opciones });
}

// Arrastrar la línea con el mouse (con el dedo se desplaza sola, y con el teclado se usan las flechas)
const arrastre = { activo: false, x: 0, izquierda: 0, movido: false };

function paginaColecciones() {
  const secciones = COLECCIONES.map((nombre) => `
    <section class="sec coleccion-editorial">
      <h2>${escapar(nombre)}</h2>
      <div class="grid grid-album mt">${FOTOS.filter((foto) => foto.coleccion === nombre).map(tarjeta).join("")}</div>
    </section>`).join("");

  return {
    titulo: "Colecciones",
    html: contenedor(`
      <h1 class="titulo-pagina">Colecciones</h1>
      <p class="lead intro">Las fotografías agrupadas por lo que muestran.</p>
      ${secciones}`),
  };
}

function paginaAcerca() {
  return {
    titulo: "Acerca del sitio",
    html: contenedor(`
      <h1 class="titulo-pagina">Acerca de este sitio</h1>
      <div class="texto">
        <p>Memoria de Capitán Sarmiento es un espacio digital para recorrer fotografías, documentos y acontecimientos vinculados con la ciudad.</p>
        <p>Las fotografías y los sucesos se presentan con un título y una descripción breve. El objetivo es ofrecer una experiencia clara, cercana y sencilla para explorar este patrimonio visual y documental.</p>
        <h2>Accesibilidad</h2>
        <p>El botón «Accesibilidad» permite ajustar el tamaño del texto, los colores, el contraste, el espaciado y otras opciones de lectura. El sitio puede recorrerse con teclado y ofrece lectura en voz alta cuando el dispositivo lo permite.</p>
        <h2>Privacidad</h2>
        <p>Esta presentación funciona sin conexión: fotografías, documentos, tipografías, estilos y código están incluidos en la carpeta. No realiza solicitudes a servicios externos.</p>
        <p>No usa cuentas, cookies, anuncios ni herramientas de análisis. Los ajustes de accesibilidad se guardan solo en tu dispositivo. La búsqueda se hace localmente y no solicita acceso al micrófono.</p>
      </div>`),
  };
}

function paginaAyuda() {
  return {
    titulo: "Cómo usar el sitio",
    html: contenedor(`
      <h1 class="titulo-pagina">Cómo usar este sitio</h1>
      <p class="lead intro">Una guía corta, paso a paso, para recorrer el sitio sin ayuda.</p>
      <div class="texto">
        <h2>Para moverte</h2>
        <ul>
          <li>Tocá «Menú», arriba, para ver las secciones: Inicio, Archivo, Documentos, Historia, Línea de tiempo, Colecciones y Acerca.</li>
          <li>El botón «Volver», arriba de cada página, te lleva a la página anterior.</li>
          <li>El botón «Volver arriba», al final de la página, te lleva al principio.</li>
        </ul>
        <h2>Para ver una foto en grande</h2>
        <ul>
          <li>En «Archivo», tocá una foto para abrir su ficha, con el título y la descripción.</li>
          <li>Tocá la foto, o el botón debajo de ella, para verla en grande. Ahí podés acercarla y alejarla con los botones «Acercar» y «Alejar».</li>
          <li>Para salir, tocá «Cerrar».</li>
        </ul>
        <h2>Para comparar una foto antigua con la actual</h2>
        <ul>
          <li>Las fotos que dicen «Con foto actual» tienen una barra «Antes / Ahora» al verlas en grande.</li>
          <li>Deslizá la barra hacia la derecha para ver la foto actual, y hacia la izquierda para volver a la antigua.</li>
          <li>Si te cuesta deslizar, tocá «Ver foto antigua» o «Ver foto actual».</li>
        </ul>
        <h2>Para recorrer la línea de tiempo</h2>
        <ul>
          <li>Abajo hay una línea con los años. Tocá un año para ver, arriba, todo lo que pasó ese año, con sus imágenes y documentos.</li>
          <li>Arrastrá la línea con el mouse o deslizala con el dedo. Con el teclado, usá las flechas izquierda y derecha.</li>
          <li>Los botones «Año anterior» y «Año siguiente» pasan de un año al otro.</li>
          <li>Más abajo, «Ver todos los hechos en una lista» los muestra de corrido.</li>
        </ul>
        <h2>Para buscar</h2>
        <ul>
          <li>En «Archivo», escribí una palabra en «Buscar» o elegí una colección.</li>
          <li>Tocá «Restablecer» para volver a ver todas las fotos.</li>
        </ul>
        <h2>Para leer mejor</h2>
        <ul>
          <li>En cada página, los botones «Agrandar texto» y «Achicar texto» cambian el tamaño de las letras al instante.</li>
          <li>Tocá «Accesibilidad», arriba, para más opciones: cambiar los colores, activar el alto contraste, usar una letra más fácil de leer, resaltar los enlaces, acortar las líneas o activar una regla de lectura.</li>
          <li>Si no sabés qué elegir, probá los «Ajustes rápidos»: «Lectura cómoda» o «Máxima visibilidad».</li>
          <li>Lo que elijas queda guardado en tu dispositivo. «Restablecer todo» vuelve a la configuración original.</li>
        </ul>
        <h2>Para escuchar una página</h2>
        <ul>
          <li>Tocá «Escuchar esta página». Mientras lee, va marcando en pantalla lo que está leyendo. Para detenerla, tocá «Detener lectura».</li>
          <li>En «Accesibilidad» podés elegir una voz más lenta o más rápida.</li>
          <li>La lectura en voz alta solo funciona si el dispositivo tiene instalada una voz española local. La presentación no descarga voces ni utiliza servicios de voz en línea.</li>
          <li>Si no hay una voz local disponible, el texto sigue completo y puede leerse con normalidad o mediante el lector de pantalla del dispositivo.</li>
        </ul>
        <h2>En la página de Historia</h2>
        <ul>
          <li>La historia se presenta como un libro abierto. Tocá «Abrir el libro» para comenzar.</li>
          <li>Usá «Pasar la página», las flechas del teclado o un deslizamiento horizontal para avanzar y retroceder.</li>
          <li>El «Índice del libro» permite saltar a cualquiera de los capítulos.</li>
          <li>Las fotografías se pueden ampliar y los acontecimientos enlazan con su año en la línea de tiempo.</li>
        </ul>
        <h2>Si te cuesta entender un texto</h2>
        <ul>
          <li>En «Historia», tocá «Ver en lectura fácil»: los textos pasan a frases cortas, con una sola idea cada una.</li>
          <li>Las palabras difíciles están explicadas en «Palabras difíciles», que se abre desde el pie de página y desde «Historia».</li>
          <li>En «Historia» podés cambiar entre el relato completo y la lectura fácil sin perder el capítulo abierto.</li>
        </ul>
        <h2>Para usar el celular con una mano</h2>
        <ul>
          <li>En «Accesibilidad», activá «Botones fijos abajo, para usar con una mano». Aparece una barra abajo con Volver, Inicio, Escuchar y Accesibilidad.</li>
        </ul>
        <h2>Con el teclado</h2>
        <ul>
          <li>Tab te lleva al siguiente botón o enlace, y Mayúsculas + Tab al anterior.</li>
          <li>Enter abre el botón o enlace seleccionado. Escape cierra el menú y las ventanas.</li>
          <li>En la barra «Antes / Ahora», las flechas izquierda y derecha mueven el divisor.</li>
        </ul>
      </div>`),
  };
}

function paginaNoEncontrada() {
  return {
    titulo: "Página no encontrada",
    html: contenedor(`
      <div class="empty no-encontrada">
        <h1>No encontramos esa página</h1>
        <p>Puede que el enlace esté incompleto o que el material ya no esté publicado.</p>
        <a class="btn" href="#/">Volver al inicio</a>
      </div>`),
  };
}

/* ---------- Navegación ---------- */

/* Movimiento expositivo: las salas entran en escena al acercarse a ellas.
   No mide visitas ni envía datos; solo revela contenido ya presente en el documento. */
function prepararReveladoExpositivo(raiz) {
  const elementos = raiz.querySelectorAll(".revelar");
  if (!elementos.length || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;
  raiz.classList.add("revelado-listo");

  const observador = new IntersectionObserver((entradas, instancia) => {
    for (const entrada of entradas) {
      if (!entrada.isIntersecting) continue;
      entrada.target.classList.add("revelado");
      instancia.unobserve(entrada.target);
    }
  }, { rootMargin: "0px 0px -7% 0px", threshold: 0.08 });

  elementos.forEach((elemento) => observador.observe(elemento));
}

const PAGINAS = new Map([
  ["", paginaInicio],
  ["inicio", paginaInicio],
  ["archivo", paginaArchivo],
  ["documentos", paginaDocumentos],
  ["historia", paginaHistoria],
  ["glosario", paginaGlosario],
  ["linea-de-tiempo", paginaLineaDeTiempo],
  ["colecciones", paginaColecciones],
  ["ayuda", paginaAyuda],
  ["acerca", paginaAcerca],
  ["foto", (id) => paginaFicha(FOTOS, id, false)],
  ["documento", (id) => paginaFicha(DOCUMENTOS, id, true)],
]);

// A qué opción del menú pertenece cada tipo de página
const SECCION_DEL_MENU = new Map([["foto", "archivo"], ["documento", "documentos"], ["inicio", ""]]);

function marcarMenu(seccion) {
  const activa = SECCION_DEL_MENU.has(seccion) ? SECCION_DEL_MENU.get(seccion) : seccion;
  document.querySelectorAll("#nav a").forEach((enlace) => {
    if (enlace.getAttribute("href") === `#/${activa}`) enlace.setAttribute("aria-current", "page");
    else enlace.removeAttribute("aria-current");
  });
}

function cerrarMenu() {
  $("#nav").classList.remove("open");
  $("#menu").setAttribute("aria-expanded", "false");
}

function restaurarContextoArchivo(rutaActual) {
  if (!contextoDeArchivo || contextoDeArchivo.ruta !== rutaActual) return false;
  const contexto = contextoDeArchivo;
  contextoDeArchivo = null;
  // Las miniaturas declaran dimensiones, por lo que el primer frame permite
  // restaurar la posición sin esperar a descargar todas las imágenes.
  requestAnimationFrame(() => {
    window.scrollTo(0, contexto.scrollY);
    const destino = contexto.href && document.querySelector(`a[href="${contexto.href}"]`);
    if (destino) destino.focus({ preventScroll: true });
  });
  return true;
}

function mostrarPagina() {
  detenerLectura();
  $("#live").textContent = "";
  actualizarPosicion();

  const [seccion = "", id] = location.hash.replace(/^#\/?/, "").split("/");
  const esInicio = seccion === "" || seccion === "inicio";
  const crear = PAGINAS.get(seccion);
  const pagina = (crear && crear(id)) || paginaNoEncontrada();

  const main = $("#main");
  main.innerHTML = barraPagina(esInicio) + pagina.html;
  main.dataset.pagina = esInicio ? "inicio" : seccion;
  main.classList.remove("entrada-expositiva", "revelado-listo");
  void main.offsetWidth;
  main.classList.add("entrada-expositiva");
  prepararReveladoExpositivo(main);
  document.title = `${pagina.titulo} · ${NOMBRE_SITIO}`;
  marcarMenu(seccion);
  cerrarMenu();
  if (seccion === "archivo") actualizarResultados(false);
  if (seccion === "linea-de-tiempo") centrarEnPista($('.anio-tab[aria-selected="true"]'), { inicio: true });
  actualizarMedidasFijas();
  window.scrollTo(0, 0);
  const rutaActual = `#/${seccion}${id ? `/${id}` : ""}`;
  const restaurandoArchivo = restaurarContextoArchivo(rutaActual);
  if (!restaurandoArchivo && !["foto", "documento"].includes(seccion)) contextoDeArchivo = null;
  // Si volvemos a una lista desde una ficha, el foco regresa a la pieza elegida;
  // en el resto de las navegaciones se anuncia el título de la página.
  if (!restaurandoArchivo) {
    const titulo = $("#main h1");
    if (titulo) {
      titulo.tabIndex = -1;
      titulo.focus({ preventScroll: true });
    } else {
      $("#main").focus({ preventScroll: true });
    }
  }
  if (seccion === "historia" && /^\d+$/.test(id || "") && Number(id) < HISTORIA.length) {
    requestAnimationFrame(() => {
      const destino = document.getElementById("libro-capitulo-titulo");
      if (destino) destino.focus({ preventScroll: true });
    });
  }
}

/* ---------- Visor de imágenes ---------- */

const visor = $("#lb");
let botonOrigen = null;
let nivelZoom = 1;
let visorLista = [];
let indiceVisor = 0;
let idInicialVisor = null;

function ajustarZoom(nivel) {
  nivelZoom = Math.min(4, Math.max(1, nivel));
  const contenedor = $("#lbw");
  contenedor.style.setProperty("--lb-zoom", String(nivelZoom));
  const zona = $("#lb .ds");
  zona.style.overflow = nivelZoom > 1 ? "auto" : "hidden";
  const lecturaZoom = $("#lbz");
  if (lecturaZoom) lecturaZoom.textContent = `${Math.round(nivelZoom * 100)} %`;
  const botonAlejar = $('#lb [data-zoom="-1"]');
  const botonAcercar = $('#lb [data-zoom="1"]');
  if (botonAlejar) botonAlejar.disabled = nivelZoom <= 1;
  if (botonAcercar) botonAcercar.disabled = nivelZoom >= 4;
  zona.setAttribute("aria-label", nivelZoom > 1
    ? "Imagen ampliada con zoom; desplazable"
    : "Imagen completa ajustada a la pantalla");
}

// Posición del divisor: 0 = solo la foto antigua, 100 = solo la actual
function moverDivisor(valor) {
  const posicion = Math.min(100, Math.max(0, Number(valor) || 0));
  const comparador = $("#cmp");
  if (comparador) comparador.style.setProperty("--p", `${posicion}%`);
  const control = $("#rng");
  if (control) control.setAttribute("aria-valuetext", `${posicion} % de la foto actual visible`);
  const lectura = $("#lbp");
  if (lectura) lectura.textContent = `${posicion} % actual`;
}

function htmlComparador(item) {
  const actual = item.actual;
  const posicion = escapar(actual.posicion || "50% 50%");
  return `<div class="cmp" id="cmp" style="aspect-ratio:${item.ancho}/${item.alto}">
    <img src="${item.archivo}" alt="${escapar(item.textoAlternativo)}">
    <img class="actual" src="${actual.archivo}" alt="${escapar(actual.textoAlternativo)}" style="object-position:${posicion}">
    <div class="divisor" aria-hidden="true"></div>
  </div>`;
}

function mostrarPiezaEnVisor(item) {
  $("#lbw").innerHTML = item.actual
    ? htmlComparador(item)
    : `<img src="${item.archivo}" alt="${escapar(item.textoAlternativo)}">`;
  $("#lbb").hidden = !item.actual;
  if (item.actual) {
    $("#rng").value = 0;
    moverDivisor(0);
  }
  $("#lbt").textContent = item.titulo;
  $("#lbd").textContent = item.descripcion;
  ajustarZoom(1);
  actualizarNavegacionVisor();
}

function actualizarNavegacionVisor() {
  const anterior = $("#lb-anterior");
  const siguiente = $("#lb-siguiente");
  const posicion = $("#lbpos");
  if (!anterior || !siguiente || !posicion) return;
  anterior.disabled = indiceVisor <= 0;
  siguiente.disabled = indiceVisor >= visorLista.length - 1;
  anterior.setAttribute("aria-label", indiceVisor > 0
    ? `Ver pieza anterior: ${visorLista[indiceVisor - 1].titulo}`
    : "No hay una pieza anterior");
  siguiente.setAttribute("aria-label", indiceVisor < visorLista.length - 1
    ? `Ver pieza siguiente: ${visorLista[indiceVisor + 1].titulo}`
    : "No hay una pieza siguiente");
  posicion.textContent = `${indiceVisor + 1} de ${visorLista.length}`;
}

function navegarVisor(direccion) {
  const nuevoIndice = indiceVisor + direccion;
  if (nuevoIndice < 0 || nuevoIndice >= visorLista.length) return;
  indiceVisor = nuevoIndice;
  mostrarPiezaEnVisor(visorLista[indiceVisor]);
}

function abrirVisor(boton) {
  const item = TODOS.find((x) => x.id === boton.dataset.abrir);
  if (!item) return;
  botonOrigen = boton;
  visorLista = FOTOS.some((foto) => foto.id === item.id) ? FOTOS : DOCUMENTOS;
  indiceVisor = visorLista.findIndex((pieza) => pieza.id === item.id);
  idInicialVisor = item.id;
  mostrarPiezaEnVisor(item);
  visor.showModal();
}

/* ---------- Botón «Volver» ----------
   Cada página que se abre dentro del sitio guarda su posición en el historial.
   Si hay una página anterior del sitio, «Volver» retrocede; si no, lleva al inicio. */

let posicion = 0;
let ultimaPosicion = null;

function actualizarPosicion() {
  const guardada = history.state && history.state.n;
  if (Number.isInteger(guardada)) {
    posicion = guardada;
  } else {
    posicion = ultimaPosicion === null ? 0 : ultimaPosicion + 1;
    try {
      history.replaceState({ n: posicion }, "");
    } catch (error) {
      // Sin acceso al historial: «Volver» llevará al inicio
    }
  }
  ultimaPosicion = posicion;
}

function volver() {
  if (posicion > 0) history.back();
  else location.hash = "#/";
}

function barraPagina(esInicio) {
  const botonVolver = esInicio
    ? ""
    : `<button type="button" class="btn sm ghost" id="volver"><span aria-hidden="true">←</span> ${posicion > 0 ? "Volver" : "Ir al inicio"}</button>`;
  return `<div class="wrap barra-pagina" role="group" aria-label="Herramientas de la página">${botonVolver}
    <button type="button" class="btn sm ghost" id="escuchar" data-escuchar>Escuchar esta página</button>
    <span class="controles-lectura" role="group" aria-label="Controles de la lectura" data-controles-lectura hidden>
      <button type="button" class="btn sm ghost" id="lec-anterior">Anterior</button>
      <button type="button" class="btn sm ghost" id="lec-pausa">Pausar</button>
      <button type="button" class="btn sm ghost" id="lec-siguiente">Siguiente</button>
      <button type="button" class="btn sm" id="lec-detener">Detener</button>
    </span>
    <button type="button" class="btn sm ghost" id="texto-menos">Achicar texto</button>
    <button type="button" class="btn sm ghost" id="texto-mas">Agrandar texto</button>
    <p class="aviso" id="aviso-voz" role="status" hidden></p></div>`;
}

/* ---------- Ajustes de accesibilidad ----------
   Tamaño del texto, colores, tipografía y espaciado. Se guardan en el dispositivo. */

const CLAVE_AJUSTES = "ajustes-accesibilidad";
const OPCIONES_SI_NO = ["contraste", "grises", "facil", "sinscroll", "fuente", "negrita", "espacio", "enlaces", "regla", "columna", "sinminiaturas", "foco", "botones", "cursor", "barrainferior"];
const AJUSTES_POR_DEFECTO = {
  texto: "1", tema: "auto", fondo: "original", velocidad: "normal",
  ...Object.fromEntries(OPCIONES_SI_NO.map((clave) => [clave, false])),
};
const ajustes = { ...AJUSTES_POR_DEFECTO };
const panel = $("#acc");

const NOMBRES_TEXTO = { 1: "Normal", 2: "Grande", 3: "Muy grande", 4: "Enorme", 5: "Gigante" };
const FONDOS = ["original", "blanco", "amarillo", "verde", "azul", "gris"];

// Velocidad de la voz: 1 es la velocidad normal del dispositivo
const VELOCIDADES = { lenta: 0.75, normal: 1, rapida: 1.25 };

// Combinaciones listas para usar con un solo toque
const PRESETS = {
  comoda: { nombre: "Lectura cómoda", texto: "2", fuente: true, espacio: true, enlaces: true },
  maxima: { nombre: "Máxima visibilidad", texto: "3", contraste: true, fuente: true, espacio: true, enlaces: true, foco: true, botones: true },
};

// Cada opción activada se refleja como un atributo en <html>, que usan los estilos
const ATRIBUTOS = {
  contraste: "alto", grises: "si", fuente: "legible", negrita: "si", espacio: "amplio", enlaces: "resaltados",
  columna: "angosta", sinminiaturas: "si", foco: "grueso", botones: "grandes", cursor: "grande", barrainferior: "si",
};

// Avisa a los lectores de pantalla (y deja constancia en pantalla) lo que acaba de pasar
function anunciar(mensaje) {
  const region = $("#live");
  region.textContent = "";
  setTimeout(() => { region.textContent = mensaje; }, 50);
}

function cargarAjustes() {
  let guardado = null;
  try {
    guardado = JSON.parse(localStorage.getItem(CLAVE_AJUSTES));
  } catch (error) {
    // Sin almacenamiento disponible: se usan los valores por defecto
  }
  if (!guardado) {
    // Primera visita: se respeta la preferencia de contraste del sistema
    ajustes.contraste = Boolean(window.matchMedia && matchMedia("(prefers-contrast: more)").matches);
    // Quien pidió menos movimiento al sistema no quiere que la página se desplace sola mientras se lee
    ajustes.sinscroll = Boolean(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    return;
  }
  if (["1", "2", "3", "4", "5"].includes(guardado.texto)) ajustes.texto = guardado.texto;
  if (FONDOS.includes(guardado.fondo)) ajustes.fondo = guardado.fondo;
  if (["auto", "light", "dark"].includes(guardado.tema)) ajustes.tema = guardado.tema;
  if (Object.keys(VELOCIDADES).includes(guardado.velocidad)) ajustes.velocidad = guardado.velocidad;
  for (const clave of OPCIONES_SI_NO) ajustes[clave] = guardado[clave] === true;
}

function guardarAjustes() {
  try {
    localStorage.setItem(CLAVE_AJUSTES, JSON.stringify(ajustes));
  } catch (error) {
    // Sin almacenamiento disponible: los cambios valen solo para esta visita
  }
}

function aplicarAjustes() {
  const raiz = document.documentElement;
  raiz.dataset.texto = ajustes.texto;
  if (ajustes.tema === "auto") delete raiz.dataset.theme;
  else raiz.dataset.theme = ajustes.tema;

  for (const [clave, valor] of Object.entries(ATRIBUTOS)) {
    if (ajustes[clave]) raiz.dataset[clave] = valor;
    else delete raiz.dataset[clave];
  }
  if (ajustes.fondo === "original") delete raiz.dataset.fondo;
  else raiz.dataset.fondo = ajustes.fondo;
  $("#regla").hidden = !ajustes.regla;
  $("#barra-inferior").hidden = !ajustes.barrainferior;

  for (const nombre of ["texto", "tema", "fondo", "velocidad"]) {
    document.querySelectorAll(`#acc input[name="${nombre}"]`).forEach((r) => { r.checked = r.value === ajustes[nombre]; });
  }
  for (const clave of OPCIONES_SI_NO) $(`#acc-${clave}`).checked = ajustes[clave];
  actualizarMedidasFijas();
}

// La cabecera fija y la barra inferior pueden tapar lo que recibe el foco: se mide su alto real
// y los estilos lo usan como margen de desplazamiento (scroll-padding).
function actualizarMedidasFijas() {
  const estilo = document.documentElement.style;
  const cabecera = $("header.site");
  const barra = $("#barra-inferior");
  estilo.setProperty("--alto-cabecera", getComputedStyle(cabecera).position === "sticky" ? `${cabecera.offsetHeight}px` : "0px");
  estilo.setProperty("--alto-barra", barra.hidden ? "0px" : `${barra.offsetHeight}px`);
  const linea = $("#linea-fija");
  estilo.setProperty("--alto-linea", linea && getComputedStyle(linea).position === "sticky" ? `${linea.offsetHeight}px` : "0px");
  const controles = document.querySelector("[data-controles-lectura]");
  estilo.setProperty("--alto-controles", controles && !controles.hidden ? `${controles.offsetHeight}px` : "0px");
}

function cambiarAjuste(campo) {
  if (["texto", "tema", "fondo", "velocidad"].includes(campo.name)) ajustes[campo.name] = campo.value;
  else if (campo.id.startsWith("acc-")) ajustes[campo.id.slice(4)] = campo.checked;
  guardarAjustes();
  aplicarAjustes();
  actualizarHistoria();

  const etiqueta = campo.closest("label").textContent.trim();
  if (campo.type === "checkbox") anunciar(`${etiqueta}: ${campo.checked ? "activado" : "desactivado"}`);
  else anunciar(`${campo.closest("fieldset").querySelector("legend").textContent}: ${etiqueta}`);
}

function aplicarPreset(clave) {
  const { nombre, ...valores } = PRESETS[clave];
  Object.assign(ajustes, AJUSTES_POR_DEFECTO, valores);
  guardarAjustes();
  aplicarAjustes();
  actualizarHistoria();
  anunciar(`Ajustes aplicados: ${nombre}`);
}

function reiniciarAjustes() {
  Object.assign(ajustes, AJUSTES_POR_DEFECTO);
  guardarAjustes();
  aplicarAjustes();
  actualizarHistoria();
  anunciar("Se restablecieron todos los ajustes de accesibilidad");
}

// Botones «Agrandar texto» y «Achicar texto» de cada página
function cambiarTexto(paso) {
  const nuevo = Math.min(5, Math.max(1, Number(ajustes.texto) + paso));
  if (String(nuevo) === ajustes.texto) {
    return anunciar(paso > 0 ? "El texto ya está en el tamaño máximo." : "El texto ya está en el tamaño mínimo.");
  }
  ajustes.texto = String(nuevo);
  guardarAjustes();
  aplicarAjustes();
  anunciar(`Tamaño del texto: ${NOMBRES_TEXTO[nuevo]}`);
}

// La regla de lectura sigue al dedo o al mouse
function moverRegla(y) {
  if (ajustes.regla) $("#regla").style.top = `${y - 28}px`;
}

/* ---------- Lectura en voz alta ----------
   Usa la voz del propio dispositivo. Lee la página bloque por bloque (título, párrafo, etc.)
   y resalta en pantalla lo que se está leyendo. */

const hayVoz = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
let lecturaVigente = 0; // cambia cada vez que se inicia o se detiene, para ignorar lecturas viejas
let bloqueResaltado = null;
let leyendo = false; // hay una lectura en curso (sonando o en pausa)
let pausada = false;
let bloquesLectura = []; // bloques de la lectura en curso
let indiceBloque = 0; // bloque que se está leyendo

const BLOQUES_LEIBLES = "h1, h2, h3, p, li, dt, dd, figcaption, a.ph";
const BLOQUES_EXCLUIDOS = ".barra-pagina, .crumb, form";

// Los motores de voz cortan los textos muy largos: se leen por tramos de unas pocas frases
function partirEnTramos(texto) {
  const frases = texto.match(/[^.!?]+[.!?]*\s*/g) || [];
  const tramos = [];
  let actual = "";
  for (const frase of frases) {
    if (actual && (actual + frase).length > 220) {
      tramos.push(actual);
      actual = "";
    }
    actual += frase;
  }
  if (actual) tramos.push(actual);
  return tramos;
}

// Se lee el elemento más externo de cada grupo, para no repetir un texto dentro de otro
function bloquesDePagina() {
  const candidatos = [...$("#main").querySelectorAll(BLOQUES_LEIBLES)].filter((el) => !el.closest(BLOQUES_EXCLUIDOS));
  return candidatos
    .filter((el) => !candidatos.some((otro) => otro !== el && otro.contains(el)))
    .map((el) => ({ el, tramos: partirEnTramos(el.textContent.replace(/\s+/g, " ").trim()) }))
    .filter((bloque) => bloque.tramos.length > 0);
}

function resaltarBloque(el) {
  quitarResaltado();
  bloqueResaltado = el;
  el.classList.add("leyendo");
  if (el.scrollIntoView && !ajustes.sinscroll) el.scrollIntoView({ block: "center" });
}

function quitarResaltado() {
  if (bloqueResaltado) bloqueResaltado.classList.remove("leyendo");
  bloqueResaltado = null;
}

function vozEspanola() {
  // localService=true es imprescindible para no depender de una voz descargada desde internet.
  const vocesLocales = speechSynthesis.getVoices().filter((voz) => voz.localService === true);
  return vocesLocales.find((voz) => /^es[-_]AR/i.test(voz.lang)) || vocesLocales.find((voz) => /^es/i.test(voz.lang)) || null;
}

function marcarLectura(activa) {
  leyendo = activa;
  if (!activa) pausada = false;
  document.querySelectorAll("[data-escuchar]").forEach((boton) => {
    if (boton.hasAttribute("data-corto")) boton.textContent = activa ? "Detener" : "Escuchar";
    else boton.textContent = activa ? "Detener lectura" : "Escuchar esta página";
  });
  document.querySelectorAll("[data-controles-lectura]").forEach((grupo) => { grupo.hidden = !activa; });
  const botonPausa = $("#lec-pausa");
  if (botonPausa) botonPausa.textContent = pausada ? "Continuar" : "Pausar";
  actualizarMedidasFijas();
}

function mostrarAviso(texto, id = "aviso-voz") {
  const aviso = document.getElementById(id);
  if (!aviso) return;
  aviso.textContent = texto;
  aviso.hidden = !texto;
}

function detenerLectura() {
  lecturaVigente += 1;
  if (hayVoz) speechSynthesis.cancel();
  quitarResaltado();
  marcarLectura(false);
  mostrarAviso("");
}

const AVISO_SIN_VOZ =
  "No hay una voz española instalada localmente en este dispositivo. Para mantener la presentación sin conexión, la lectura en voz alta no descarga voces ni usa servicios externos. Podés leer el texto o utilizar un lector de pantalla local.";
const AVISO_SIN_SOPORTE =
  "Este navegador no ofrece lectura en voz alta. Probá abrir el sitio directamente en Chrome, Safari o Firefox, o usá el lector de pantalla de tu dispositivo: TalkBack en Android o VoiceOver en iPhone.";

function iniciarLectura(desde = 0, reutilizar = false) {
  if (!vozEspanola()) {
    mostrarAviso(AVISO_SIN_VOZ);
    return;
  }
  const identificador = ++lecturaVigente;
  mostrarAviso("");
  if (!reutilizar) bloquesLectura = bloquesDePagina();
  pausada = false;
  marcarLectura(true);
  speechSynthesis.cancel();
  speechSynthesis.resume();
  // Algunos navegadores ignoran un speak() que llega justo después de cancel()
  setTimeout(() => hablar(identificador, desde), 150);
}

function hablar(identificador, desde) {
  if (identificador !== lecturaVigente) return;
  const pendientes = bloquesLectura.slice(desde);
  const total = pendientes.reduce((suma, bloque) => suma + bloque.tramos.length, 0);
  const voz = vozEspanola();
  let empezo = false;
  let contador = 0;

  const fallar = () => {
    if (identificador !== lecturaVigente) return;
    speechSynthesis.cancel();
    quitarResaltado();
    marcarLectura(false);
    mostrarAviso(AVISO_SIN_VOZ);
  };

  // Todos los tramos se encolan juntos: el navegador los lee uno tras otro
  pendientes.forEach((bloque, orden) => {
    bloque.tramos.forEach((tramo, indice) => {
      contador += 1;
      const esUltimo = contador === total;
      const habla = new SpeechSynthesisUtterance(tramo);
      habla.lang = voz ? voz.lang : "es-AR";
      habla.rate = VELOCIDADES[ajustes.velocidad];
      if (voz) habla.voice = voz;
      habla.onstart = () => {
        empezo = true;
        if (indice === 0 && identificador === lecturaVigente) {
          indiceBloque = desde + orden;
          resaltarBloque(bloque.el);
        }
      };
      habla.onend = () => {
        if (esUltimo && identificador === lecturaVigente) {
          quitarResaltado();
          marcarLectura(false);
        }
      };
      habla.onerror = (evento) => {
        if (evento.error !== "canceled" && evento.error !== "interrupted") fallar();
      };
      speechSynthesis.speak(habla);
    });
  });

  // Si en tres segundos no empezó a sonar, se avisa en vez de quedar en silencio
  setTimeout(() => { if (!empezo) fallar(); }, 3000);
}

// Pausar se resuelve cancelando la voz y retomando desde el mismo párrafo: funciona igual en todos los navegadores
function alternarPausa() {
  if (!leyendo) return;
  if (pausada) {
    anunciar("Lectura reanudada");
    iniciarLectura(indiceBloque, true);
  } else {
    lecturaVigente += 1;
    speechSynthesis.cancel();
    pausada = true;
    marcarLectura(true);
    anunciar("Lectura en pausa");
  }
}

function saltarBloque(paso) {
  if (!leyendo) return;
  const nuevo = Math.min(bloquesLectura.length - 1, Math.max(0, indiceBloque + paso));
  iniciarLectura(nuevo, true);
}

function alternarLectura() {
  if (!hayVoz) return mostrarAviso(AVISO_SIN_SOPORTE);
  if (leyendo) detenerLectura();
  else iniciarLectura();
}

/* ---------- Eventos ---------- */

addEventListener("hashchange", mostrarPagina);

$("#menu").addEventListener("click", () => {
  const abierto = $("#nav").classList.toggle("open");
  $("#menu").setAttribute("aria-expanded", String(abierto));
});

function irADivisor(valor) {
  $("#rng").value = valor;
  moverDivisor(valor);
}

// Botones con identificador fijo y la acción que disparan
const ACCIONES = {
  lbc: () => visor.close(),
  rst: reiniciarFiltros,
  volver,
  escuchar: alternarLectura,
  subir: () => window.scrollTo(0, 0),
  "anio-anterior": () => moverAnio(-1),
  "anio-siguiente": () => moverAnio(1),
  "lec-pausa": alternarPausa,
  "lec-detener": detenerLectura,
  "lec-anterior": () => saltarBloque(-1),
  "lec-siguiente": () => saltarBloque(1),
  "texto-mas": () => cambiarTexto(1),
  "texto-menos": () => cambiarTexto(-1),
  "preset-comoda": () => aplicarPreset("comoda"),
  "preset-maxima": () => aplicarPreset("maxima"),
  "abrir-acc": () => panel.showModal(),
  "abrir-acc-inicio": () => panel.showModal(),
  "inf-acc": () => panel.showModal(),
  "inf-volver": volver,
  "inf-escuchar": alternarLectura,
  "alternar-facil": alternarFacil,
  "acc-cerrar": () => panel.close(),
  "acc-reiniciar": reiniciarAjustes,
};

document.addEventListener("click", (evento) => {
  // Después de arrastrar la línea, el clic que sigue no debe elegir un año
  if (arrastre.movido && evento.target.closest("#pista")) {
    arrastre.movido = false;
    return;
  }
  const tab = evento.target.closest(".anio-tab");
  if (tab) return elegirAnio(Number(tab.dataset.anio), { avisar: true });

  // El enlace «Saltar al contenido» no debe cambiar la dirección de la página
  if (evento.target.closest(".skip")) {
    evento.preventDefault();
    return $("#main").focus();
  }

  // Al entrar a una ficha desde una lista, guardar el punto de retorno.
  // La búsqueda y el filtro viven en memoria; la posición y el foco se restauran al volver.
  const enlacePieza = evento.target.closest('a[href^="#/foto/"], a[href^="#/documento/"]');
  if (enlacePieza) {
    const ruta = location.hash || "#/";
    if (["#/archivo", "#/documentos", "#/colecciones"].includes(ruta)) {
      contextoDeArchivo = {
        ruta,
        href: enlacePieza.getAttribute("href"),
        id: enlacePieza.getAttribute("href").split("/").pop(),
        tipo: enlacePieza.getAttribute("href").startsWith("#/documento/") ? "documento" : "foto",
        scrollY: window.scrollY,
      };
    } else {
      contextoDeArchivo = null;
    }
  }

  const abrirLibroBoton = evento.target.closest("[data-libro-abrir]");
  if (abrirLibroBoton) return abrirLibro(0);
  const portadaLibroBoton = evento.target.closest("[data-libro-portada]");
  if (portadaLibroBoton) return cerrarLibro();
  const indiceLibroBoton = evento.target.closest("[data-libro-ir]");
  if (indiceLibroBoton) {
    const menu = indiceLibroBoton.closest(".libro-indice");
    if (menu) menu.open = false;
    return pasarPaginaLibro(Number(indiceLibroBoton.dataset.libroIr), 1, false);
  }
  if (evento.target.closest("[data-libro-anterior]")) return pasarPaginaLibro(estadoLibro.indice - 1, -1);
  if (evento.target.closest("[data-libro-siguiente]")) return pasarPaginaLibro(estadoLibro.indice + 1, 1);

  const abrir = evento.target.closest("[data-abrir]");
  if (abrir) return abrirVisor(abrir);

  const navegar = evento.target.closest("[data-visor-nav]");
  if (navegar && visor.open) return navegarVisor(Number(navegar.dataset.visorNav));

  const zoom = evento.target.closest("[data-zoom]");
  if (zoom) return ajustarZoom(nivelZoom + Number(zoom.dataset.zoom) * 0.5);
  if (evento.target.closest("[data-zoom-reset]")) return ajustarZoom(1);

  const divisor = evento.target.closest("[data-divisor]");
  if (divisor) return irADivisor(divisor.dataset.divisor);

  const boton = evento.target.closest("button");
  const accion = boton && ACCIONES[boton.id];
  if (accion) accion();
});

document.addEventListener("input", (evento) => {
  if (evento.target.id === "q") {
    filtro.texto = evento.target.value;
    actualizarResultados();
  } else if (evento.target.id === "rng") {
    moverDivisor(evento.target.value);
  }
});

document.addEventListener("change", (evento) => {
  const campo = evento.target;
  if (campo.id === "col") {
    filtro.coleccion = campo.value;
    actualizarResultados();
  } else if (campo.id === "ir-a-libro" && campo.value !== "") {
    pasarPaginaLibro(Number(campo.value), 1, false);
    campo.value = "";
  } else if (campo.dataset.destino && campo.value !== "") {
    const destino = document.getElementById(`${campo.dataset.destino}-${campo.value}`);
    if (destino) {
      destino.scrollIntoView();
      destino.focus();
    }
  } else if (campo.closest("#acc")) {
    cambiarAjuste(campo);
  }
});

document.addEventListener("pointerdown", (evento) => {
  arrastre.movido = false;
  const pista = evento.target.closest("#pista");
  if (!pista || evento.pointerType === "touch" || evento.button !== 0) return;
  Object.assign(arrastre, { activo: true, x: evento.clientX, izquierda: pista.scrollLeft });
});

document.addEventListener("pointermove", (evento) => {
  moverRegla(evento.clientY);
  const pista = $("#pista");
  if (!arrastre.activo || !pista) return;
  const desplazamiento = evento.clientX - arrastre.x;
  if (Math.abs(desplazamiento) > 5) {
    arrastre.movido = true;
    pista.classList.add("arrastrando");
  }
  if (arrastre.movido) pista.scrollLeft = arrastre.izquierda - desplazamiento;
});

function terminarArrastre() {
  arrastre.activo = false;
  const pista = $("#pista");
  if (pista) pista.classList.remove("arrastrando");
}
document.addEventListener("pointerup", terminarArrastre);
document.addEventListener("pointercancel", terminarArrastre);
document.addEventListener("touchmove", (evento) => moverRegla(evento.touches[0].clientY), { passive: true });

// Al abrir un video en lengua de señas se suman sus subtítulos (activados por defecto)
document.addEventListener("toggle", (evento) => {
  const detalle = evento.target;
  if (!detalle.matches || !detalle.matches("details.lsa") || !detalle.open) return;
  const video = detalle.querySelector("video[data-subtitulos]");
  if (!video || video.querySelector("track")) return;
  const pista = document.createElement("track");
  Object.assign(pista, { kind: "captions", srclang: "es", label: "Español", src: video.dataset.subtitulos, default: true });
  video.append(pista);
}, true);

// Años de la línea: flechas, Inicio y Fin (patrón de pestañas)
document.addEventListener("keydown", (evento) => {
  if (!evento.target.closest(".anio-tab")) return;
  const destinos = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
  if (evento.key in destinos) moverAnio(destinos[evento.key], { enfocar: true });
  else if (evento.key === "Home") elegirAnio(LINEA.anios[0], { enfocar: true, avisar: true });
  else if (evento.key === "End") elegirAnio(LINEA.anios[LINEA.anios.length - 1], { enfocar: true, avisar: true });
  else return;
  evento.preventDefault();
});

// El libro admite avance/retroceso con flechas, sin interferir con campos ni controles de formulario.
document.addEventListener("keydown", (evento) => {
  if (!estadoLibro.abierto || !$(".libro-doble")) return;
  if (evento.altKey || evento.ctrlKey || evento.metaKey || evento.target.matches("input, textarea, select, [contenteditable='true']")) return;
  if (!["ArrowLeft", "ArrowRight"].includes(evento.key)) return;
  if (evento.target.closest("a, button")) return;
  evento.preventDefault();
  pasarPaginaLibro(estadoLibro.indice + (evento.key === "ArrowRight" ? 1 : -1), evento.key === "ArrowRight" ? 1 : -1);
});

// Gesto horizontal sobre el papel; se excluyen enlaces y botones para preservar su uso táctil.
let gestoLibro = null;
document.addEventListener("pointerdown", (evento) => {
  if (!evento.target.closest(".libro-doble") || evento.target.closest("a, button, input, select")) return;
  if (evento.pointerType === "mouse" && evento.button !== 0) return;
  gestoLibro = { x: evento.clientX, y: evento.clientY };
});
document.addEventListener("pointerup", (evento) => {
  if (!gestoLibro) return;
  const dx = evento.clientX - gestoLibro.x;
  const dy = evento.clientY - gestoLibro.y;
  gestoLibro = null;
  if (Math.abs(dx) < 58 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
  pasarPaginaLibro(estadoLibro.indice + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
});
document.addEventListener("pointercancel", () => { gestoLibro = null; });

// Escape cierra el menú; las flechas recorren piezas sin interferir con controles de formulario.
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && $("#nav").classList.contains("open")) {
    cerrarMenu();
    $("#menu").focus();
    return;
  }
  if (!visor.open || !["ArrowLeft", "ArrowRight"].includes(evento.key)) return;
  const objetivo = evento.target;
  if (objetivo.matches("input, textarea, select, [contenteditable='true']")) return;
  evento.preventDefault();
  navegarVisor(evento.key === "ArrowRight" ? 1 : -1);
});

document.addEventListener("submit", (evento) => evento.preventDefault());

// Al cerrar el visor, la ficha visible queda sincronizada con la última pieza recorrida.
visor.addEventListener("close", () => {
  const pieza = visorLista[indiceVisor];
  const cambio = pieza && pieza.id !== idInicialVisor;
  if (cambio) {
    const tipo = FOTOS.some((foto) => foto.id === pieza.id) ? "foto" : "documento";
    if (contextoDeArchivo) {
      contextoDeArchivo.id = pieza.id;
      contextoDeArchivo.tipo = tipo;
      contextoDeArchivo.href = `#/${tipo}/${pieza.id}`;
    }
    location.hash = `#/${tipo}/${pieza.id}`;
  } else if (botonOrigen && document.contains(botonOrigen)) {
    botonOrigen.focus();
  }
  visorLista = [];
  indiceVisor = 0;
  idInicialVisor = null;
});

// Al cerrar el panel de accesibilidad, el foco vuelve a su botón
panel.addEventListener("close", () => $("#abrir-acc").focus());

if (window.ResizeObserver) {
  const observador = new ResizeObserver(actualizarMedidasFijas);
  observador.observe($("header.site"));
  observador.observe($("#barra-inferior"));
}
addEventListener("resize", actualizarMedidasFijas);

cargarAjustes();
aplicarAjustes();
mostrarPagina();
