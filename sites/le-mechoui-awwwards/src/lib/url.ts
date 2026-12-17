/** Chemin interne sous `base` (injecté par KYW_BASE). u('carte/') → /le-mechoui/awwwards/carte/ */
export const u = (p = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + p.replace(/^\//, '');
