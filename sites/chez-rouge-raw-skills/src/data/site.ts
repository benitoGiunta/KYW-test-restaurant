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
        .join('\n')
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
  const plages = /\d/.test(v) ? v.split(',').map((s) => s.trim().split('-')) : [];
  const jourEn = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][jours.indexOf(j)];
  return { jour: j, jourEn, plages, midi: services[0] ?? null, soir: services[1] ?? null, cuisine: services.length > 0 };
});
// Phrase du pied (une ligne, R15) : dérivée de la grille.
const ouverts = horaires.filter((h) => h.cuisine);
// Une plage horaire ne se coupe pas en fin de ligne (espaces insécables, gluon après le tiret).
const insecable = (t: string | null) => (t ?? '').replace(/ /g, '\u00a0').replace(/–/g, '\u2060–\u2060');
export const horairesLigne = `Cuisine du ${ouverts[0].jour} au ${ouverts.at(-1)!.jour}, ${insecable(ouverts[0].midi)} et ${insecable(ouverts[0].soir)} · bar tous les jours`;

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
  // Module Zenchef du site client (data-restaurant="385106" sur chezrouge.be, relevé le 30/12/2026).
  reservation: 'https://bookings.zenchef.com/results?rid=385106',
  instagram: d.reseaux.instagram!,
  itineraire: `https://www.google.com/maps/dir/?api=1&destination=${d.geo.lat},${d.geo.lon}`,
  groupes: 'Plus de 14 personnes : par téléphone.',
  chef: d.equipe[0],
  restaurateur: { nom: d.equipe[1].nom, role: 'Restaurateur' },
  fournisseur: 'KAAS',
};

// Titres affichés : ni note de recherche ni parenthèse. Le Vif : intertitre de la page imprimée (scan) ;
// Moustique : titre de l'article ; Gault&Millau : distinction ; Le Fooding : pas de titre.
const coupures: Record<string, { titre: string | null; auteur?: string }> = {
  'Le Vif Weekend': { titre: '«\u00a0Bistrot de quartier\u00a0? On souhaite à tous les quartiers d’en avoir un comme ça\u00a0»', auteur: 'Michel Verlinden' },
  Moustique: { titre: 'Chez Rouge à Namur : ce bistrot de quartier qui fait voyager dans l’assiette', auteur: 'Éric Boschman' },
  'Gault&Millau Belgique': { titre: 'Élu H!P of the Year 2027 pour la Wallonie' },
  'Le Fooding': { titre: null, auteur: 'Ambre Oisy' },
};
export const presse = d.presse.map((p) => ({
  media: p.media,
  auteur: coupures[p.media]?.auteur ?? null,
  titre: coupures[p.media]?.titre ?? null,
  date: p.date ? new Date(p.date).toLocaleDateString('fr-BE', { day: 'numeric', month: 'long', year: 'numeric' }) : null,
  url: p.url,
}));
