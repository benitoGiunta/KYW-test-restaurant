const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const u = (chemin: string) => base + chemin.replace(/^\//, '');
