// Source de chaque fait : data/avocats/derenne-associes/donnees.json et site-actuel/textes/ (lus le 24/12/2026).
// Aucun contenu illustratif. Provenance en commentaire, jamais affichée.

export const cabinet = {
  nom: 'Derenne & Associés', // derenne.law
  societe: 'SRL Derenne & Associés', // BCE 0444.337.796 ; annuaire « SRL DERENNE et associés »
  rue: 'Rue Galliot 15/5', // /contact/
  cp: '5000',
  localite: 'Namur',
  tel: '081 22 45 74',
  telHref: 'tel:+3281224574',
  email: 'info@derenne.law',
  rdv: 'Consultations uniquement sur rendez-vous', // /contact/
  acces: 'À deux pas de la gare et du nouveau palais de justice.', // accueil
  carte: 'https://www.openstreetmap.org/search?query=Rue%20Galliot%2015%2C%205000%20Namur',
  linkedin: 'https://www.linkedin.com/company/derenne-associ%C3%A9s/',
  facebook: 'https://web.facebook.com/derenneetassocies/',
};

export interface Avocat {
  slug: string;
  prenom: string;
  nom: string;
  titre: 'Avocat associé' | 'Avocat collaborateur' | 'Avocate collaboratrice' | 'Avocate associée';
  inscription: string; // libellé affiché
  matieres: string[]; // mots de la fiche de CETTE personne
  cv: string[]; // /equipe/
}

// Titres au masculin : libellés mêmes de la page Équipe (« Avocats associés », « Avocats collaborateurs »).
export const avocats: Avocat[] = [
  {
    slug: 'michel-derenne', prenom: 'Michel', nom: 'Derenne', titre: 'Avocat associé',
    inscription: 'au Barreau de Namur depuis 1974', // /equipe/ (statut actuel a_verifier : RAPPORT.md)
    matieres: [],
    cv: [
      'Licencié en droit (1974) de l’UCL',
      'Membre à plusieurs reprises du Conseil de l’Ordre et Bâtonnier du Barreau de Namur de 2002 à 2004',
      'Juge suppléant au Tribunal de Police de Namur',
      'Cofondateur de la société Derenne & Associés en juin 1991',
    ],
  },
  {
    slug: 'david-lefevre', prenom: 'David', nom: 'Lefèvre', titre: 'Avocat associé',
    inscription: 'Barreau de Namur-Dinant', // annuaire
    matieres: ['Responsabilité, assurances, circulation routière', 'Droit de la famille', 'Droit social'],
    cv: [
      'Spécialiste en droit de la responsabilité, assurances et circulation routière (titre reconnu par Avocats.be)',
      'Avocat au Barreau de Huy à partir de 1998, avant de rejoindre le Barreau de Namur en 2014',
      'Licencié en droit de l’UCL (1998)',
      'Ancien président du Bureau d’Aide Juridique de Huy, trésorier et membre du Conseil de l’Ordre de Huy',
      'Juge de Paix suppléant',
      'Administrateur de plusieurs ASBL',
    ],
  },
  {
    slug: 'andrea-cataldo', prenom: 'Andrea', nom: 'Cataldo', titre: 'Avocat associé',
    inscription: 'Barreau de Namur-Dinant',
    matieres: ['Responsabilité, assurances, circulation routière'],
    cv: [
      'Spécialiste en droit de la responsabilité, assurances et circulation routière (titre reconnu par Avocats.be)',
      'Avocat au Barreau de Namur depuis 2011',
      'Maître de conférences à l’Université de Namur (droit des obligations et des contrats)',
      'Master en droit (2010) et Master complémentaire en notariat (2011) de l’UCL',
      'Attestation de formation à la procédure de cassation en matière pénale',
      'Membre du comité de rédaction du Pli Juridique',
      'Ancien membre du Conseil de l’Ordre',
      'Ancien commissaire de la Conférence du Jeune Barreau de Namur',
      'Parle couramment le français, l’italien et l’anglais',
    ],
  },
  {
    slug: 'lydie-potelle', prenom: 'Lydie', nom: 'Potelle', titre: 'Avocat collaborateur',
    inscription: 'Barreau de Namur-Dinant',
    matieres: ['Circulation routière', 'Réparation du dommage', 'Assurances', 'Responsabilité civile', 'Responsabilité, assurances, circulation routière'],
    cv: [
      'Avocat au Barreau de Namur depuis 2020',
      'Master en gestion à finalité spécialisée en droit de l’ULiège (2019)',
      'Master en droit à finalité spécialisée en gestion (ULiège 2020)',
      'Certificat universitaire en droit des assurances (UCL 2021)',
      'Commissaire de la Conférence du Jeune Barreau de Namur',
    ],
  },
  {
    slug: 'macha-vanhooland', prenom: 'Macha', nom: 'Vanhooland', titre: 'Avocat collaborateur',
    inscription: 'Barreau de Namur-Dinant',
    matieres: ['Responsabilité civile', 'Assurances', 'Réparation du dommage', 'Circulation routière', 'Droit de la jeunesse'],
    cv: [
      'Avocat au Barreau de Namur depuis 2021',
      'Master en droit à finalité spécialisée Justice civile et pénale de l’UCL (2020)',
      'Master de spécialisation en notariat (UCL 2021)',
      'Certificat universitaire en droit des assurances (UCL 2022)',
    ],
  },
  {
    slug: 'marine-tooth', prenom: 'Marine', nom: 'Tooth', titre: 'Avocat collaborateur',
    inscription: 'Barreau de Namur-Dinant',
    matieres: [],
    cv: [
      'Avocat au Barreau de Namur depuis 2022',
      'Master en droit à finalité spécialisée Justice civile et pénale de l’UCL, options assurances et accidents & responsabilité (2022)',
    ],
  },
  {
    slug: 'adrien-beine', prenom: 'Adrien', nom: 'Beine', titre: 'Avocat collaborateur',
    inscription: 'Barreau de Namur-Dinant',
    matieres: [],
    cv: [
      'Avocat au Barreau de Namur depuis 2023',
      'Master en droit à finalité spécialisée Justice civile et pénale de l’UCL, options accidents & responsabilités (2022)',
      'Master de spécialisation en droit social (ULB 2023)',
      'Certificat universitaire en droit des assurances (UCL 2024)',
    ],
  },
];

export const secretariat = [
  { slug: 'raoua-ketata', nom: 'Raoua Ketata', titre: 'Office manager' },
  { slug: 'stephanie-crefcoeur', nom: 'Stéphanie Crefcoeur', titre: 'Secrétaire juridique' },
];

export interface Matiere {
  id: string;
  nom: string;
  texte: string; // texte du cabinet, page de la matière
  situations: string[];
  qui: { slug: string; libelle: string }[]; // libellé = mots de la fiche de la personne
}

const RAC = 'Responsabilité, assurances, circulation routière';

export const matieres: Matiere[] = [
  {
    id: 'responsabilite', nom: 'Responsabilité',
    texte: 'Que vous soyez confronté à un accident, une erreur, une faute professionnelle ou à une situation de responsabilité sans faute, notre cabinet vous accompagne pour anticiper les risques et résoudre les litiges.',
    situations: ['Accidents', 'Responsabilité pour faute ou sans faute', 'Responsabilité en matière de construction', 'Responsabilité médicale', 'Responsabilités professionnelles', 'Troubles de voisinage'],
    qui: [
      { slug: 'david-lefevre', libelle: RAC }, { slug: 'andrea-cataldo', libelle: RAC },
      { slug: 'lydie-potelle', libelle: 'Responsabilité civile' }, { slug: 'macha-vanhooland', libelle: 'Responsabilité civile' },
    ],
  },
  {
    id: 'assurances', nom: 'Assurances',
    texte: 'Sollicités tant pour le conseil que pour la gestion des litiges, nous accompagnons particuliers, entreprises et professionnels du secteur à chaque étape, de la souscription d’une assurance à la résolution d’un contentieux.',
    situations: ['RC auto et dégâts matériels', 'RC exploitation', 'RC immeuble', 'RC vie privée et familiale', 'Assurance incendie', 'Protection juridique ou « défense en justice »'],
    qui: [
      { slug: 'david-lefevre', libelle: RAC }, { slug: 'andrea-cataldo', libelle: RAC },
      { slug: 'lydie-potelle', libelle: 'Assurances' }, { slug: 'macha-vanhooland', libelle: 'Assurances' },
    ],
  },
  {
    id: 'circulation-routiere', nom: 'Circulation routière',
    texte: 'Notre équipe accompagne aussi bien les personnes mises en cause pour une infraction que les victimes d’accidents de la route.',
    situations: ['Défense pénale', 'Infractions au code de la route', 'Indemnisation des victimes', 'Procédure devant le Tribunal de Police'],
    qui: [
      { slug: 'david-lefevre', libelle: RAC }, { slug: 'andrea-cataldo', libelle: RAC },
      { slug: 'lydie-potelle', libelle: 'Circulation routière' }, { slug: 'macha-vanhooland', libelle: 'Circulation routière' },
    ],
  },
  {
    id: 'reparation-du-dommage', nom: 'Réparation du dommage',
    texte: 'Notre cabinet évalue votre dossier et vous accompagne à chaque étape pour faire valoir vos intérêts.',
    situations: ['Dommage corporel', 'Dommage matériel', 'Demande et suivi d’expertises médicales ou autres', 'Accidents du travail', 'Assurance maladie-invalidité'],
    qui: [
      { slug: 'lydie-potelle', libelle: 'Réparation du dommage' }, { slug: 'macha-vanhooland', libelle: 'Réparation du dommage' },
    ],
  },
  {
    id: 'contrats-obligations', nom: 'Contrats & obligations',
    texte: 'Nous conseillons et représentons particuliers, entrepreneurs et entreprises pour la gestion de leurs contrats et obligations légales.',
    situations: ['Droit des obligations', 'Baux (résidence principale, baux commerciaux, etc.)', 'Litiges immobiliers (vente, copropriété etc.)', 'Récupérations de créances, saisies et voies d’exécution', 'Droit de la construction', 'Droit des biens'],
    qui: [], // aucun avocat nommé pour cette matière
  },
];

// Matières des fiches sans page matière : listées en fin de page Matières.
export const autresMatieres = [
  { nom: 'Droit de la famille', slug: 'david-lefevre' },
  { nom: 'Droit social', slug: 'david-lefevre' },
  { nom: 'Droit de la jeunesse', slug: 'macha-vanhooland' },
];

// /informations/mission-de-lavocat/ : mots du cabinet.
export const mission = [
  { titre: 'Comprendre le problème', texte: 'L’avocat endosse le problème de son client et le fait sien. Pour y arriver, nous prenons le temps nécessaire de l’écoute, en recadrant le litige.' },
  { titre: 'Informer', texte: 'Donner de l’information au client est essentiel. Le client doit rester maître de son dossier et avoir une vision réaliste.' },
  { titre: 'Chercher la solution', texte: 'La solution doit être débattue avec le client pour que chaque décision soit prise en connaissance de cause. Éviter le procès est notre souci constant.' },
  { titre: 'Plaider s’il le faut', texte: 'Si le procès est inévitable, nous préparons le dossier en vue de le plaider. Les arguments discutés avec le client sont souvent débattus en équipe.' },
];

// /informations/publications/ (sélection en lien avec la responsabilité, références complètes).
export const publications = [
  'A. Cataldo, « Réforme du droit de la responsabilité civile extracontractuelle. Episode 12. Le concours de responsabilités. Petite incursion du contrat au pays du livre 6 », For. Ass., 2025, pp. 29-35.',
  'F. George, P. Colson, A. Cataldo et B. Fosseprez, Manuel de droit des obligations, Bruxelles, Larcier-Intersentia, 2024, 1078 pp.',
  'A. Cataldo et D. Lefèvre, « L’alcool au volant », Actualités en droit de la circulation, CUP, vol. 207, Limal, Anthemis, 2021, pp. 101-144.',
  'A. Cataldo et A. Putz, « Le lien causal, aujourd’hui et demain », Les grandes évolutions du droit des obligations, Limal, Anthemis, 2019, pp. 87-127.',
  'M. Derenne, « Dommage moral, deuil pathologique et deuil compliqué », Questions spéciales relatives à la réparation du dommage, Limal, Anthemis, 2017, pp. 185-203.',
];

export const avocatPar = (slug: string) => avocats.find((a) => a.slug === slug)!;
