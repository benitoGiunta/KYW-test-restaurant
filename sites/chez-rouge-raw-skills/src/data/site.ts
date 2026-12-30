// Toutes les données viennent de data/restaurants/chez-rouge/donnees.json (aucun fait ajouté ici).
import d from '../../../../data/restaurants/chez-rouge/donnees.json';

const typo = (s: string) => s.replace(/'/g, '’').replace(/\s+/g, ' ').trim();
const euro = (n: string) => `${n.replace('.', ',')}\u00a0€`;

// « Croquette maison chorizo - parmesan - mayo basilic » → nom + garnitures
const pieces = (s: string) => s.replace(/(\d+)\s?pc\b/g, (_, n) => `${n}\u00a0pièce${+n > 1 ? 's' : ''}`);
function plat(p: { nom: string; prix: string }) {
  const [tete, ...reste] = typo(pieces(p.nom)).split(/\s+-\s+/);
  const prix = p.prix
    ? pieces(p.prix)
        .split('/')
        .map((x) => x.trim().replace(/(\d+(?:[.,]\d+)?)$/, (m) => euro(m)))
        .join(' · ')
    : '';
  return { nom: tete, garniture: reste.join(', '), prix, brut: p.nom };
}

export const carte = d.carte.map((c) => ({ rubrique: typo(c.categorie), plats: c.plats.map(plat) }));
export const tousLesPlats = carte.flatMap((c) => c.plats);
export const trouve = (debut: string) => tousLesPlats.find((p) => p.brut.startsWith(debut))!;

const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
const heure = (h: string) => {
  const [H, M] = h.split(':');
  return M === '00' ? `${+H}\u00a0h` : `${+H}\u00a0h\u00a0${M}`;
};
const plage = (p: string) => p.split('-').map(heure).join('–');
export const horaires = jours.map((j) => {
  const v = (d.horaires as Record<string, string>)[j];
  const services = /\d/.test(v) ? v.split(',').map((s) => plage(s.trim())) : [];
  return { jour: j, midi: services[0] ?? null, soir: services[1] ?? null, cuisine: services.length > 0 };
});
// Phrase du pied (une ligne, R15) : dérivée de la grille.
const ouverts = horaires.filter((h) => h.cuisine);
export const horairesLigne = `Cuisine du ${ouverts[0].jour} au ${ouverts.at(-1)!.jour}, ${ouverts[0].midi} et ${ouverts[0].soir} · bar tous les jours`;

const tel = d.telephone;
export const site = {
  nom: d.nom,
  baseline: d.baseline,
  rue: `${d.adresse.rue} ${d.adresse.numero}`,
  cp: d.adresse.cp,
  commune: d.adresse.commune,
  geo: d.geo,
  telAffiche: tel.replace('+32 ', '0'),
  telLien: `tel:${tel.replace(/\s/g, '')}`,
  email: d.email,
  reservation: d.reservation.url,
  instagram: d.reseaux.instagram!,
  itineraire: `https://www.google.com/maps/dir/?api=1&destination=${d.geo.lat},${d.geo.lon}`,
  groupes: 'Plus de 14 personnes : par téléphone.',
  chef: d.equipe[0],
  restaurateur: { nom: d.equipe[1].nom, role: 'Restaurateur' },
  fournisseur: 'KAAS',
};

export const presse = d.presse.map((p) => ({
  media: p.media,
  titre: typo(p.titre),
  date: p.date ? new Date(p.date).toLocaleDateString('fr-BE', { day: 'numeric', month: 'long', year: 'numeric' }) : null,
  url: p.url,
}));
