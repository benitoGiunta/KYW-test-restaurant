import d from './donnees.json';
export { d };
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const url = (p = '') => base + p.replace(/^\//, '');
export const tel = { texte: '+32 81 73 30 40', href: 'tel:+3281733040' };
export const mail = 'info@bds-avocats.be';
export const bce = 'BE 0446 030 249';
export const nav = [
  ['nos-priorites/', 'Nos priorités'],
  ['matieres/', 'Matières'],
  ['avocats/', 'Notre équipe'],
  ['honoraires-frais/', 'Honoraires et frais'],
  ['actualites/', 'Actualités'],
  ['contact/', 'Nous contacter'],
];
const slugs: Record<string, [string, string]> = {
  DAVID: ['jean-louis-david', 'david'], 'D’HARVENG': ['didier-dharveng', 'dharveng'],
  DELFORGE: ['murielle-delforge', 'delforge'], PHILIPPOT: ['damien-philippot', 'philippot'],
  DELAHAUT: ['pauline-delahaut', 'delahaut'], LEBRUN: ['marie-lebrun', 'lebrun'],
  TELLIER: ['guillaume-tellier', 'tellier'], THIRION: ['valerie-thirion', 'thirion'],
};
const sansTiret = (t: string) => t.replace(/ – /g, ', ');
export const avocats = d.avocats.map((a) => ({ ...a, titre: sansTiret(a.titre), formation: a.formation.map(sansTiret), slug: slugs[a.nom][0], img: slugs[a.nom][1], complet: `${a.prenom} ${a.nom}` }));
const mslugs = ['responsabilite', 'droit-de-la-famille', 'protection-des-personnes', 'droit-des-contrats', 'droit-de-linsolvabilite', 'mediation-commerciale', 'droit-economique', 'droit-penal', 'droit-des-biens'];
export const matieres = d.matieres.map((m, i) => ({
  ...m, slug: mslugs[i],
  detail: i === 0 ? 'Assurances, roulage' : i === 1 ? 'Filiation, mariage, cohabitation, succession' : '',
  qui: m.avocats.map((n) => avocats.find((a) => a.nom === n)!),
}));
export const article = { slug: 'dommage-aux-biens-la-vetuste-aux-oubliettes-pas-si-vite', titre: 'Dommage aux biens\u00a0: la vétusté aux oubliettes\u00a0? Pas si vite', date: '2026-03-26', dateTexte: '26 mars 2026', auteurs: 'Didier D’HARVENG et Marie LEBRUN' };
