export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const u = (p = '') => `${base}${p}`;
