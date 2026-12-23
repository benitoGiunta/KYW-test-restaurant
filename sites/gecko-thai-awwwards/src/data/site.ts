// Contenu de Gecko Thai Kitchen. Source : data/restaurants/gecko-thai/ (donnees.json, dossier.md, photos/index.json).
// HYPOTHÈSES (aucune question posée) :
// - Adresse principale du JSON-LD : Grez-Doiceau (adresse BCE, restaurants.json) ; Namur déclaré en `department`.
// - Le site officiel annonce « environ 30 min » de préparation : repris en constante `PREPARATION_MIN`.
// - Aucun avis, réseau, distinction : rien n'est affiché. Rien n'est marqué `placeholder` car rien n'est inventé,
//   sauf les textes de liaison rédigés (titres, chapeaux) qui ne portent aucun fait nouveau.
export const PREPARATION_MIN = 30;

export const site = {
  name: 'Gecko Thai Kitchen',
  baseline: 'Thai Kitchen & Take Away',
  url: 'https://kyw-test-restaurant.vercel.app/gecko-thai/awwwards/',
  description: 'Cuisine thaïlandaise à emporter à Namur et à Grez-Doiceau : cuisinée sans précuit ni réchauffé, commande prête en une demi-heure environ.',
  email: 'info@geckothai.be',
  siteOfficiel: 'http://www.geckothai.be',
};

export interface Adresse {
  id: 'namur' | 'grez';
  nom: string; ville: string; rue: string; cp: string;
  tel: string; telHref: string;
  horaires: { jour: string; creneaux: string[] }[];
  mode: string[];
  commandeEnLigne?: string;
  plan: string;
  geo: { lat: number; lon: number } | null;
}

const lun = { jour: 'Lundi', creneaux: [] as string[] };
export const adresses: Adresse[] = [
  {
    id: 'namur', nom: 'Gecko Namur', ville: 'Namur', rue: 'Rue de la Halle 1', cp: '5000',
    tel: '081 / 41 48 88', telHref: '+3281414888',
    horaires: [
      lun,
      ...['Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'].map((jour) => ({ jour, creneaux: ['11 h 30 à 14 h 30', '17 h 30 à 21 h 30'] })),
      { jour: 'Dimanche', creneaux: [] },
    ],
    mode: ['Par téléphone ou sur place', 'Quelques tables, et la terrasse en été', 'Dans la vieille ville, rue piétonne', 'Fermé les jours fériés'],
    plan: 'https://www.google.com/maps/search/?api=1&query=Rue+de+la+Halle+1+5000+Namur',
    geo: null,
  },
  {
    id: 'grez', nom: 'Gecko Grez-Doiceau', ville: 'Grez-Doiceau', rue: 'Chaussée de Wavre 331', cp: '1390',
    tel: '010 / 68 07 02', telHref: '+3210680702',
    horaires: [
      lun,
      { jour: 'Mardi', creneaux: ['17 h 00 à 21 h 30'] },
      ...['Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'].map((jour) => ({ jour, creneaux: ['11 h 00 à 14 h 00', '17 h 00 à 21 h 30'] })),
    ],
    mode: ['Par téléphone ou en ligne, avec date et heure de retrait au choix', 'Le long de la chaussée de Wavre, en face du Colruyt', 'Ouvert aussi les jours fériés'],
    commandeEnLigne: 'https://order.geckothai.be/gecko-thai-kitchen-grez-doiceau/fr/menu',
    plan: 'https://www.google.com/maps/search/?api=1&query=Chauss%C3%A9e+de+Wavre+331+1390+Grez-Doiceau',
    geo: { lat: 50.7370936, lon: 4.6586679 },
  },
];
export const namur = adresses[0];
export const grez = adresses[1];

/** Horaires en minutes depuis minuit, jour 0 = lundi, pour le script « ouvert / retrait » (phase 2). */
export const creneauxMin = {
  namur: { 1: [[690, 870], [1050, 1290]], 2: [[690, 870], [1050, 1290]], 3: [[690, 870], [1050, 1290]], 4: [[690, 870], [1050, 1290]], 5: [[690, 870], [1050, 1290]] },
  grez: { 1: [[1020, 1290]], 2: [[660, 840], [1020, 1290]], 3: [[660, 840], [1020, 1290]], 4: [[660, 840], [1020, 1290]], 5: [[660, 840], [1020, 1290]], 6: [[660, 840], [1020, 1290]] },
} as Record<string, Record<number, number[][]>>;

export const valeurs = [
  { titre: 'Pas de précuit', texte: 'Les plats sont cuisinés avec des ingrédients frais, sans précuit ni réchauffé.' },
  { titre: 'Pas de réchauffé', texte: 'Ce que vous emportez est ce qui vient de sortir de la poêle.' },
  { titre: 'Plus ou moins épicé', texte: 'Les plats piquants sont marqués ; dites-le à la commande si vous voulez plus (ou moins) de piment.' },
];

export const equipe = [
  { nom: 'Noï, Sirikate, Yunaing', role: 'Accueil de Gecko Namur', photo: 'equipeNamur' },
  { nom: 'Hall, Nadee', role: 'Accueil de Gecko Grez-Doiceau', photo: 'equipeGrez' },
];

export const histoire = [
  'Gecko Namur existe depuis 2013, dans la vieille ville, rue piétonne. Grez-Doiceau en est le frère cadet, le long de la chaussée de Wavre.',
  '« Home made by Geckos », dit la maison. Soupes, salades, entrées, plats sautés et currys sont cuisinés avec des ingrédients frais, sans précuit ni réchauffé.',
  'Le repas commandé est normalement prêt à emporter dans la demi-heure. À Namur, on peut aussi s\'asseoir à quelques tables, et dehors en été.',
];

export const traiteur = {
  titre: 'Repas festifs sur mesure',
  texte: 'Gecko prépare aussi des repas de fête à Namur et dans le Brabant wallon (Wavre, Grez-Doiceau). Écrivez-nous ou appelez l\'une des deux adresses.',
};

export const carteEnLigne = grez.commandeEnLigne!;
