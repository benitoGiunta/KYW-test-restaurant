// Liens et assets passent par ici : le site est servi sous `base` (/<slug>/legacy/), jamais codée en dur.
const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
export const u = (chemin: string) => `${base}/${chemin.replace(/^\/+/, '')}`;
export const asset = u;
