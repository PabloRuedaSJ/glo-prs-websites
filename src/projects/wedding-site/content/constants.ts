// META

export const site = {
  title: 'Teresa & Pablo',
  url: 'https://example.com/',
};

// Navigation

export interface Navigation {
  id: string;
  numeral: string;
  ordinal: string;
  title: string;
  subtitle: string;
  nav: string;
  folio: number;
}

export const navigation: Navigation[] = [
  {
    id: 'cap1',
    numeral: 'I',
    ordinal: 'Capítulo primero',
    title: 'Nosotros',
    subtitle: 'Compañeros, enemigos, Teresa y Pablo',
    nav: 'Nosotros',
    folio: 7,
  },
  {
    id: 'cap2',
    numeral: 'II',
    ordinal: 'Capítulo segundo',
    title: 'Fecha y lugar',
    subtitle: 'Coordenadas del desenlace',
    nav: 'Fecha y lugar',
    folio: 19,
  },
  {
    id: 'cap3',
    numeral: 'III',
    ordinal: 'Capítulo tercero',
    title: 'Agenda',
    subtitle: 'Cronología de los hechos',
    nav: 'Agenda',
    folio: 31,
  },
  {
    id: 'cap4',
    numeral: 'IV',
    ordinal: 'Capítulo cuarto',
    title: 'Regalos',
    subtitle: 'el capítulo del botín',
    nav: 'Regalos',
    folio: 47,
  },
  {
    id: 'cap5',
    numeral: 'V',
    ordinal: 'Capítulo quinto',
    title: 'Dudas razonables',
    subtitle: 'preguntas frecuentes',
    nav: 'Dudas',
    folio: 55,
  },
  {
    id: 'cap6',
    numeral: 'VI',
    ordinal: 'Capítulo sexto y último',
    title: 'Asistencia',
    subtitle: 'confirma tu papel en la trama',
    nav: 'Asistencia',
    folio: 69,
  },
];


// WEDDING DETAILS

export const couple = {
  bride: 'Teresa',
  groom: 'Pablo',
  get names() {
    return `${this.bride} & ${this.groom}`;
  },
};

export const weddingDateAndPlace = {
  date: '2027-10-09',
  day: '09',
  month: '10',
  monthText: 'Octubre',
  monthRoman: 'X',
  year: '2027',
  doorsAt: '19:30',
  ceremonyAt: '20:00',
  venue: 'Nombre del recinto',
  city: 'Ciudad',
  mapsUrl: 'https://example.com/maps',
};


export const rsvp = {
  url: 'https://example.com/rsvp',
  deadline: '2027-06-01',
  iban: 'Aceptamos sobres negros de dudosa procedencia, bizum o transferencia.',
};

export const cover = {
  leftText: 'Edición única',
  rightText: 'Vol. I',
  overline: 'Estais invitados al siguiente capítulo',
  underline: 'La boda',
  footerText:
    'ELENCO: AMIGOS, FAMILIARES; CON LA APARICIÓN ESPECIAL DE TERESA Y PABLO',
};

export const gifts = {
  lede: 'Sobre tesoros, presentes y otras convenciones del género',
  intro:
    'El auténtico tesoro de esta aventura es vuestra presencia. Venir es más que suficiente para cumplir la misión principal. Pero si quieres insistir en hacer las secundarias, te dejamos las tres rutas típicas.',
  routes: [
    {
      title: 'Ruta I · El cofre',
      highlighted: 'Dinero a la bolsa',
      highlightedSub: 'Aumentais nuestras arcas para futuras aventuras.',
      text: rsvp.iban,
      buttonText: undefined as string | undefined,
      buttonUrl: undefined as string | undefined,
    },
    {
      title: 'Ruta II · El inventario',
      highlighted: 'Lista de regalos',
      highlightedSub: 'Para quien prefiera un objeto con nombre y apellidos.',
      text: undefined as string | undefined,
      buttonText: 'Abrir la lista',
      buttonUrl: 'https://example.com/giftlist',
    },
    {
      title: 'Ruta III · La biblioteca',
      highlighted: 'Regálanos un libro',
      highlightedSub:
        'Ayudanos a montar nuestra estantería. Si no tienes ninguno en mente, echa un ojo en GoodReads.',
      text: undefined as string | undefined,
      buttonText: 'GoodReads',
      buttonUrl: 'https://example.com/books',
    },
  ],
  subnote:
    'Si quieres hacer un regalo fuera de las opciones, haz tu propio camino. Aunque tenemos el equipamiento al completo, así que no necesitamos espadas, escudos u armaduras.',
};

export const colophon = {
  secret: {
    eyebrow: 'Capítulo VII · suprimido por el editor',
    title: 'Los cien patos perdidos',
    myth: `La leyenda cuenta que en algún lugar de ${weddingDateAndPlace.venue} se escondieron cien patos. Miles de personas han tratado de encontrarlos sin éxito. Algunos dicen que los patos son un mito. Aquel que encuentre más patos antes del final del coctail, tendrá una recompensa.`,
    ps: "PD: prueba a escribir 'teresa' con el teclado.",
  },
  note: {
    fleuron: '❦',
    lede: 'Colofón',
    text: 'Este libro se terminó de imprimir la noche en que decidimos que casarse era, básicamente, una excusa razonable para juntaros a todos.',
  },
  acorn: { symbol: '🦆', label: 'No toques esto' },
  edition: 'Primera y única edición',
  credit: {
    text: '2026 Pablo Rueda - ',
    githubUrl: 'https://github.com/PabloRuedaSJ',
    linkedinUrl: 'https://www.linkedin.com/in/pabloruedas/',
  },
};

export const agenda = [
  {
    time: weddingDateAndPlace.doorsAt,
    title: 'Llegada',
    aside: ' - entrada de personajes',
    text: 'Saludos, abrazos y el clásico "¡qué grandes estás!" dicho a alguien de treinta años.',
  },
  {
    time: weddingDateAndPlace.ceremonyAt,
    title: 'Ceremonia',
    aside: '',
    text: 'Alguien llorará antes de tiempo, no pasa nada.',
  },
  {
    time: '21:00',
    title: 'Cóctel',
    aside: ' - Comienza la fiesta',
    text: 'Reencuentros, presentaciones dudosas y la primera teoría conspirativa del día.',
  },
  {
    time: '22:00',
    title: 'Cena',
    aside: '',
    text: 'Mesas con nombre de novela. Si te toca en <em>Criminal</em>, es casualidad. Probablemente.',
  },
  {
    time: '00:00',
    title: 'Discoteca',
    aside: ' - El VERDADERO gran momento',
    text: 'Giro de guion. Personajes que parecían planos revelan una profundidad inesperada.',
  },
  {
    time: '04:00',
    title: 'Fin del libro',
    aside: ' - Epílogo a cargo de los supervivientes',
    text: 'Versiones incompatibles entre sí de lo que ha pasado. Todas válidas.',
  },
];

export const faqs = [
  {
    question: '¿Cómo me visto?',
    answer:
      'Elegante sin pasarse. Es una boda sí, pero nos conoceis. Eso sí, traed rebequita que de noche refresca.'
  },
  {
    question: '¿Habrá transporte?',
    answer:
      'No, lo sentimos. El recinto es un hotel a las afueras, a unos 10 minutos en coche del centro o 30 minutos en transporte público.'
  },
  {
    question: 'Vengo de fuera, ¿Dónde duermo?',
    answer:
      'En el cuestionario del final lo indicamos: la boda es en un hotel con descuento para invitados. Además, podemos poneros en contacto a los que queráis estar en AirBnB.',
  },
  {
    question: '¿Puedo llevar a mis hijos?',
    answer:
      'Sí. Aunque en principio no habrá eventos para niños (Pista: pulsa el <em>Pato</em>), vuestros peques son bienvenidos.',
  },
  {
    question: '¿Habrá barra libre?',
    answer:
      'Sí. Pero no emborracheis a los niños de la pregunta anterior. Que os vemos venir.',
  }
];


// GENRES

export const bookGenres = [
  'Género: comedia romántica',
  'Género: aventuras',
  'Género: fantasía',
  'Género: ensayo sobre el amor',
  'Género: ciencia ficción',
  'Género: libro de cocina',
  'Género: la belleza de Teresa',
];
