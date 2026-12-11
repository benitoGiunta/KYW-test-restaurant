const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
/** Lien interne ou fichier de public/ : u('/carte/') → '/atelier-terroirs/awwwards/carte/'. */
export const u = (chemin: string) => `${base}/${chemin.replace(/^\/+/, '')}`;
