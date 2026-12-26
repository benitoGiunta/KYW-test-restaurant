// Tous les liens et fichiers de public/ passent par ici : le site est servi sous `base` (/gabarits/<nom>/ ou
// /<slug>/<variante>/) et import.meta.env.BASE_URL vaut cette base, avec ou sans barre finale selon la version d'Astro.
const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Lien interne : u('/devis/') → '/gabarits/_socle-portfolio/devis/'. */
export const u = (chemin: string) => `${base}/${chemin.replace(/^\/+/, '')}`;
/** Fichier de public/ : asset('/og.jpg'). */
export const asset = u;
