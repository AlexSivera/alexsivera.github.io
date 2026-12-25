// Datos de las webs para negocios y generador de los bloques que las enseñan.
// Uso: npm run proyectos
//
// Escribe el HTML entre las marcas <!-- generado:NOMBRE --> … <!-- /generado:NOMBRE -->:
//   index.html            rotor (portada) y muestrario
//   proyectos/index.html  índice y láminas
// Para añadir una web: captura en _src/img/<id>-escritorio.png (1440×900 a 2×) y <id>-movil.png
// (390×844 a 3×), añádela a scripts/images.mjs, ejecuta `npm run images` y añade aquí su ficha.
//
// Todo lo que dicen las fichas sale del docs/design-direction.md de cada proyecto. No inventar.
import { readFile, writeFile } from 'node:fs/promises';

const DEMO = 'https://alexsivera.github.io/';

// c: color de la muestra (sale del negocio); t: color del texto encima (contraste AA comprobado).
// Orden: el del muestrario, para que no se toquen dos colores parecidos (3 columnas en escritorio, 2 en móvil).
// Son 6 a propósito: solo las mejores. Antes de añadir otra, quitar una.
export const proyectos = [
  {
    id: 'bergante', nombre: 'Bergante', tipo: 'Hamburguesería', lugar: 'Carrer Joan Gil, Ondara', corto: 'Hamburguesería · Ondara',
    c: '#D9262C', t: '#FFFFFF', concepto: 'Acero y sinvergüenza',
    idea: 'Su cocina a las nueve de la noche: acero, luz dura y sus propias fotos de producto, sin una sola de stock. El nombre pasa por detrás del pan, la burger del mes llega como una comanda de cocina y la Döner B se monta capa a capa mientras bajas.',
    colores: [['#0E0E0F', 'acero'], ['#F1EADF', 'crema de la carta'], ['#D9262C', 'rojo Bergante'], ['#BFBCC2', 'gris de estudio']],
    tipos: 'Big Shoulders Display, Archivo e IBM Plex Mono', web: 'bergante-burger-ondara/', h: 750,
    altMovil: 'Portada móvil de Bergante: «bergante, persona pícara o sinvergüenza», el nombre gigante por detrás de una hamburguesa con queso fundido y el botón rojo para reservar mesa.',
    altEscritorio: 'Portada de escritorio de Bergante: BERGANTE en letras gigantes color crema que pasan por detrás del pan de una hamburguesa con queso y bacon, sobre fondo oscuro, con los botones de reservar mesa y ver la carta.',
  },
  {
    id: 'beekery', nombre: 'Beekery', tipo: 'Obrador de pan y pastelería', lugar: 'Dénia', corto: 'Obrador de pan · Dénia',
    c: '#E3BC6C', t: '#17110D', concepto: 'La noche del horno y el papel kraft',
    idea: 'Su hogaza real, convertida en un disco con un anillo de texto que gira: masa madre, trigo de la Marina Alta, desde 2019. Debajo, el pan que sale hoy, la vitrina sobre papel kraft, palabras de su historia que cruzan la página y sus dos obradores, cada uno con su horario y si está abierto ahora.',
    colores: [['#17110D', 'noche del horno'], ['#CDB991', 'kraft'], ['#E3BC6C', 'oro'], ['#3D7488', 'azul Beekery']],
    tipos: 'Bodoni Moda, Mrs Saint Delafield y Hanken Grotesk', web: 'beekery/', h: 750,
    altMovil: 'Portada móvil de Beekery: «obrador» manuscrito sobre BEEKERY en versales, «Pan de masa madre en Dénia, desde 2019», botones para ver qué sale hoy y encargar una tarta, y la barra con llamar, WhatsApp y cómo llegar.',
    altEscritorio: 'Portada de escritorio de Beekery: fondo oscuro y cálido, BEEKERY en versales blancas junto a una hogaza sobre una pala de madera, un sello circular que gira y una etiqueta con los panes de hoy.',
  },
  {
    id: 'boreal', nombre: 'Boreal', tipo: 'Floristería', lugar: 'Dénia', corto: 'Floristería · Dénia',
    c: '#8E9E86', t: '#121611', concepto: 'Ramos para hoy, bodas para siempre',
    idea: 'Dos encargos con la misma firma: el ramo de hoy y la boda entera. A mitad de página la web cambia de escala, del claro de la tienda al cálido de las velas, y la portada recorta la fachada real en arco, como su puerta de buganvilla.',
    colores: [['#F2ECE1', 'papel'], ['#8E9E86', 'salvia de la fachada'], ['#A8285E', 'buganvilla'], ['#121611', 'noche de bodas']],
    tipos: 'Instrument Serif, Instrument Sans y DM Mono', web: 'floristeria-boreal-denia/', h: 750,
    altMovil: 'Portada móvil de Boreal: la fachada de la floristería con buganvilla, el titular «Ramos para hoy, bodas para siempre» y el botón para encargar un ramo.',
    altEscritorio: 'Portada de escritorio de Boreal: la fachada real recortada en arco, «Ramos para hoy,» a la izquierda y «bodas para siempre.» a la derecha.',
  },
  {
    id: 'pizza', nombre: 'Pizza del Barrio', tipo: 'Pizza napolitana para llevar', lugar: 'Saladar, Dénia', corto: 'Pizzería · Dénia',
    c: '#120D0A', t: '#FFFFFF', concepto: 'Del horno a la caja',
    idea: 'Son sus palabras: napolitana para llevar. Mientras bajas, una caja de cartón construida en CSS recibe la pizza, se cierra y se imprime con su dirección. Termina donde tiene que terminar: en llamar para encargar.',
    colores: [['#120D0A', 'noche del horno'], ['#FFC86A', 'llama'], ['#C79D66', 'caja de cartón'], ['#1E3A26', 'carteles']],
    tipos: 'Big Shoulders Display, Onest y Permanent Marker', web: 'pizza-del-barrio-denia/', h: 750,
    altMovil: 'Portada móvil de Pizza del Barrio: titular «Napolitana para llevar» sobre la llama del horno, un cartel con la hora de apertura y botones de llamar y WhatsApp.',
    altEscritorio: 'Portada de escritorio de Pizza del Barrio: una pizza junto a la llama del horno, titular enorme «Napolitana para llevar» y un cartel colgado con la hora a la que se enciende el horno.',
  },
  {
    id: 'basilico', nombre: 'Basilico', tipo: 'Tavernetta italovalenciana', lugar: 'Beniarbeig', corto: 'Restaurante italiano · Beniarbeig',
    c: '#1F3F8E', t: '#FFFFFF', concepto: 'Plato azul, mano italiana',
    idea: 'La pasta llega en platos de cerámica azul y blanca, de los de cualquier casa valenciana. Cada foto va enmarcada en ese borde de cobalto, y la carta explica la pasta como lo que es: pasta más salsa, con un selector.',
    colores: [['#F4EEE2', 'cal'], ['#1F3F8E', 'cobalto'], ['#2E5A28', 'albahaca'], ['#B83A20', 'pomodoro']],
    tipos: 'Young Serif y Newsreader', web: 'basilico-tavernetta/', h: 750,
    altMovil: 'Portada móvil de Basilico: platos de pasta y pizza en vajilla azul y blanca alrededor del nombre y un botón verde para reservar mesa.',
    altEscritorio: 'Portada de escritorio de Basilico: «Basilico, Tavernetta italovalenciana» rodeado de platos en cerámica azul y blanca vistos desde arriba.',
  },
  {
    id: 'cristina', nombre: 'Cristina Alexandre', tipo: 'Peluquería', lugar: 'Calle Quevedo, Dénia', corto: 'Peluquería · Dénia',
    c: '#2C3B3D', t: '#FFFFFF', concepto: 'Luz que respeta quién eres',
    idea: 'El salón está hecho de espejos en arco con luz cálida detrás, y su trabajo estrella es iluminar el pelo. La web es una sala en penumbra donde cada antes y después aparece dentro de un arco que se enciende.',
    colores: [['#15171A', 'techo negro'], ['#2C3B3D', 'pared petróleo'], ['#F2C27B', 'luz de los espejos'], ['#C39A6B', 'roble']],
    tipos: 'Newsreader y Albert Sans', web: 'cristina-alexandre-peluqueria-denia/', h: 750,
    altMovil: 'Portada móvil de Cristina Alexandre: el salón dentro de un arco con luz cálida, el titular «Iluminar sin perder tu esencia» y el botón para pedir cita por WhatsApp.',
    altEscritorio: 'Portada de escritorio de Cristina Alexandre: fondo oscuro, titular en serif con «tu esencia» en cursiva ámbar y el salón dentro de un arco iluminado.',
  },
];

// Palabras del rotor de la portada, cada una con su web. «negocio» va primero y sin JS se queda.
const rotor = [
  ['panadería', 'beekery'], ['hamburguesería', 'bergante'], ['pizzería', 'pizza'],
  ['floristería', 'boreal'], ['restaurante', 'basilico'], ['peluquería', 'cristina'],
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const imgs = (p) => p.img || { movil: `${p.id}-movil`, escritorio: `${p.id}-escritorio` };
const dos = (n) => String(n).padStart(2, '0');

function picture(base, ruta, tipo, { sizes, alt = '', h, carga = 'lazy', prioridad = false }) {
  const anchos = tipo === 'movil' ? [360, 720] : [720, 1200, 1800];
  const set = (ext) => anchos.map((w) => `${ruta}${base}-${w}.${ext} ${w}w`).join(', ');
  const [w, alto] = tipo === 'movil' ? [360, 779] : [1200, h];
  const fallback = `${ruta}${base}-${tipo === 'movil' ? 360 : 1200}.jpg`;
  const extra = prioridad ? ' fetchpriority="high"' : ` loading="${carga}" decoding="async"`;
  return `<picture>
              <source type="image/avif" srcset="${set('avif')}" sizes="${sizes}">
              <source type="image/webp" srcset="${set('webp')}" sizes="${sizes}">
              <img src="${fallback}" srcset="${set('jpg')}" sizes="${sizes}" width="${w}" height="${alto}"${extra} alt="${esc(alt)}">
            </picture>`;
}

const porId = Object.fromEntries(proyectos.map((p) => [p.id, p]));
const enlaceInicio = (p) => (p.caso ? `proyectos/${p.caso}` : `proyectos/#${p.id}`);

function htmlRotor() {
  const pantallas = rotor.map(([, id]) => porId[id]).filter((p, i, a) => a.indexOf(p) === i);
  const palabras = [`<span class="rotor-palabra activa" data-p="0"><span class="chip">negocio</span>,</span>`]
    .concat(rotor.map(([palabra, id]) => {
      const p = porId[id];
      return `<span class="rotor-palabra" data-p="${pantallas.indexOf(p)}" aria-hidden="true" style="--c:${p.c};--t:${p.t}"><span class="chip">${palabra}</span>,</span>`;
    }));
  const lis = pantallas.map((p, i) => `
          <li class="rotor-pantalla${i === 0 ? ' activa' : ''}" data-c="${p.c}" data-t="${p.t}">
            <a class="rotor-enlace" href="${enlaceInicio(p)}">
              <span class="pantalla">
            ${picture(imgs(p).movil, 'assets/img/', 'movil', { sizes: '(min-width: 60em) 19rem, 64vw', alt: p.altMovil, prioridad: i === 0, carga: 'lazy' })}
              </span>
              <span class="rotor-pie"><b>${esc(p.nombre)}</b> ${esc(p.corto)}</span>
            </a>
          </li>`).join('');
  return {
    palabras: `<span class="rotor-palabras">${palabras.join('')}</span>`,
    campo: `<div class="rotor-campo" style="--c:${pantallas[0].c};--t:${pantallas[0].t}">
        <ul class="rotor-pantallas" aria-label="Algunas webs, vistas en el móvil">${lis}
        </ul>
        <p class="rotor-control">
          <button class="rotor-pausa" type="button" data-rotor-pausa aria-pressed="false">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path class="i-pausa" d="M4.5 3v10M11.5 3v10"/><path class="i-play" d="M5 3l8 5-8 5z"/></svg>
            <span data-rotor-texto>Pausar</span>
          </button>
          <span class="rotor-cuenta" aria-hidden="true"><span data-rotor-n>01</span> / ${dos(pantallas.length)}</span>
        </p>
      </div>`,
  };
}

function htmlMuestrario() {
  const lis = proyectos.map((p) => `
          <li class="muestra" style="--c:${p.c}">
            <a href="${enlaceInicio(p)}">
              <span class="muestra-campo">
                <span class="muestra-pantalla">
            ${picture(imgs(p).movil, 'assets/img/', 'movil', { sizes: '(min-width: 60em) 14vw, 30vw' })}
                </span>
              </span>
              <span class="muestra-pie">
                <b>${esc(p.nombre)}</b>
                <span>${esc(p.corto)}</span>
              </span>
            </a>
          </li>`).join('');
  return `<ul class="muestrario-pared">${lis}
        </ul>`;
}

function htmlIndice() {
  const lis = proyectos.map((p, i) => `
          <li><a href="#${p.id}"><span class="indice-n">${dos(i + 1)}</span><i style="--c:${p.c}"></i><b>${esc(p.nombre)}</b><span class="indice-tipo">${esc(p.tipo)}</span><span class="indice-lugar">${esc(p.lugar)}</span></a></li>`).join('');
  return `<ol class="indice">${lis}
        </ol>`;
}

function htmlLaminas() {
  return proyectos.map((p, i) => {
    const im = imgs(p);
    const acciones = [];
    if (p.web) acciones.push(`<a class="boton-proyecto" href="${DEMO}${p.web}" target="_blank" rel="noopener">Ver la web <span aria-hidden="true">↗</span><span class="sr"> (se abre en otra pestaña)</span></a>`);
    if (p.caso) acciones.push(`<a class="enlace-proyecto" href="${p.caso}">Cómo la pensé <span class="flecha" aria-hidden="true">→</span></a>`);
    const colores = p.colores.map(([hex, nombre]) => `<li><i style="--m:${hex}"></i>${esc(nombre)}</li>`).join('');
    return `
      <article class="lamina" id="${p.id}" style="--c:${p.c};--t:${p.t}" aria-labelledby="t-${p.id}">
        <div class="envoltura lamina-in">
          <div class="lamina-texto">
            <p class="lamina-num">${dos(i + 1)} <span>/ ${dos(proyectos.length)}</span></p>
            <h2 class="lamina-titulo" id="t-${p.id}">${esc(p.nombre)}</h2>
            <p class="lamina-tipo">${esc(p.tipo)} · ${esc(p.lugar)}</p>
            <p class="lamina-concepto">«${esc(p.concepto)}»</p>
            <p class="lamina-idea">${esc(p.idea)}</p>
            <ul class="lamina-colores" aria-label="Colores de la web y de dónde salen">${colores}</ul>
            <p class="lamina-tipos">${esc(p.tipos)}</p>
            <p class="lamina-acciones">${acciones.join('\n              ')}</p>
          </div>
          <div class="lamina-imgs">
            <figure class="lamina-escritorio">
            ${picture(im.escritorio, '../assets/img/', 'escritorio', { sizes: '(min-width: 62em) 54vw, 92vw', alt: p.altEscritorio, h: p.h })}
            </figure>
            <figure class="lamina-movil pantalla">
            ${picture(im.movil, '../assets/img/', 'movil', { sizes: '(min-width: 62em) 13vw, 34vw', alt: p.altMovil })}
            </figure>
          </div>
        </div>
      </article>`;
  }).join('\n');
}

async function reemplazar(archivo, bloques) {
  let html = await readFile(archivo, 'utf8');
  for (const [nombre, contenido] of Object.entries(bloques)) {
    const re = new RegExp(`(<!-- generado:${nombre} -->)[\\s\\S]*?(<!-- /generado:${nombre} -->)`);
    if (!re.test(html)) throw new Error(`Falta la marca generado:${nombre} en ${archivo}`);
    html = html.replace(re, `$1${contenido}$2`);
  }
  await writeFile(archivo, html);
  console.log(`${archivo}: ${Object.keys(bloques).join(', ')}`);
}

const r = htmlRotor();
await reemplazar('index.html', { 'rotor-palabras': r.palabras, 'rotor-campo': '\n      ' + r.campo + '\n      ', muestrario: '\n        ' + htmlMuestrario() + '\n        ' });
await reemplazar('proyectos/index.html', { indice: '\n        ' + htmlIndice() + '\n        ', laminas: htmlLaminas() + '\n      ' });
