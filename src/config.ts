export const SITE = {
  name: 'fobicho',
  title: 'fobicho | Desarrollo web y software a medida en Chile',
  description:
    'fobicho desarrolla páginas web y herramientas de software a medida en Chile. Conoce proyectos y conversemos sobre tu idea.',
  url: 'https://fobicho.tech',
  locale: 'es_CL',
  symbol: '/icon.svg',
  ogImage: '/fobicho-og.png',
  favicon: '/favicon.svg',
  email: 'fobichin@gmail.com',
};

export const GITHUB_USER = 'fobicho';

/** Numero de WhatsApp con clave de pais y solo digitos, sin + ni espacios. */
export const WHATSAPP = '56952985729';

/** Repos que aparecen primero, en este orden, y con tarjeta destacada. */
export const PINNED: string[] = ['Cytlex'];

/** Identidades originales de proyectos disponibles en este equipo. */
export const PROJECT_MEDIA: Record<string, string> = {
  Cytlex: '/projects/cytlex.svg',
  fiNaNce: '/projects/fiNaNce-mark.png',
};

export const PROJECT_SCREENSHOTS: Record<string, { src: string; label: string; alt: string }[]> = {
  Cytlex: [
    {
      src: '/projects/cytlex/01-biblioteca.webp',
      label: 'Biblioteca',
      alt: 'Biblioteca de Cytlex con una cuadrícula de mangas guardados.',
    },
    {
      src: '/projects/cytlex/02-detalle-manga.webp',
      label: 'Detalle de manga',
      alt: 'Ficha de Chainsaw Man en Cytlex con información y capítulos.',
    },
    {
      src: '/projects/cytlex/03-lector.webp',
      label: 'Lector',
      alt: 'Lector de Cytlex mostrando una página de manga en blanco y negro.',
    },
    {
      src: '/projects/cytlex/04-mangas.webp',
      label: 'Mangas',
      alt: 'Exploración de mangas en Cytlex con una cuadrícula de títulos.',
    },
    {
      src: '/projects/cytlex/05-extensiones.webp',
      label: 'Extensiones',
      alt: 'Pantalla de Cytlex con extensiones instaladas y disponibles.',
    },
    {
      src: '/projects/cytlex/06-catalogos.webp',
      label: 'Catálogo de extensiones',
      alt: 'Catálogo de extensiones instaladas y disponibles en Cytlex.',
    },
    {
      src: '/projects/cytlex/07-apariencia.webp',
      label: 'Apariencia',
      alt: 'Ajustes de apariencia de Cytlex con opciones de idioma, modo y tema.',
    },
  ],
};

/** Repos que no se muestran en el portafolio. */
export const HIDDEN: string[] = ['L0V3', 'NaN'];

export const SOCIAL = [
  { label: 'GitHub', href: `https://github.com/${GITHUB_USER}`, icon: true },
];

/** Cargo usado en los metadatos estructurados del sitio. */
export const ROLE = 'Ingeniero en Tecnologías de la Información';
