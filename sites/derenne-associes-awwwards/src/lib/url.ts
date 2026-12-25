const b = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const u = (chemin = '') => `${b}${chemin}`;
