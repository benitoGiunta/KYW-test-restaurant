// Typographie française : insécable avant « : ; ! ? € » et après « (les données du dossier n'en portent pas).
export const nb = (s: string) => s.replace(/ ([:;!?€»])/g, ' $1').replace(/« /g, '« ');
const base = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');
export const href = (p = '') => base + p.replace(/^\//, '');
