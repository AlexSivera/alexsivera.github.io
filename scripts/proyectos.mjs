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
// Orden: el del muestrario, para que no se toquen dos colores parecidos (4 columnas en escritorio, 2 en móvil).
export const proyectos = [
  {
    id: 'bernies', nombre: "Bernie's", tipo: 'Heladería artesanal', lugar: 'Marqués de Campo, Dénia', corto: 'Heladería · Dénia',
    c: '#FFC61A', t: '#221A14', concepto: 'Happy, hecho aquí',
    idea: 'La fachada amarilla hecha portada y la vitrina como interfaz: sabores reales, filtros y un selector para montar tu combinación y compartirla por WhatsApp. No es un pedido y no lo finge.',
    colores: [['#FFC61A', 'fachada'], ['#FFF6E2', 'nata'], ['#221A14', 'chocolate'], ['#283034', 'pizarra del neón']],
    tipos: 'Fraunces, Figtree y Yesteryear', web: 'bernies-helado-denia/', h: 750,
    altMovil: "Portada móvil de Bernie's: el rótulo amarillo con el nombre en letra de neón, la foto del interior en la puerta, un cucurucho con bolas y el botón «Cómo llegar».",
    altEscritorio: "Portada de escritorio de Bernie's: la fachada amarilla con el rótulo, el escaparate oscuro con los productos en vinilo, la puerta con la vitrina real y un cucurucho gigante.",
  },
  {
    id: 'sacristia', nombre: 'La Sacristía', tipo: 'Coctelería y café de arte', lugar: 'Dénia', corto: 'Coctelería · Dénia',
    c: '#7A1526', t: '#FFFFFF', concepto: 'Retablo',
    idea: 'El local es el producto: un antiguo garaje convertido en museo barroco por restauradores. La web se compone como un retablo y un catálogo de museo, con cartelas numeradas, y un solo color de fuera: el turquesa del Agua de Dénia.',
    colores: [['#0E0B0D', 'penumbra'], ['#7A1526', 'terciopelo'], ['#C9A55C', 'oro'], ['#2FD0BD', 'Agua de Dénia']],
    tipos: 'Bodoni Moda y Jost', web: 'la-sacristia-denia/', h: 750,
    altMovil: 'Portada móvil de La Sacristía: la barra con sus soles dorados en penumbra, el cartel de «Reservado» y el nombre grabado en oro.',
    altEscritorio: 'Portada de escritorio de La Sacristía: la contrabarra barroca con soles dorados y, debajo, el frontal del mostrador con el nombre en pan de oro.',
  },
  {
    id: 'seriart', nombre: 'Seriart', tipo: 'Rotulación, vinilo y serigrafía', lugar: 'Dénia', corto: 'Taller de rotulación · Dénia',
    c: '#2B98D8', t: '#0B141C', concepto: 'El taller, en movimiento',
    idea: 'Un taller que termina trabajos nuevos cada semana necesitaba una web que pudiera actualizar él mismo. La edita desde un panel sencillo y se publica sola, con el vídeo del propio taller en portada.',
    colores: [['#0B141C', 'vinilo negro'], ['#2B98D8', 'azul del logotipo'], ['#F2F5F7', 'taller']],
    tipos: 'Barlow Semi Condensed y Barlow', web: 'seriart/', caso: 'seriart/',
    img: { movil: 'seriart-mobile', escritorio: 'seriart-hero' }, h: 758,
    altMovil: 'Portada móvil de Seriart: vídeo del taller rotulando una furgoneta y el botón para pedir presupuesto.',
    altEscritorio: 'Portada de escritorio de Seriart: titular «Rotulación y vinilo profesional en Dénia» sobre el vídeo del taller rotulando una furgoneta.',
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
    id: 'harythai', nombre: 'Hary Thai', tipo: 'Masaje tailandés', lugar: 'Barrio del puerto, Dénia', corto: 'Masaje tailandés · Dénia',
    c: '#3A1525', t: '#FFFFFF', concepto: 'Detrás de la cortina',
    idea: 'De una calle normal a cabinas separadas por cortinas de seda berenjena. La web hace el mismo camino, de la calle a la reserva, con el color del loto de su logotipo y los precios siempre a la vista. Nada de piedras ni orquídeas.',
    colores: [['#3A1525', 'berenjena del logo'], ['#5E2443', 'cortinas'], ['#E0538A', 'borlas'], ['#D8B865', 'loto']],
    tipos: 'Taviraj y Sarabun, de una fundición de Bangkok', web: 'hary-thai-denia/', h: 750,
    altMovil: 'Portada móvil de Hary Thai: fondo berenjena, titular «Masaje tailandés en Dénia» en dorado y botón para pedir cita por WhatsApp.',
    altEscritorio: 'Portada de escritorio de Hary Thai: fondo berenjena, titular dorado y una foto de la sala enmarcada por cortinas recogidas con borlas.',
  },
  {
    id: 'gula', nombre: 'GULA', tipo: 'Bar, restaurante y pizzería', lugar: 'Dénia', corto: 'Bar y pizzería · Dénia',
    c: '#2C9AA3', t: '#16191B', concepto: 'El reloj de Gula',
    idea: 'Abre a las 6:00 con café y cierra a las 23:30 con pizzas. La portada lee la hora de Dénia y dice qué toca ahora: desayuno, almuerzo, menú o pizza. La marca a pincel que estrenaron en 2026 se respeta, no se reinventa.',
    colores: [['#EFE9DD', 'papel de la carta'], ['#16191B', 'tinta del logo'], ['#2C9AA3', 'turquesa Gula'], ['#0C4A52', 'petróleo']],
    tipos: 'Knewave, Barlow Condensed y Barlow', web: 'gula-denia/', h: 750,
    altMovil: 'Portada móvil de GULA: el nombre a pincel, el horario de 6:00 a 23:30, una tarjeta con lo que hay ahora y una pizza en una tabla.',
    altEscritorio: 'Portada de escritorio de GULA: el nombre a pincel negro sobre papel crema, una pizza en tabla de madera, la tarjeta «Ahora en Gula» y una regla del día de 6:00 a 23:30.',
  },
  {
    id: 'federico', nombre: 'Casa Federico', tipo: 'Arroces y pescado de lonja', lugar: 'Les Marines, Dénia', corto: 'Arrocería · Les Marines',
    c: '#C9A66A', t: '#251D17', concepto: 'Bajo el cañizo',
    idea: 'Desde 1980, un chiringuito de playa que se hizo restaurante sin perder la sombra. La web es su recetario abierto bajo el cañizo: el valenciano primero en los capítulos, la tinta roja de su carta y las fotos de la casa.',
    colores: [['#F4EEE2', 'recetario'], ['#8C2B1B', 'tinta del grabado'], ['#C9A66A', 'caña del techo'], ['#26392B', 'plantas de la terraza']],
    tipos: 'Libre Caslon y Hanken Grotesk', web: 'casa-federico-denia/', h: 750,
    altMovil: 'Portada móvil de Casa Federico: el nombre en romana clásica, «Arroces de antaño y pescado de la lonja, bajo el cañizo», el botón de reservar y la terraza.',
    altEscritorio: 'Portada de escritorio de Casa Federico: el nombre en romana sobre papel de recetario, la terraza cubierta de cañizo y una paella vista desde arriba.',
  },
  {
    id: 'xato', nombre: 'Xato', tipo: 'Gastrotaberna de arroces y tapas', lugar: 'Beniarbeig', corto: 'Gastrotaberna · Beniarbeig',
    c: '#A3192B', t: '#FFFFFF', concepto: 'Pared roja, mantel blanco, vaso violeta',
    idea: 'Se construye con lo que ves al entrar: paredes rojas, manteles blancos y vasos tallados violeta. Arroz a mediodía y tapas por la noche, y la fianza de la reserva explicada en un ticket de caja.',
    colores: [['#A3192B', 'pared'], ['#FAF7F4', 'mantel'], ['#151012', 'rótulo'], ['#6A4C9C', 'vaso tallado']],
    tipos: 'Gloock y Sofia Sans', web: 'xato-gastrotaberna/', h: 750,
    altMovil: 'Portada móvil de Xato: «A mediodía, arroz.» sobre pared roja con la foto de un arroz y, debajo, el turno de noche.',
    altEscritorio: 'Portada de escritorio de Xato: dos mitades, roja con «A mediodía, arroz.» y negra con «Por la noche, tapas.», cada una con su foto.',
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
    id: 'niki', nombre: 'Niki & Niki', tipo: 'Panadería y brunch', lugar: 'Plaça Fontanella, Dénia', corto: 'Panadería y brunch · Dénia',
    c: '#1D3A2E', t: '#FFFFFF', concepto: 'Una mesa del Báltico en una plaza del Mediterráneo',
    idea: 'Recetas de Letonia, masa madre y café en porcelana antigua. Su Instagram mira las mesas desde arriba y la web también: fotos recortadas en círculo, como mesas, y un sello de origen en cada pieza de la vitrina.',
    colores: [['#F4F0E8', 'mármol'], ['#1D3A2E', 'toldo'], ['#F1C232', 'sillas'], ['#B9654A', 'terracota']],
    tipos: 'Young Serif y Archivo', web: 'niki-niki-denia/', h: 750,
    altMovil: 'Portada móvil de Niki & Niki: una mesa vista desde arriba recortada en círculo sobre un sol amarillo y el titular «Masa madre, tartas del Báltico y café en porcelana antigua».',
    altEscritorio: 'Portada de escritorio de Niki & Niki: titular en serif verde, mesas con porcelana vistas desde arriba en círculos y una nota con lo que hay en la mesa.',
  },
  {
    id: 'el-pegoli', nombre: 'El Pegolí', tipo: 'Restaurante marinero', lugar: 'Les Rotes, Dénia', corto: 'Restaurante · Les Rotes',
    c: '#AE2419', t: '#FFFFFF', concepto: 'Rotulado en el muro',
    idea: 'Una casa de comidas de 1943 cuya web decía cosas que ya no eran verdad. La nueva se construye como el muro encalado de su terraza, con el nombre rotulado a mano, y dice en portada si hoy abren.',
    colores: [['#F6F2EA', 'cal'], ['#AE2419', 'rótulo'], ['#123F4A', 'mar'], ['#B86F3C', 'roca tosca']],
    tipos: 'Young Serif, Yellowtail y Libre Franklin', web: 'restaurante-el-pegoli/', caso: 'el-pegoli/',
    img: { movil: 'pegoli-mobile', escritorio: 'pegoli-hero' }, h: 758,
    altMovil: 'Portada móvil del rediseño para El Pegolí: rótulo rojo en cursiva y un aviso con el horario de hoy y el teléfono para reservar.',
    altEscritorio: 'Portada de escritorio de El Pegolí: «Restaurante El Pegolí» rotulado en negro y rojo sobre fondo de cal, una placa con el horario del día y las rocas de Les Rotes debajo.',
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
    id: 'fisioterapia-denia', nombre: 'Fisioterapia Dénia', tipo: 'Fisioterapia y osteopatía', lugar: 'Dénia', corto: 'Fisioterapia · Dénia',
    c: '#8FB3CB', t: '#13293D', concepto: 'Calma y claridad',
    idea: 'Dos direcciones distintas en su propia web, el horario escondido y ninguna foto de quien atiende. La nueva se ordena por lo que le duele al paciente, no por técnicas, con el azul de la mariposa de su logotipo.',
    colores: [['#F6F3EE', 'lino'], ['#13293D', 'tinta'], ['#1E5A7A', 'mar'], ['#8FB3CB', 'mariposa']],
    tipos: 'Newsreader e Instrument Sans', caso: 'fisioterapia-denia/',
    img: { movil: 'fisio-mobile', escritorio: 'fisio-hero' }, h: 825,
    altMovil: 'Portada móvil del rediseño para Fisioterapia Dénia: titular en serif azul y botón grande para reservar cita por teléfono.',
    altEscritorio: 'Portada de escritorio de Fisioterapia Dénia: titular «Fisioterapia y osteopatía en Dénia, a la medida de cada persona», botón para reservar cita y un hueco marcado para la foto de Yolanda.',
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
  {
    id: 'beekery', nombre: 'Beekery', tipo: 'Obrador de pan y pastelería', lugar: 'Avenida de Gandia, Dénia', corto: 'Obrador de pan · Dénia',
    c: '#B8914A', t: '#231A13', concepto: 'Cada pan tiene su día',
    idea: 'Hay panes que solo salen un día a la semana, y quien no lo sabe va el día que no toca. Una agenda marca qué sale hoy, un aviso dice si está abierto y los encargos llegan por WhatsApp ya redactados.',
    colores: [['#F5EFE5', 'harina'], ['#231A13', 'corteza'], ['#24505E', 'azul de la marca'], ['#B8914A', 'trigo']],
    tipos: 'DM Serif Display, Instrument Sans y DM Mono', caso: 'beekery/',
    img: { movil: 'beekery-mobile', escritorio: 'beekery-agenda' }, h: 880,
    altMovil: 'Portada móvil del diseño para Beekery: indicador de «Abierto ahora», titular «Pan que no entiende de prisas» y barra inferior con llamar, WhatsApp y cómo llegar.',
    altEscritorio: 'Sección «Cada pan tiene su día» del diseño para Beekery: una columna por día de la semana con los panes que salen del horno y el día de hoy destacado.',
  },
];

// Palabras del rotor de la portada, cada una con su web. «negocio» va primero y sin JS se queda.
const rotor = [
  ['heladería', 'bernies'], ['coctelería', 'sacristia'], ['taller', 'seriart'], ['floristería', 'boreal'],
  ['bar', 'gula'], ['peluquería', 'cristina'], ['arrocería', 'federico'], ['pizzería', 'pizza'], ['panadería', 'niki'],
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
              </span>${p.caso ? '\n              <span class="muestra-caso">Caso</span>' : ''}
            </a>
          </li>`).join('');
  // La muestra que falta: un hueco que lleva al contacto. El CSS solo la enseña cuando completa la última fila.
  const tuya = `
          <li class="muestra muestra-tuya">
            <a href="contacto/">
              <span class="muestra-campo"><span class="muestra-pantalla" aria-hidden="true"><span>¿El tuyo?</span></span></span>
              <span class="muestra-pie">
                <b>Tu negocio</b>
                <span>Cuéntame cómo es <span aria-hidden="true">→</span></span>
              </span>
            </a>
          </li>`;
  return `<ul class="muestrario-pared">${lis}${tuya}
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
