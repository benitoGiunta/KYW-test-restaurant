// Données du cabinet ARCIS. Source unique : data/avocats/arcis-avocats/donnees.json et dossier.md.
import dims from './dimensions.json';
import pubs from './publications.json';

export const cabinet = {
  nom: 'Arcis Avocats',
  accroche: 'Efficacité, Écoute et Transparence',
  adresse: { rue: 'Rue du Lombard 21', cp: '5000', commune: 'Namur' },
  presentation: 'Associées depuis juillet 2023, nous avons fondé un cabinet à taille humaine pour offrir un service plus visible et accessible à notre clientèle, tout en couvrant divers domaines juridiques au service des particuliers et des entreprises.',
  histoire: [
    'En juillet 2023, Maître Preumont et Maître Devies forment une association. Le cabinet ARCIS est créé en juillet 2024.',
    '« Arcis » vient du mot latin « Arx », qui signifie « citadelle » : nos bureaux se trouvent au pied de la citadelle de Namur.',
  ],
  engagements: [
    'Nous prenons le temps de vous écouter afin de cerner vos besoins.',
    'Nous vous tenons informés à chaque étape de l’avancement de votre dossier.',
  ],
  valeurs: ['Efficacité', 'Écoute', 'Transparence', 'Équité', 'Pluridisciplinarité', 'Disponibilité'],
};

export interface Avocate {
  id: string; nom: string; court: string; photo: string; photoTravail: string; altTravail: string;
  telephone: string; tel: string; email: string; bce: string; whatsapp: string | null;
  inscription: string; specialiste: string | null; parcours: string[]; formation: string[];
}

export const avocates: Avocate[] = [
  {
    id: 'helene-preumont', nom: 'Hélène Preumont', court: 'Me Preumont',
    photo: 'photos/helene-preumont.webp', photoTravail: 'photos/preumont-dossier.webp', altTravail: 'Maître Hélène Preumont lit un dossier',
    telephone: '0472.86.72.04', tel: '+32472867204', email: 'h.preumont@avocat.be', bce: '0562.716.893', whatsapp: null,
    inscription: 'Avocate au barreau de Namur depuis octobre 2014',
    specialiste: 'Titre de spécialiste en droit du travail (nomenclature 10.1) et en droit de la sécurité sociale (nomenclature 10.2), attribué par le Conseil de l’Ordre des avocats du barreau de Namur.',
    parcours: [
      'Elle a débuté en octobre 2014 dans un cabinet pratiquant essentiellement le droit social. En 2020, elle a rejoint un cabinet plus généraliste, de manière à se perfectionner dans d’autres domaines du droit.',
      'En juillet 2023, elle s’associe avec Maître Coralie Devies.',
    ],
    formation: [
      'Baccalauréat en droit, Université de Namur',
      'Master en droit à finalité spécialisée « justice civile et pénale », Université Catholique de Louvain-la-Neuve, 2013, avec distinction',
      'Master complémentaire en droit public immobilier et droit de l’environnement, Facultés Universitaires de Saint-Louis, 2013-2014, grande distinction',
    ],
  },
  {
    id: 'coralie-devies', nom: 'Coralie Devies', court: 'Me Devies',
    photo: 'photos/coralie-devies.webp', photoTravail: 'photos/devies-ordinateur.webp', altTravail: 'Maître Coralie Devies à son ordinateur',
    telephone: '0494.90.99.25', tel: '+32494909925', email: 'c.devies@avocat.be', bce: '0561.792.722', whatsapp: 'https://wa.me/32494909925',
    inscription: 'Avocate au barreau de Namur depuis 2014',
    specialiste: null,
    parcours: [
      'Elle a d’abord travaillé dans un cabinet traitant essentiellement des dossiers en droit social, comme stagiaire puis comme collaboratrice. Elle a ensuite travaillé, comme collaboratrice, dans un cabinet pratiquant toutes les matières du droit civil.',
      'En juillet 2023, elle devient l’associée de Maître Preumont.',
    ],
    formation: ['Master en droit, Université Catholique de Louvain (UCL), 2013, avec distinction'],
  },
];

export const groupes = [
  { id: 'social', nom: 'Droit social' },
  { id: 'civil', nom: 'Droit civil' },
  { id: 'autres', nom: 'Autres matières' },
];

const P = 'helene-preumont', D = 'coralie-devies';
export const matieres = [
  { id: 'travail', groupe: 'social', nom: 'Droit du travail', avocates: [P, D] },
  { id: 'fonction-publique', groupe: 'social', nom: 'Droit de la fonction publique', avocates: [] },
  { id: 'penal-social', groupe: 'social', nom: 'Droit pénal social', avocates: [] },
  { id: 'securite-sociale', groupe: 'social', nom: 'Droit de la sécurité sociale', avocates: [P, D] },
  { id: 'civil', groupe: 'civil', nom: 'Droit civil', avocates: [D] },
  { id: 'construction', groupe: 'civil', nom: 'Droit de la construction', avocates: [P, D] },
  { id: 'familial', groupe: 'civil', nom: 'Droit familial', avocates: [D] },
  { id: 'jeunesse', groupe: 'civil', nom: 'Droit de la jeunesse', avocates: [D] },
  { id: 'biens', groupe: 'civil', nom: 'Droit des biens', avocates: [P, D] },
  { id: 'roulage', groupe: 'autres', nom: 'Droit du roulage', avocates: [P] },
  { id: 'entreprises', groupe: 'autres', nom: 'Droit des entreprises', avocates: [P] },
  { id: 'insolvabilite', groupe: 'autres', nom: 'Insolvabilité des entreprises et de la personne', avocates: [P] },
];

// Titres courts des publications, dans l'ordre de publications.json.
const titres = [
  'Implication du licenciement pour motif grave en matière de reclassement professionnel',
  'Le règlement provisoire de la situation des parties…',
  'Éco-chèques électroniques : vers la simplification administrative',
  'Se préparer aux élections sociales',
  'Allocation pour les aidants proches indépendants…',
  'Mandat et charge de la preuve…',
  'La lésion subie à la suite d’un accident de vie privée…',
  'La prescription et le contentieux judiciaire',
  'La responsabilité du gestionnaire d’ASBL sous contrat de travail…',
  'Du renversement de la présomption de causalité…',
  'Éco-chèques : l’achat des produits et services n’est plus le seul visé',
  'La prescription fait mouche',
  'Rupture du contrat avant la fin de la période couverte par les subsides…',
  'La quittance pour solde de tout compte…',
  'Charte de l’assuré social',
  'Les accidents du travail : de la réparation à la prévention',
  'Motif grave et délai de trois jours\u00a0? Gare à la preuve\u00a0!',
  'Regards de droit social sur l’économie collaborative',
  'Une même source de handicap doit être prise en considération…',
  'De l’équité et des principes généraux du droit en droit du travail belge',
  'La rémunération des heures supplémentaires du personnel de confiance',
  'Renforcement de la croissance économique et de la cohésion sociale\u00a0?',
  'La souffrance au travail sous l’angle de l’assurance maladie-invalidité',
  'La preuve en droit du travail…',
  'Crédit-temps : vers l’égalité salariale femme-homme\u00a0?',
  'Le chèque-consommation : aide ou démagogie\u00a0?',
  'Le bail dans tous ses états',
  'Expertise. Vision transversale et pratique en droit',
  'Les jeunes et le droit…',
  'Responsabilité et numérique',
];
export const publications = pubs.map((p, i) => ({ ...p, titre: titres[i] }));

export const liens = {
  deontologie: 'https://avocats.be/deontologie',
  aide: 'https://avocats.be/aide-juridique',
};

export const dimensions: Record<string, { largeur: number; hauteur: number }> = dims;
export const description = 'Arcis Avocats : Hélène Preumont et Coralie Devies, avocates au barreau de Namur. Droit social, droit civil et autres matières, Rue du Lombard 21.';
export const adresseLigne = () => `${cabinet.adresse.rue}, ${cabinet.adresse.cp} ${cabinet.adresse.commune}`;
