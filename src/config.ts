export const SITE = {
  name: 'fobicho',
  title: 'fobicho | Desarrollo web y software a medida en Chile',
  description:
    'fobicho desarrolla páginas web y herramientas de software a medida en Chile. Conoce proyectos y conversemos sobre tu idea.',
  url: 'https://fobicho.tech',
  locale: 'es_CL',
  symbol: '/icon.svg',
  ogImage: '/fobicho-og.png',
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

/** Repos que no se muestran en el portafolio. */
export const HIDDEN: string[] = ['L0V3', 'NaN'];

export const SOCIAL = [
  { label: 'GitHub', href: `https://github.com/${GITHUB_USER}`, icon: true },
];

/** Cargo usado en los metadatos estructurados del sitio. */
export const ROLE = 'Ingeniero en Tecnologías de la Información';
