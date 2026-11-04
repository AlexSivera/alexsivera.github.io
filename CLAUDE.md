# CLAUDE.md

Web personal y portfolio de **Alex Sivera** (diseño y desarrollo web para negocios, Dénia). Sitio estático HTML/CSS/JS vanilla, **sin build ni dependencias en runtime**. Solo en español.

Antes de tocar copy o diseño, lee `docs/positioning.md` (qué se puede afirmar y qué no) y `docs/design-direction.md` (concepto «Muestrario», revisión 5 del 03/11/2026; referencias en `docs/design-references.md`). `docs/qa-report.md` lista lo pendiente.

## Comandos

```bash
npm run dev      # http://localhost:4180 (scripts/serve.mjs, sin caché, bloquea _src/docs/scripts)
npm run check    # enlaces, anclas, ids, alt, width/height, un h1, aria, JSON-LD
npm run images   # regenera assets/img/ desde _src/img/ (devDependency sharp)
npm run proyectos  # reescribe rotor, muestrario, índice y láminas desde scripts/proyectos.mjs
node scripts/set-domain.mjs https://dominio.es   # al publicar: URLs absolutas + sitemap + robots
```

QA visual con Playwright contra `npm run dev` a 1440, 768 y 390 px.

## Arquitectura

- Varias páginas (ver `docs/architecture.md`): `index.html` (portada con rotor + muestrario de 15 webs), `proyectos/` (índice + una lámina de color por web + apps propias), `proyectos/<slug>/` (un caso por proyecto, misma estructura), `como-trabajo/`, `sobre-mi/`, `contacto/` (formulario + preguntas), `privacidad/` y `404.html`. Cabecera, menú (`<dialog>`) y pie están **duplicados a mano** en cada página: un cambio ahí va en todas. `404.html` usa rutas absolutas; el resto, relativas.
- Publicada en GitHub Pages (repo `AlexSivera/alexsivera.github.io`, rama `main`): `https://alexsivera.github.io/`. Publicar = commit + push.
- **Las 15 webs viven en `scripts/proyectos.mjs`** (nombre, tipo, lugar, color `c` y su texto `t` con contraste AA, concepto, idea, colores, tipos, URL de la demo y caso). `npm run proyectos` reescribe el HTML entre las marcas `<!-- generado:… -->` de `index.html` (rotor, muestrario) y `proyectos/index.html` (índice, láminas): no editar a mano dentro de esas marcas. Para añadir una web: capturas en `_src/img/<id>-escritorio.png` (1440×900 a 2×) y `<id>-movil.png` (390×844 a 3×), añadir `<id>` a `scripts/images.mjs`, `npm run images`, ficha en `proyectos.mjs` sacada de su `docs/design-direction.md`, `npm run proyectos`. Si cambia el número de webs, cambiar también «Quince/15» en los textos (portada, proyectos, metas, imagen social). La muestra «¿El tuyo?» completa la última fila de 4 columnas y se oculta en 3: revisar su CSS si cambia el número.
- Rotor de portada: `[data-rotor]`; las palabras se apilan en una celda (`.rotor-palabra`, `data-p` = índice de pantalla) y `main.js` alterna palabra, pantalla y `--c/--t` del campo cada 2,8 s, con botón de pausa; con `prefers-reduced-motion` o sin JS se queda en «negocio».
- `assets/css/styles.css`: una hoja, tokens en `:root`, clases en español (`rotor`, `muestra`, `lamina`, `metodo`, `nota`, `trazo`, `anotada`, `marca`, `hoja`, `carta`, `hueco`). En los casos, la portada anotada va sobre el color del negocio (`.caso-portada-fondo` con `--c/--t`).
- Estructura texto + margen: un `.par` agrupa un bloque y su `.nota`; a ≥70em la nota pasa a la columna de margen.
- Capturas anotadas: `.anotada[data-anotada]` > `.anotada-marco` > `.anotada-img` con `.marca[data-n]` (`--x/--y`, % de la imagen), un `svg.rodeos` con un círculo a lápiz `g[data-n]` por decisión y `.decisiones li[data-n]`. `main.js` activa marcador, decisión y rodeo a la vez; en móvil la captura se desliza y se centra en el rodeo elegido. Los rodeos y las posiciones de los marcadores se generaron con un script a partir de cajas medidas sobre cada captura: si cambia una captura, hay que volver a medirlas. En cada caso, la captura de portada anotada va en la cabecera.
- `manifest.webmanifest` + `assets/icons/` (generados desde `favicon.svg` al final de `scripts/images.mjs`). Sin service worker a propósito: en GitHub Pages serviría versiones viejas.
- `assets/js/main.js` (IIFE): no crea elementos, solo añade clases; el CSS solo oculta o anima si `<html>` tiene `.js`, así que la web funciona sin JS.
- Formulario-frase (`contacto/`): Web3Forms con la clave pública en `data-web3forms` y campo trampa `botcheck`; sin clave o sin JS, `mailto:` redactado. Nunca simular envíos; para probar, interceptar la petición en Playwright en vez de enviar.
- SEO: URLs absolutas con `https://alexsivera.github.io` (puestas con `set-domain.mjs`). Si cambia el dominio, volver a ejecutarlo.
- `docs/`, `_src/` y `.claude/` están en `.gitignore`: no se publican.

## Reglas del proyecto

- **No inventar**: clientes, testimonios, cifras, años de experiencia, precios, plazos. Seriart es el único encargo real; las otras 14 webs (El Pegolí, Fisioterapia Dénia, Beekery y 11 demos de octubre) son estudios propios sin encargo. Lo que dice cada ficha sale del `docs/design-direction.md` de su proyecto.
- **Sin etiquetas de estado** (decisión de Alex, 30/09/2026): no se muestran chips «Propuesta / Encargo real / Producto propio» ni frases del tipo «no son encargos» o «sin encargo», porque restan. Pero **nunca se afirma ni se insinúa que un estudio fue un encargo** (nada de «cliente», «me encargaron», resultados…). En la cabecera de cada caso de un negocio real, y al pie del muestrario y del índice de proyectos, se mantiene una sola línea discreta, `.aviso`: «Estudio de rediseño independiente, sin relación comercial con…». Cuando haya encargos reales, se podrán destacar como tales.
- Apps: sección «Aplicaciones». La de entrenamiento va sin el nombre Machoke ni el personaje (marca de Nintendo). LaCuenta solo aparece con su pantalla de acceso, porque sus datos son reales y privados.
- **Imágenes**: solo capturas propias de los proyectos (Playwright, 2× escritorio / 3× móvil). Desde el 03/11/2026 (decisión de Alex) las capturas de las demos se enseñan tal cual, aunque incluyan fotos de los negocios o de stock, con la línea de aviso «las marcas y las fotos pertenecen a cada negocio». Créditos CC visibles en el caso El Pegolí. Duplicados: solo una versión por negocio (Basilico = `basilico-tavernetta`, GULA = `gula-denia`). Silvia Perruqueria (Beniarbeig) no se enseña, por decisión de Alex (04/11/2026).
- Paleta papel/tinta/azul lápiz; el resto de color lo pone cada negocio (muestras, láminas, portadas de caso). Sin degradados decorativos ni sombras difusas. El azul lápiz es para notas, trazos, enlaces y la hoja de contacto; la banda de método va en tinta.
- Tuteo peninsular. Copy concreto y en primera persona.
- Mantener AA de contraste, foco visible, `prefers-reduced-motion` y objetivos táctiles ≥ 38 px.
