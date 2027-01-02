// Toutes les données viennent de data/restaurants/le-myconos/donnees.json.
import d from '../../../data/restaurants/le-myconos/donnees.json';

const typo = (s) => (s || '').replace(/'/g, '\u2019').replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»');

export const nom = d.nom;
export const tel = d.telephone;
export const telHref = 'tel:+32' + d.telephone.replace(/\s/g, '').replace(/^0/, '');
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const facebook = d.reseaux.facebook;
export const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Le Myconos, ${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`)}`;

// Horaires : « 12:00-14:30, 18:00-22:00 » → services { midi, soir } au format fr-BE.
const h = (s) => s.replace(/^0/, '').replace(':00', ' h').replace(':', ' h ');
const plage = (p) => p.split('-').map(h).join(' – ');
export const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'].map((j) => {
  const v = d.horaires[j];
  if (!v || v === 'fermé') return { jour: j, ferme: true, midi: null, soir: null };
  const services = v.split(',').map((s) => s.trim());
  const midi = services.find((s) => s.startsWith('12'));
  const soir = services.find((s) => s.startsWith('18'));
  return { jour: j, ferme: false, midi: midi ? plage(midi) : null, soir: soir ? plage(soir) : null };
});
export const horairesLigne = 'Midi et soir, sauf le mercredi (fermé) et le jeudi midi';

// Fermetures de fin d'année (annonce du site). Le dist/ est statique : la page infos n'affiche
// que les dates encore à venir au moment de la visite.
export const fermetures = [['2026-12-23', '23 décembre 2026'], ['2026-12-24', '24 décembre 2026'], ['2026-12-25', '25 décembre 2026'], ['2026-12-30', '30 décembre 2026'], ['2026-12-31', '31 décembre 2026'], ['2027-01-01', '1er janvier 2027']];

// Carte : 11 familles ; chaque famille reçoit un genre (mer, terre, sans viande) pour le filtre.
const genre = {
  'Salades et mézès froids': 'vert', 'Entrées de la mer': 'mer', 'Brochettes': 'terre',
  'Grillades': 'terre', 'Mijotés': 'terre', 'Spécialités du chef : viandes': 'terre',
  'Spécialités du chef : poissons et crustacés': 'mer', 'Enfants': 'terre', 'Apéritifs et boissons (extraits)': 'boire',
};
// Mézès froids : genre donné plat par plat. « Sans viande » seulement si le libellé le montre
// (La Paysanne, « avec feta » sans composition : ni filtrée « sans viande », ni « de la terre »).
const genrePlat = {
  'La Mixte': 'vert', 'La Paysanne': '', 'La Mousse d\u2019aubergine': 'vert', 'Les Dolmas': 'terre',
  'Le Tzatziki': 'vert', 'Le Tyrokafteri': 'vert', 'La Feta froide': 'vert', 'La Feta chaude': 'vert',
  'Les Bourekias': 'vert', 'Plat végétarien': 'vert',
};
const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const carte = d.carte.map((f) => {
  const cat = f.categorie;
  const court = cat.replace(/\s*\(.*\)$/, '');
  const note = (cat.match(/\((.*)\)$/) || [])[1] || null;
  const g = genre[cat] || (cat.startsWith('Rôtis') ? 'terre' : 'boire');
  const plats = f.plats.map((p) => {
    const nomPlat = typo(p.nom);
    return {
      nom: nomPlat, description: p.description ? typo(p.description) : null, prix: p.prix,
      genre: g === 'vert' ? (genrePlat[nomPlat] ?? '') : cat === 'Enfants' && nomPlat.startsWith('Calamars') ? 'mer' : g,
      condition: cat.startsWith('Rôtis') ? 'par personne, dès 2 couverts' : null,
    };
  });
  return {
    id: slug(court), titre: typo(court), note: note ? typo(note) : null,
    genre: [...new Set(plats.map((p) => p.genre).filter(Boolean))].join(' '),
    unite: g === 'boire' ? 'choix' : 'plats',
    plats,
  };
});
export const nbLignes = carte.reduce((t, f) => t + f.plats.length, 0);
const trouve = (n) => carte.flatMap((f) => f.plats).find((p) => p.nom.startsWith(n));
export const signatures = ['Le Mézès', 'Brochette Myconos', 'Le Gigot d\u2019agneau flambé', 'La Moussaka', 'Les Dolmas'].map(trouve).filter(Boolean);

export const menus = d.menus.map((m) => ({ nom: typo(m.nom), prix: m.prix, description: typo(m.description) }));
export const histoire = {
  patron: 'Takis',
  nomComplet: 'Panagiotis Grigoropoulos',
  annee: 1986,
  enfants: ['Vangelis', 'Alexandra'],
};
export const presse = typo(d.presse[0].titre);
export const avis = d.extraits_avis.map((a) => ({ texte: typo(a.texte), auteur: typo(a.source) }));
export const positionnement = typo(d.positionnement);
