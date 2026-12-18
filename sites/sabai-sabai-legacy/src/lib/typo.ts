const NB = '\u00a0';
/** Prix en euros à la belge : « 11,80 € » (espace insécable). */
export const prix = (n: number) => `${n.toFixed(2).replace('.', ',')}${NB}€`;
/** « 12:00 » devient « 12 h 00 » (insécables). */
export const heure = (h: string) => h.replace(':', `${NB}h${NB}`);
/** Chemin interne qui respecte la base (KYW_BASE). */
export const href = (p = '') => `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}${p.replace(/^\//, '')}`;
export const nb = (s: string) => s.replace(/ ([:;!?»€])/g, `${NB}$1`).replace(/« /g, `«${NB}`);
