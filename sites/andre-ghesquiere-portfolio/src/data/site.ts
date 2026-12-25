// Cabinet Julie André et Blaise Ghesquiere (Namur). Faits : data/avocats/andre-ghesquiere/ (donnees.json, dossier.md).
// Aucun contenu illustratif : un fait non prouvé n'apparaît pas.
const NB = '\u00a0';

export const cabinet = {
  nom: 'Julie André et Blaise Ghesquiere',
  nomComplet: "Julie André et Blaise Ghesquiere, cabinet d’avocats",
  nomCourt: 'André & Ghesquiere',
  commune: 'Namur',
  fondation: 2003,
  barreau: 'Namur-Dinant',
  presentation: "Situé à Namur et fondé en 2003, notre cabinet a la vocation d’assurer la prise en charge personnalisée de votre défense juridique dans le respect, l’écoute et la transparence.",
  adresse: { rue: 'Chaussée de Dinant 343 boîte 4', cp: '5000', commune: 'Namur' },
  telephone: '+32 81 313 913',
  telephoneAffiche: `081${NB}313${NB}913`,
  email: 'info@andre-ghesquiere.be',
  horaires: [
    { jours: 'Du lundi au vendredi', heures: `9${NB}h à 12${NB}h${NB}30 et${NB}de${NB}14${NB}h${NB}à${NB}17${NB}h` },
    { jours: 'Samedi et dimanche', heures: 'Fermé' },
  ],
};

export const description = `Julie André et Blaise Ghesquiere, avocats à Namur : famille, jeunesse, droit pénal. Matières, avocats, coordonnées et heures d'ouverture.`;
export const adresseLigne = () => `${cabinet.adresse.rue.replace('boîte ', `boîte${NB}`)}, ${cabinet.adresse.cp}${NB}${cabinet.adresse.commune}`;
export const tel = (numero: string) => `tel:${numero.replace(/[^+\d]/g, '')}`;
export const telHref = () => tel(cabinet.telephone);
export const itineraire = `https://www.openstreetmap.org/search?query=${encodeURIComponent('Chaussée de Dinant 343, 5000 Namur')}`;
export const liensOfficiels = {
  deontologie: 'https://avocats.be/deontologie',
  aideJuridique: 'https://avocats.be/aide-juridique',
  annuaire: 'https://avocats.be/trouver-une-avocate',
};

export interface Avocat {
  id: string; nom: string; gsm: string; gsmAffiche: string; bce: string; photo: string; depuis: string; tva?: string;
  presentation: string[]; formation: string[]; matieres: string[];
}
export const avocats: Avocat[] = [
  {
    id: 'julie-andre',
    nom: 'Julie André',
    gsm: '+32 485 74 05 37',
    gsmAffiche: `0485${NB}74${NB}05${NB}37`,
    bce: '0817.612.901',
    tva: 'BE 0817.612.901', // pied du site actuel (« BE0817612901 ») ; aucun numéro pour Blaise Ghesquiere (a_verifier)
    photo: 'photos/julie-andre.webp',
    depuis: '2001',
    presentation: [
      'Licenciée en droit de l’U.C.L., Julie André est avocate à Namur depuis 2001.',
      'Ses matières de prédilection sont le droit de la jeunesse et de la famille, le droit patrimonial et le droit pénal.',
      'Elle est aussi avocate en droit collaboratif et médiateur agréé par la Commission Fédérale de Médiation en matière familiale.',
    ],
    formation: ['Licence en droit (U.C.L.)'],
    matieres: ['famille', 'jeunesse', 'penal', 'patrimonial', 'circulation', 'mediation', 'collaboratif'],
  },
  {
    id: 'blaise-ghesquiere',
    nom: 'Blaise Ghesquiere',
    gsm: '+32 475 96 54 71',
    gsmAffiche: `0475${NB}96${NB}54${NB}71`,
    bce: '0817.575.188',
    photo: 'photos/blaise-ghesquiere.webp',
    depuis: '1997',
    presentation: [
      'Diplômé en histoire et en philosophie de l’U.C.L. et en droit de l’U.L.B., Blaise Ghesquiere est avocat à Namur depuis 1997.',
      'Il s’attache en particulier au droit de l’internement, au droit pénal et au droit de la jeunesse.',
    ],
    formation: ['Diplôme en histoire et en philosophie (U.C.L.)', 'Diplôme en droit (U.L.B.)'],
    matieres: ['penal', 'jeunesse', 'internement', 'famille', 'circulation'],
  },
];

export interface Matiere { id: string; nom: string; note?: string }
export const matieres: Matiere[] = [
  { id: 'famille', nom: 'Droit de la famille' },
  { id: 'jeunesse', nom: 'Droit de la jeunesse' },
  { id: 'penal', nom: 'Droit pénal' },
  { id: 'patrimonial', nom: 'Droit patrimonial' },
  { id: 'internement', nom: 'Droit de l’internement' },
  { id: 'circulation', nom: 'Circulation routière' },
  { id: 'mediation', nom: 'Médiation', note: 'La médiation est un mode de règlement amiable et confidentiel : un tiers indépendant et impartial, le médiateur, aide les personnes en désaccord à chercher elles-mêmes une solution.' },
  { id: 'collaboratif', nom: 'Droit collaboratif', note: 'En droit collaboratif, chaque partie est assistée de son avocat collaboratif et toutes s’engagent à rechercher un accord en dehors du tribunal. Si le processus échoue, ces avocats ne peuvent plus les représenter dans ce litige.' },
];
export const avocatsDe = (id: string) => avocats.filter((a) => a.matieres.includes(id));

export const dimensions: Record<string, { largeur: number; hauteur: number }> = {
  'photos/porte-pierre.webp': { largeur: 1600, hauteur: 852 },
  'photos/les-deux-avocats.webp': { largeur: 1500, hauteur: 999 },
  'photos/julie-andre.webp': { largeur: 740, hauteur: 925 },
  'photos/blaise-ghesquiere.webp': { largeur: 772, hauteur: 965 },
};
