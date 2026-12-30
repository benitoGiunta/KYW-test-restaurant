// Toutes les données factuelles viennent de data/restaurants/bergerie-lives/donnees.json.
// Les champs marqués « à confirmer » dans donnees.json ne sont jamais affichés (R14).
import R from '../../../data/restaurants/bergerie-lives/donnees.json';

export { R };
export const nom = R.nom; // La Bergerie de Lives
export const baseline = R.baseline; // Maison d'hôtes, salle de mariage, espace séminaire
export const adresse = `${R.adresse.rue} ${R.adresse.numero}`;
export const cp = R.adresse.cp;
export const commune = R.adresse.commune; // Lives-sur-Meuse (Namur)
export const adresseLigne = `${adresse}, ${cp} ${commune}`;
export const email = R.email;
export const telLien = `tel:${R.telephone.replace(/\s/g, '')}`;
// Format belge d'usage : 0493 86 10 29
export const telAffiche = R.telephone.replace(/^\+32\s?/, '0');
export const reservation = R.reservation.url;
export const geo = R.geo;
export const carteUrl = `https://www.openstreetmap.org/?mlat=${R.geo.lat}&mlon=${R.geo.lon}#map=16/${R.geo.lat}/${R.geo.lon}`;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${R.geo.lat},${R.geo.lon}`;

// Horaires : tous null dans donnees.json → aucun tableau, une phrase client (R14, R15).
export const horairesConnus = Object.values(R.horaires).some((v) => v);
export const horairesLigne = 'Pour les horaires, contactez le domaine par téléphone ou par e-mail';

// Offre : tirée de « positionnement », « baseline », « valeurs » et « reservation.outil ».
export const offres = [
  {
    id: 'sejourner',
    titre: 'Chambres d’hôtes',
    phrase: 'Une maison d’hôtes avec piscine, sauna et jacuzzi.',
    detail: R.valeurs[0] ? 'Petit déjeuner varié et bio.' : '',
  },
  {
    id: 'recevoir',
    titre: 'Mariages',
    phrase: 'Le domaine se privatise pour votre mariage.',
    detail: 'Visite du domaine de 30 minutes avant de choisir.',
  },
  {
    id: 'recevoir',
    titre: 'Séminaires',
    phrase: 'Un espace séminaire à Lives-sur-Meuse, aux portes de Namur.',
    detail: 'Domaine privatisable pour les équipes.',
  },
];

export const bienEtre = ['Piscine', 'Sauna', 'Jacuzzi'];

// Presse : deux dates réelles seulement → pas de frise (R15 exige 3 dates).
export const presse = R.presse.map((p) => ({
  ...p,
  dateFr: new Intl.DateTimeFormat('fr-BE', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(p.date)),
  annee: p.date.slice(0, 4),
}));
export const depuis = '2017'; // « Depuis 2017 » : histoire, phrase sûre du site actuel.
