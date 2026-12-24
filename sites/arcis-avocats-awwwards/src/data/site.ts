// Contenu du site : uniquement des faits de data/avocats/arcis-avocats/ (donnees.json, dossier.md, site-actuel/textes/).
import publications from './publications.json';

export const cabinet = {
  nom: 'ARCIS', // site, logo
  nomLong: 'Arcis Avocats',
  rue: 'Rue du Lombard 21', // site, annuaire, BCE
  ville: '5000 Namur',
  geo: { lat: 50.4638516, lon: 4.8699309 }, // donnees.json > geo
  itineraire: 'https://www.openstreetmap.org/search?query=Rue%20du%20Lombard%2021%2C%205000%20Namur',
  langues: ['Français'],
};

export const liens = {
  deontologie: 'https://avocats.be/deontologie',
  aide: 'https://avocats.be/aide-juridique',
  annuaire: 'https://avocats.be/trouver-une-avocate',
};

export const avocates = [
  {
    cle: 'hp',
    nom: 'Hélène Preumont',
    court: 'Me\u00a0Preumont',
    tel: '+32472867204',
    telAff: '0472\u00a086\u00a072\u00a004',
    email: 'h.preumont@avocat.be',
    bce: '0562.716.893',
    whatsapp: null as string | null,
    // annuaire AVOCATS.BE : barreau de Namur-Dinant ; titre : fiche du cabinet et annuaire
    titre: 'Titre de spécialiste en droit du travail et en droit de la sécurité sociale, attribué par le Conseil de l’Ordre des avocats du barreau de Namur.',
    formation: [
      'Baccalauréat en droit, Université de Namur',
      'Master en droit à finalité spécialisée «\u00a0justice civile et pénale\u00a0», Université catholique de Louvain-la-Neuve, 2013, avec distinction',
      'Master complémentaire en droit public immobilier et droit de l’environnement, Facultés universitaires Saint-Louis, 2013-2014, grande distinction',
    ],
    parcours: [
      'Début de carrière en octobre 2014 au barreau de Namur, dans un cabinet pratiquant essentiellement le droit social.',
      'En 2020, elle rejoint un cabinet plus généraliste, pour se perfectionner dans d’autres domaines du droit.',
    ],
  },
  {
    cle: 'cd',
    nom: 'Coralie Devies',
    court: 'Me\u00a0Devies',
    tel: '+32494909925',
    telAff: '0494\u00a090\u00a099\u00a025',
    email: 'c.devies@avocat.be',
    bce: '0561.792.722',
    whatsapp: 'https://wa.me/32494909925' as string | null, // site
    titre: null as string | null,
    formation: ['Master en droit, Université catholique de Louvain (UCL), 2013, avec distinction'],
    parcours: [
      'Entrée au barreau de Namur en 2014. Elle travaille d’abord, comme stagiaire puis collaboratrice, dans un cabinet traitant essentiellement des dossiers en droit social.',
      'Elle rejoint ensuite, comme collaboratrice, un cabinet pratiquant toutes les matières du droit civil.',
    ],
  },
];

// Liste, groupes et attributions : pages /practices/ et fiches des avocates.
const hp = 'Hélène Preumont';
const cd = 'Coralie Devies';
export const groupes = [
  { id: 'social', nom: 'Droit social', matieres: [
    { id: 'travail', nom: 'Droit du travail', qui: [hp, cd] },
    { id: 'fonction-publique', nom: 'Droit de la fonction publique', qui: [] as string[] },
    { id: 'penal-social', nom: 'Droit pénal social', qui: [] as string[] },
    { id: 'securite-sociale', nom: 'Droit de la sécurité sociale', qui: [hp, cd] },
  ] },
  { id: 'civil', nom: 'Droit civil', matieres: [
    { id: 'droit-civil', nom: 'Droit civil', qui: [cd] },
    { id: 'construction', nom: 'Droit de la construction', qui: [hp, cd] },
    { id: 'familial', nom: 'Droit familial', qui: [cd] },
    { id: 'jeunesse', nom: 'Droit de la jeunesse', qui: [cd] },
    { id: 'biens', nom: 'Droit des biens', qui: [hp, cd] },
  ] },
  { id: 'autres', nom: 'Autres matières', matieres: [
    { id: 'roulage', nom: 'Droit du roulage', qui: [hp] },
    { id: 'entreprises', nom: 'Droit des entreprises', qui: [hp] },
    { id: 'insolvabilite', nom: 'Insolvabilité des entreprises et de la personne', qui: [hp] },
  ] },
];
export const matieresDe = (nom: string) => groupes.flatMap((g) => g.matieres).filter((m) => m.qui.includes(nom));

// Accueil du site actuel, sans les superlatifs ni les promesses.
export const valeurs = [
  ['Efficacité', 'Nous nous efforçons de gérer vos dossiers rapidement, d’anticiper et de trouver des solutions juridiques adaptées à chaque situation.'],
  ['Écoute', 'Nous prenons le temps de vous écouter avec empathie pour cerner vos besoins et vous conseiller personnellement.'],
  ['Transparence', 'Nous vous tenons informés à chaque étape de l’avancement de votre dossier.'],
  ['Équité', 'Nous traitons chaque dossier avec le même engagement.'],
  ['Pluridisciplinarité', 'Nos compétences variées nous permettent d’intervenir dans différents domaines du droit.'],
  ['Disponibilité', 'Nous nous rendons disponibles pour nos clients et répondons à leurs demandes.'],
];

export const credit = 'Photographe\u00a0: SophieLex'; // mentions légales du cabinet (photos en robe)
export { publications };
