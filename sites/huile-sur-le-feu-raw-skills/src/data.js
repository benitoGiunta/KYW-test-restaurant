// Toutes les données viennent de data/restaurants/huile-sur-le-feu/donnees.json (aucun fait ajouté ici).
import d from '../../../data/restaurants/huile-sur-le-feu/donnees.json';

const nbsp = '\u00a0';
export const prix = (p) => (p ? p.replace(/\s*€/, `${nbsp}€`).replace(/ par personne/, '') : null);
export const heure = (h) => { const [H, M] = h.split(':'); return `${Number(H)}${nbsp}h${M === '00' ? '' : nbsp + M}`; };
export const plage = (p) => p.split('-').map(heure).join(' – ');
const apos = (s) => (s ? s.replace(/'/g, '’') : s);

export const nom = apos(d.nom);
export const baseline = d.baseline;
export const adresse = { ligne: `${d.adresse.rue} ${d.adresse.numero}`, ville: `${d.adresse.cp} ${d.adresse.commune}`, ...d.adresse };
export const geo = d.geo;
export const telephone = d.telephone;
export const telHref = 'tel:' + d.telephone.replace(/\s/g, '');
export const email = d.email;
export const reservation = d.reservation.url;
export const reseaux = [
  d.reseaux.instagram && { nom: 'Instagram', url: d.reseaux.instagram },
  d.reseaux.facebook && { nom: 'Facebook', url: d.reseaux.facebook },
].filter(Boolean);
export const presse = d.presse.filter((p) => p.url).map((p) => ({ media: p.media, url: p.url }));
export const fondateur = d.equipe[0]?.nom;
export const citation = d.extraits_avis[0];

// Horaires : jours dans l'ordre, services découpés.
const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
export const horaires = jours.map((j) => {
  const v = d.horaires[j];
  const services = !v || v === 'fermé' ? [] : v.split(',').map((s) => plage(s.trim()));
  return { jour: j, services };
});
const ouverts = horaires.filter((h) => h.services.length);
const memes = ouverts.every((h) => h.services.join() === ouverts[0].services.join());
export const horairesLigne = memes && ouverts.length
  ? `Du ${ouverts[0].jour} au ${ouverts.at(-1).jour}, ${ouverts[0].services.join(' et ')}`
  : null;
export const fermes = horaires.filter((h) => !h.services.length).map((h) => h.jour);

// Carte : rubriques normalisées.
const norm = (p) => ({ nom: apos(p.nom), description: apos(p.description), prix: prix(p.prix) });
export const rubriques = d.carte.map((r) => ({ titre: apos(r.categorie), plats: r.plats.map(norm) }));
const boissonsNoms = ['Gins', 'Vins blancs', 'Vins rouges', 'Vins rosés'];
export const rubriquesPlats = rubriques.filter((r) => !boissonsNoms.includes(r.titre));
export const rubriquesBoissons = rubriques.filter((r) => boissonsNoms.includes(r.titre));
export const menus = d.menus.map((m) => {
  const services = m.description.split(/\.\s*/).filter(Boolean).map((s) => {
    const i = s.indexOf(':');
    return i > 0 && i < 12 ? { service: s.slice(0, i).trim(), texte: apos(s.slice(i + 1).trim()) } : { service: null, texte: apos(s.trim()) };
  });
  return { nom: m.nom, prix: prix(m.prix), parPersonne: /par personne/.test(m.prix), services, description: apos(m.description) };
});
export const trouver = (motif) => {
  for (const r of rubriques) for (const p of r.plats) if (motif.test(p.nom)) return { ...p, rubrique: r.titre };
  return null;
};

// Huiles aromatisées : chaque huile est cherchée dans les descriptions réelles de la carte et des menus.
const huilesDef = [
  { huile: 'Truffe', libelle: 'Huile à la truffe', motif: /huile d’olive à la truffe/i },
  { huile: 'Piment', libelle: 'Huile au piment', motif: /huile au piment/i },
  { huile: 'Ail', libelle: 'Huile à l’ail', motif: /huile d’olive à l’ail/i },
  { huile: 'Toscane', libelle: 'Huile de Toscane', motif: /huile d’olive de Toscane/i },
  { huile: 'Mandarine', libelle: 'Huile à la mandarine', motif: /huile d’olive à la mandarine/i },
  { huile: 'Menthe', libelle: 'Huile à la menthe', motif: /huile d’olive à la menthe/i },
];
export const huiles = huilesDef.map(({ huile, libelle, motif }) => {
  for (const r of rubriques) for (const p of r.plats) if (motif.test(`${p.nom} ${p.description ?? ''}`) && p.prix) return { huile, libelle, plat: p.nom, prix: p.prix };
  return null;
}).filter(Boolean);
const gourmet = menus.find((m) => /Gourmet/.test(m.nom));
export const huilePersil = gourmet && /persil plat/.test(gourmet.description) ? { huile: 'Persil plat', libelle: 'Huile au persil plat', plat: `Dans le ${gourmet.nom}`, prix: `3 services ${gourmet.prix}` } : null;
export const prixSurPlace = rubriques.flatMap((r) => r.plats).filter((p) => !p.prix).map((p) => p.nom);
