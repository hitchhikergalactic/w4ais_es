export const SITE_URL = 'https://www.women4aisafety.com';
export const OG_IMAGE = `${SITE_URL}/og.jpg`;
export const LUMA_URL = 'https://luma.com/Women4AISafety';
// Los botones «Register» llevan directo al próximo seminario en Luma, sin pasar por el calendario.
// /next-seminar es una función de Vercel (api/next-seminar.js) que busca el evento sola:
// no hay que actualizar nada tras cada sesión. Solo funciona en Vercel, no con «astro dev».
export const NEXT_SEMINAR_URL = '/next-seminar';
export const JOIN_FORM_URL = 'https://airtable.com/app9fza9uUIvEEUrC/shrP2p2RewK8Y0kim';
// Formulario «Submit a proposal» para quien quiera dar una charla en el seminario.
export const MENTOR_FORM_URL = 'https://airtable.com/appHb3Icyxx3MH0Dg/pagTIdAoQ43gqD5ur/form';
export const TALK_FORM_URL = 'https://airtable.com/appHb3Icyxx3MH0Dg/pag1gLxv6XXrMVTHx/form';
export const GRADIENT =
  'radial-gradient(circle at 15% 85%, #f2a259 0%, transparent 45%), radial-gradient(circle at 85% 15%, #ae9ad5 0%, transparent 50%), linear-gradient(135deg, #d6897f 0%, #d6b39f 35%, #b380b8 100%)';

export type Theme = 'light' | 'dark';

// Enlace interno que mantiene el modo: en oscuro lleva a la versión oscura de la página.
// La portada oscura conserva su URL histórica, home-dark.html.
export function pageHref(page: 'index' | 'about' | 'seminar' | 'chapters' | 'events', theme: Theme = 'light', hash = ''): string {
  const file = theme === 'dark' ? (page === 'index' ? 'home-dark' : `${page}-dark`) : page;
  return `${file}.html${hash}`;
}

// Menú común a todas las páginas.
export function navLinks(theme: Theme = 'light', onHome = false) {
  const home = onHome ? '' : pageHref('index', theme);
  return [
    { href: `${home}#how`, label: 'How it works' },
    { href: `${home}#speakers`, label: 'Speakers' },
    { href: pageHref('seminar', theme), label: 'Seminars' },
    { href: pageHref('chapters', theme), label: 'Chapters' },
    { href: pageHref('events', theme), label: 'Events' },
    { href: pageHref('about', theme), label: 'About us' },
  ];
}
