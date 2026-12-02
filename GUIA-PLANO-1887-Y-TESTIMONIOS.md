# Dónde buscar el plano de 1887 y cómo reunir testimonios

## 1. El plano del pueblo de 1887
Tu archivo dice que en 1887 se dibujó el plano del pueblo (168 hectáreas, con la estación y la escuela marcadas). No sé si existe una copia digital; estas son **pistas, no garantías**. Conviene preguntar por «plano del pueblo de Capitán Sarmiento, 1887», aclarando que entonces pertenecía al **partido de Arrecifes**.

1. **Archivo Histórico de la Dirección de Geodesia (ARBA, La Plata).** Guarda los planos y mensuras antiguos de la provincia y tiene un «Catálogo General de Mensuras». Se consulta a través de ARBA (Catastro y Geodesia); empezá por su página de contacto: https://web.arba.gov.ar/contacto
2. **Registro de la Propiedad Inmueble y Consejo Profesional de Agrimensura de la Provincia de Buenos Aires.** Según una nota periodística, digitalizaron más de 110.000 planos de **1882 a 1946**, un período que incluye 1887. Preguntá si podés consultar la colección y cómo pedir una copia.
3. **Archivo Histórico de la Provincia de Buenos Aires «Ricardo Levene» (La Plata).** Conserva documentación sobre tierras y pueblos bonaerenses.
4. **Lugares de tu zona:** la Municipalidad de Capitán Sarmiento (Archivo, Obras Públicas o Catastro), la Biblioteca Popular, el museo o archivo local, las escribanías antiguas y el Registro Civil.
5. **Quienes escribieron la historia local:** los autores de las obras que usaste para el archivo suelen saber en qué repositorio vieron el plano.

Cuando lo consigas: una foto o escaneo nítido (JPG, ancho mayor a 2000 px). Con eso lo convierto en un mapa interactivo con los lugares bien ubicados. Anotá siempre **dónde y cuándo** lo obtuviste y a quién pertenece, para ponerlo en los créditos.

## 2. Testimonios de vecinos
La sala «Voces del pueblo» aparece sola cuando cargues testimonios en `js/testimonios.js` (instrucciones en `testimonios-LEEME.md`).

### Antes de empezar
- **Permiso por escrito** de cada persona para publicar su nombre y su recuerdo. Texto sugerido: «Autorizo la publicación de mi testimonio y de mi nombre en el museo digital de Capitán Sarmiento. Entiendo que será público en internet.» (fecha y firma).
- Si es una persona menor de edad, el permiso lo da su madre, padre o tutor.
- Preguntá si prefiere aparecer solo con el nombre de pila o de forma anónima.

### Preguntas para una charla de 15 a 20 minutos
1. ¿Cómo se llama y en qué año nació? ¿Siempre vivió en Capitán Sarmiento?
2. ¿Cuál es el recuerdo más antiguo que tiene del pueblo?
3. ¿Cómo eran la estación y los trenes cuando era joven? ¿Los usaba?
4. ¿Qué lugares ya no existen y cuáles recuerda con cariño (comercios, plazas, clubes)?
5. ¿De dónde vinieron sus abuelos o su familia? ¿Qué costumbres trajeron?
6. ¿Cómo eran las fiestas y los encuentros del pueblo?
7. ¿Qué recuerda del Día de la Bandera Bonaerense o de los festejos del pueblo?
8. ¿Qué le gustaría que los chicos de hoy supieran de la historia del pueblo?
9. ¿Tiene alguna foto, carta o documento que quiera compartir?

### Cómo registrarlo
- Grabá la charla con el celular (con permiso) y transcribí **con las palabras de la persona**, sin «mejorarlas»; corregí solo errores de tipeo.
- Elegí uno o dos fragmentos cortos (3 a 6 renglones) por persona para la web.
- Anotá nombre, año de nacimiento aproximado y relación con el pueblo.
- Guardá las grabaciones y los permisos firmados fuera del repositorio público.

### Cómo cargarlo
En `js/testimonios.js`, un renglón por persona:
`{nombre:'Nombre y apellido', detalle:'Vecina · nació en 1948', texto:'El recuerdo, con sus palabras.'},`
