const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const u = (route = '') => (route ? `${base}${route}/` : base);
export const asset = (p: string) => `${base}${p}`;
