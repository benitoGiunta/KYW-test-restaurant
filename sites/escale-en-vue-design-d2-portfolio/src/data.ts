// Faits : uniquement depuis data/restaurants/escale-en-vue/donnees.json (lecture seule).
import d from '../../../data/restaurants/escale-en-vue/donnees.json';

export const nom = d.nom; // « Escale en Vue ! »
export const baseline = d.baseline;
export const positionnement = d.positionnement;
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}`;
export const communeLigne = `${d.adresse.cp} ${d.adresse.commune}`;
export const telephone = d.telephone;
export const telHref = 'tel:+32' + d.telephone.replace(/\s/g, '').replace(/^0/, '');
export const email = d.email;
export const facebook = d.reseaux.facebook;
export const instagram = d.reseaux.instagram;

// Lien d'itinéraire construit sur l'adresse publiée (pas sur des coordonnées).
export const itineraire =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(`${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} Dave, Namur`);

export const jours = [
  ['lundi', d.horaires.lundi],
  ['mardi', d.horaires.mardi],
  ['mercredi', d.horaires.mercredi],
  ['jeudi', d.horaires.jeudi],
  ['vendredi', d.horaires.vendredi],
  ['samedi', d.horaires.samedi],
  ['dimanche', d.horaires.dimanche],
] as const;

/** « 17:30-20:30 » → « 17 h 30 – 20 h 30 » ; « fermé » → « Fermé ». */
export function heure(v: string): string {
  if (!/\d/.test(v)) return v.charAt(0).toUpperCase() + v.slice(1);
  return v
    .split('-')
    .map((t) => t.replace(':', ' h ').replace(' h 00', ' h'))
    .join(' – ');
}

// Saison datée (donnees.json) : « Saison 2026 du 19 juin au 6 septembre ; terrasse uniquement ; saison terminée ».
export const saison = { annee: '2026', debut: '19 juin', fin: '6 septembre', terminee: true };

// Offre (pas de carte chiffrée publiée).
export const offre = [
  {
    nom: 'Apéro planchette',
    detail: 'Du jeudi soir au dimanche midi.',
  },
  {
    nom: 'Plat du jour maison, sur réservation',
    detail:
      'Par exemple une parmigiana, des tagliatelles fraîches ou un filet de poulet mariné, toujours avec sa variante végétarienne.',
  },
  {
    nom: 'Bières régionales et trappistes',
    detail: 'Une sélection de bières de la région et de trappistes.',
  },
  {
    nom: 'Softs de qualité',
    detail: 'Des boissons sans alcool choisies avec le même soin.',
  },
];

export const specialites = d.specialites; // apéro planchette, parmigiana (saison des tomates et aubergines), alternative végé
export const valeurs = d.valeurs;
