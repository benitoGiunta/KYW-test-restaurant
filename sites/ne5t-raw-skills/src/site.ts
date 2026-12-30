// Toutes les données viennent de data/restaurants/ne5t/donnees.json (normalisées ici, rien d'inventé).
import R from '../../../data/restaurants/ne5t/donnees.json';

const nbsp = '\u00a0';
export const typo = (s: string) =>
  s.replace(/'/g, '’').replace(/«\s*/g, `«${nbsp}`).replace(/\s*»/g, `${nbsp}»`).replace(/(\d) €/g, `$1${nbsp}€`).replace(/(\d) g\b/g, `$1${nbsp}g`);
const sansParenthese = (s: string) => s.replace(/\s*\([^)]*\)/g, '').trim();

export { R };
export const marque = 'Intuition';
export const lieu = 'NE5T Hôtel & Spa';
export const nomComplet = typo(sansParenthese(R.nom)); // « NE5T Hôtel & Spa »
export const baseline = R.baseline; // « Une gastronomie décomplexée »
export const adresse = `${R.adresse.rue} ${R.adresse.numero}`;
export const commune = `${R.adresse.cp} ${R.adresse.commune}`;
export const telLien = `tel:${R.telephone.replace(/\s/g, '')}`;
export const telAffiche = R.telephone.replace('+32 ', '0'); // 081 58 88 88
export const email = R.email;
export const chambres = R.reservation.url; // RoomRaccoon, pour les chambres
export const instagram = R.reseaux.instagram;
export const facebook = R.reseaux.facebook;
export const mapsLien = `https://www.openstreetmap.org/?mlat=${R.geo.lat}&mlon=${R.geo.lon}#map=17/${R.geo.lat}/${R.geo.lon}`;

// Horaires : seuls les jours et services sont connus, pas les heures (R14 : aucune heure affirmée).
const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const services = JOURS.map((j) => {
  const v = (R.horaires as Record<string, string>)[j] || '';
  return { jour: j, midi: /midi/.test(v), soir: /soir/.test(v) };
});
export const servicesLigne = 'Mercredi soir ; jeudi, vendredi et samedi midi et soir ; dimanche midi';

// Carte du mois : formules (vedette), plats (signatures et reste).
const date = new Date();
export const menus = R.menus
  .filter((m) => !m.placeholder && m.prix)
  .filter((m) => !/traiteur/i.test(m.nom) || date < new Date('2026-12-20')) // commandes clôturées le 19/12/2026
  .map((m) => {
    const [prix, vin] = m.prix.split(/\s*\(/);
    return { nom: typo(m.nom.replace(/\s*\(jeudi, vendredi, samedi midi\)/, '')), prix: typo(prix), accord: vin ? typo(vin.replace(/\)$/, '')) : null, note: typo(m.description) };
  });
export const formules = menus.filter((m) => /Formule|Lunch/.test(m.nom));
export const enSuite = menus.find((m) => /suite/i.test(m.nom));
export const carte = R.carte.map((c, i) => ({
  numero: i + 1,
  categorie: typo(c.categorie),
  plats: c.plats.map((p) => ({ nom: typo(p.nom), description: p.description ? typo(p.description) : null, prix: p.prix ? typo(p.prix) : null })),
}));
export const platsNommes = carte.flatMap((c) => c.plats).filter((p) => p.description);

// Maison (champ « histoire » et « equipe », reformulés sans note de méthode).
export const histoire = {
  ferme: 'La Maison Gersdorff, une ancienne ferme en carré, surplombe la Meuse à deux pas de la citadelle.',
  chantier: 'Près de dix ans de rénovations, pierre par pierre : certaines ont été numérotées pour être reposées à l’identique.',
  esprit: 'Benoît Gersdorff y voulait le service des palaces et l’accueil d’une maison de famille.',
  interieurs: 'Christine, son épouse, a imaginé les intérieurs avec l’architecte d’intérieur Pierre Brahy.',
};
export const equipe = {
  chef: R.equipe.find((e) => /Chef/.test(e.role))!.nom.split(' ')[0],
  vins: R.equipe.find((e) => /Vins/.test(e.role))!.nom.split(' ')[0],
};
export const valeurs = R.valeurs.map(typo);
export const privatisation = R.specialites.find((s) => /Privatisation/.test(s))!.replace(/.*\((\d+) couverts\)/, '$1'); // « 45 »
export const presse = R.presse.filter((p) => p.titre && p.date).map((p) => ({ media: p.media, titre: typo(p.titre!), date: p.date!, url: p.url }));
export const medias = [...new Set(R.presse.filter((p) => !p.titre).flatMap((p) => p.media.replace(/\s*\(.*\)/, '').split(' / ')))]
  .filter((m) => !presse.some((p) => p.media === m));
export const michelin = R.presse.find((p) => /Michelin/.test(p.media))!;
export const avisChambres = { texte: typo(R.extraits_avis[0].texte), source: 'Guide Michelin, sur les chambres' };
