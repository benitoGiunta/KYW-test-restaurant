// Données du cabinet : uniquement des faits de data/avocats/helius-avocats (site du cabinet, annuaire AVOCATS.BE, BCE).
export const cabinet = {
  nom: 'Helius Avocats',
  forme: 'société à responsabilité limitée',
  devise: 'Engagement - Innovation - Intégrité',
  barreau: 'Barreau de Namur-Dinant',
  rue: 'Rue Henri Lemaître 86',
  cp: '5000',
  commune: 'Namur',
  telephone: '+32 81 22 64 53',
  email: 'info@helius-avocats.be',
  bce: '1035.286.146',
  tva: 'BE1035.286.146',
  presentation: 'Nous sommes principalement actifs dans les domaines impliquant les administrations et le développement de projets immobiliers.',
  clients: 'Helius conseille et défend les entreprises, les administrations ainsi que les particuliers.',
};

export const liens = {
  deontologie: 'https://avocats.be/deontologie',
  aide: 'https://avocats.be/aide-juridique',
};

export const adresseLigne = () => `${cabinet.rue}, ${cabinet.cp} ${cabinet.commune}`;
export const telHref = (t: string = cabinet.telephone) => `tel:${t.replace(/[^+\d]/g, '')}`;
export const description = `${cabinet.nom}, cabinet d’avocats à ${cabinet.commune} : droit administratif et droit immobilier, pour les entreprises, les administrations et les particuliers.`;

export interface Avocat {
  id: string; prenom: string; nom: string; titre: string; email: string; mobile: string | null; bce: string | null;
  libelleMatieres: string; matieres: string[]; paragraphes: string[]; formation: string[]; aideJuridique: boolean;
  photo: string; autresMatieres?: string[];
}

export const avocats: Avocat[] = [
  {
    id: 'eve-ramaekers', prenom: 'Eve', nom: 'Ramaekers', titre: 'Avocate', email: 'e.ramaekers@helius-avocats.be',
    mobile: null, bce: '0792.758.036', libelleMatieres: 'Matières',
    matieres: [
      'Droit de l’immobilier (droit des biens et droit de la construction)',
      'Droit administratif (urbanisme, environnement, marchés publics et aides d’état)',
    ],
    paragraphes: [
      'Eve Ramaekers est titulaire d’un doctorat en sciences économiques et d’un master en droit.',
      'Elle traite de dossiers qui relèvent du droit de l’immobilier (droit des biens et droit de la construction) et du droit administratif (urbanisme, environnement, marchés publics et aides d’état).',
      'La pratique de ces dernières matières s’inscrit dans la perspective de ses cours et travaux universitaires liés notamment aux politiques publiques et à l’économie publique. En effet, avant de se consacrer à la profession d’avocate, elle a enseigné et mené des recherches tant à l’étranger (USA, UK, France, Canada, Inde) qu’en Belgique (Université de Namur et Université catholique de Louvain).',
    ],
    formation: ['Doctorat en sciences économiques', 'Master en droit'], aideJuridique: true,
    photo: 'photos/eve-ramaekers.webp',
  },
  {
    id: 'gilles-vandermeeren', prenom: 'Gilles', nom: 'Vandermeeren', titre: 'Avocat', email: 'g.vandermeeren@helius-avocats.be',
    mobile: '+32 495 92 46 29', bce: null, libelleMatieres: 'Matières préférentielles',
    matieres: ['Droit des biens', 'Droit de l’urbanisme et de l’environnement', 'Droit des marchés publics', 'Droit administratif', 'Droit de la construction'],
    autresMatieres: ['Droit communal', 'Contrats publics & PPPs'],
    paragraphes: [
      'Il intervient aussi bien au stade non contentieux d’un dossier (élaboration d’un contrat d’entreprise ou d’architecte, d’un dossier de demande de permis, etc.) qu’en cas de litige devant les cours et tribunaux (réclamations, sols pollués, vices de construction, responsabilité professionnelle, expertises) ou le Conseil d’État (permis d’urbanisme, d’urbanisation, d’environnement, SAR, certification, etc.).',
      'Ses matières privilégiées l’ont conduit à développer une pratique assidue du droit communal et du droit de l’urbanisme et de l’environnement et, ensuite, des contrats publics & PPPs.',
      'Il conseille les administrations et assiste les entrepreneurs ou les particuliers. Il intervient lors de colloques et publie.',
    ],
    formation: [], aideJuridique: false,
    photo: 'photos/gilles-vandermeeren.webp',
  },
];

export interface Matiere {
  id: string; nom: string; court: string; texte: string[]; situations: string[];
  // Libellé propre à la fiche de CHAQUE avocat listé (déontologie § 3).
  avocats: { id: string; libelle: string }[];
}

const E = 'eve-ramaekers';
const G = 'gilles-vandermeeren';

export const matieres: Matiere[] = [
  {
    id: 'droit-administratif', nom: 'Droit administratif',
    court: 'L’action administrative est complexe tant pour les citoyens et les entreprises que pour les administrations elles-mêmes. Elle est à l’origine d’un contentieux abondant qui touche la forme ou la procédure suivie ainsi que les droits mis en œuvre.',
    texte: ['Des atteintes peuvent être portées, non seulement aux droits subjectifs du citoyen, mais également à ses intérêts légitimes.'],
    situations: ['Préparation des dossiers de demande', 'Choix des procédures', 'Motivation des décisions', 'Accès aux documents et transparence', 'Expropriation', 'Contacts avec les administrations', 'Responsabilité des pouvoirs publics', 'Recours internes et procédures devant le Conseil d’État', 'Ombudsman', 'Économie publique, aides d’état'],
    avocats: [{ id: E, libelle: 'droit administratif' }, { id: G, libelle: 'droit administratif' }],
  },
  {
    id: 'droit-immobilier', nom: 'Droit immobilier',
    court: 'Les différentes sortes d’immeubles qui nous entourent sont dotés d’un régime juridique propre. C’est le droit immobilier qui indique quels sont les droits dont on peut disposer.',
    texte: ['Il compte parmi les branches les plus anciennes du droit et s’adapte aux exigences de son temps.', 'De nombreuses disciplines juridiques reposent sur le droit immobilier, parmi lesquelles le droit de la construction, le droit de l’urbanisme, le droit des marchés publics, les règles en matière de voirie.'],
    situations: ['Contrats de vente', 'Démembrements et RDA', 'Promotion et copropriétés', 'Droit de la construction', 'Saisie', 'Servitudes', 'Conflits de voisinage', 'Responsabilité des édificateurs et expertise', 'Contrats d’architecte', 'Procédure devant les juridictions civiles'],
    avocats: [{ id: E, libelle: 'droit de l’immobilier (droit des biens et droit de la construction)' }, { id: G, libelle: 'droit des biens, droit de la construction' }],
  },
  {
    id: 'marches-publics', nom: 'Marchés publics',
    court: 'Le droit des marchés publics règle la manière dont les pouvoirs publics font l’acquisition de produits, de services et de travaux. Les procédures sont complexes tant en ce qui concerne le choix des partenaires économiques que l’exécution des contrats.',
    texte: ['Il couvre des domaines variés tels que la construction, l’immobilier, l’informatique, la santé, le mobilier urbain, le transport, l’aide et les services aux personnes, les formations professionnelles, l’énergie.', 'Avec les concessions domaniales et les partenariats publics-privés (PPPs), il fait partie du droit des contrats publics.', 'Plus généralement, le droit de la commande publique évolue sous l’influence du droit européen et d’une jurisprudence abondante à travers lesquels ont été dégagés de grands principes directeurs comme la concurrence, l’égalité et la transparence.'],
    situations: ['Contrats, marchés publics et PPPs', 'Mesures d’office et autres sanctions', 'Choix de la procédure et conception des documents de marché', 'Analyse des offres et motivation du rapport d’attribution', 'Commande publique', 'Secteurs classiques et spéciaux', 'Subventions', 'Avis de marché', 'Concessions', 'Contentieux', 'Respect de normes environnementales, sociales et du travail (DNSH)'],
    avocats: [{ id: E, libelle: 'droit administratif (marchés publics)' }, { id: G, libelle: 'droit des marchés publics, contrats publics & PPPs' }],
  },
  {
    id: 'urbanisme', nom: 'Urbanisme',
    court: 'Les pouvoirs publics sont chargés de la structuration spatiale du territoire et de l’affectation des sols.',
    texte: ['Ils le font à travers différents instruments permettant tantôt d’énoncer des objectifs à atteindre ou des principes à respecter, tantôt de mettre en œuvre concrètement les règles d’urbanisme, à savoir principalement les permis d’urbanisme et d’urbanisation, les certificats d’urbanisme ainsi que les contrôles et sanctions des infractions.'],
    situations: ['Bâtiments classés (AWAP)', 'Démarches préparatoires', 'Enquêtes publiques', 'Infractions et régularisations', 'Permis d’urbanisation (anciennement permis de lotir)', 'Autorisations de voiries', 'Permis d’urbanisme et de constructions groupées', 'Recours contre les décisions sur les permis', 'Sites à réaménager et périmètres de remembrement urbain', 'Implantations commerciales'],
    avocats: [{ id: E, libelle: 'droit administratif (urbanisme)' }, { id: G, libelle: 'droit de l’urbanisme et de l’environnement' }],
  },
  {
    id: 'environnement', nom: 'Environnement',
    court: 'Le droit de l’environnement régit la protection, la conservation et la gestion des ressources naturelles et des écosystèmes. Il vise à prévenir et à remédier aux dommages environnementaux par le biais de règlements et de normes juridiques.',
    texte: ['Il recouvre de nombreuses problématiques telles que celles des établissements classés, du développement des énergies renouvelables, la gestion des déchets, la lutte contre le bruit, la protection des sols, etc.'],
    situations: ['Permis d’environnement et permis unique', 'Évaluation des incidences', 'Démarches préparatoires et suivi de la procédure', 'Natura 2000', 'Établissements classés', 'Infractions', 'Déclaration environnementale', 'Normes légales', 'Pollution des sols, gestion et assainissement', 'Gestion des terres', 'Déchets', 'Recours contre les décisions sur les permis'],
    avocats: [{ id: E, libelle: 'droit administratif (environnement)' }, { id: G, libelle: 'droit de l’urbanisme et de l’environnement' }],
  },
  {
    id: 'droit-communal', nom: 'Droit communal',
    court: 'Le droit communal encadre les relations entre les autorités locales et les citoyens, ainsi que la gestion des affaires locales. C’est un domaine pluridisciplinaire.',
    texte: ['Les communes sont devenues la première interface entre le citoyen et les pouvoirs publics.'],
    situations: ['Sanctions administratives', 'Tutelle', 'Voiries', 'Réglementation incendie', 'Régies communales et fabriques d’église', 'Responsabilité pénale des mandataires', 'Taxes communales', 'Logement et colocation', 'Polices et arrêtés du bourgmestre', 'Responsabilité extra-contractuelle de la commune et de ses agents', 'Cours d’eau non navigables', 'Concessions et autorisations du domaine public'],
    avocats: [{ id: G, libelle: 'droit communal' }],
  },
];

export const modes = [
  { titre: 'Consultance', texte: 'Nous vous guidons dans vos choix. Nous rédigeons ou analysons vos contrats ou documents de marché.' },
  { titre: 'Procédures et recours administratifs', texte: 'Nous vous aidons à monter vos dossiers. Nous introduisons les recours administratifs ou contentieux devant le Conseil d’État ou toute autre juridiction administrative pour contester les décisions rendues par les autorités administratives.' },
  { titre: 'Négocier', texte: 'Nous vous assistons pour dégager une solution équilibrée en cas de litige, notamment dans le cadre des modes alternatifs de règlement des conflits comme la médiation ou l’arbitrage.' },
  { titre: 'Litiges complexes', texte: 'Nous assurons la défense de vos intérêts devant les cours et tribunaux judiciaires.' },
];

export const honoraires = {
  methode: 'Les honoraires sont déterminés en fonction du temps consacré à l’affaire, sur la base d’un taux horaire dont il est convenu, conformément aux recommandations en la matière.',
  variation: 'Le taux horaire peut varier en fonction de la complexité du dossier, de l’urgence, du résultat obtenu, de la situation financière du client.',
  tva: 'Les avocats sont assujettis à la TVA. Les honoraires sont donc augmentés de cette taxe de 21 %.',
  frais: 'Il s’agit d’un taux « tout compris ». Helius n’ajoute pas de frais de dossier (ouverture, copies, etc). Seuls les débours sont portés en compte (frais de justice, d’huissier ou d’expert).',
  provision: 'Des demandes de provisions sont régulièrement adressées en fonction des prestations déjà réalisées et celles encore à prévoir. Helius adresse régulièrement un relevé détaillé des prestations accomplies.',
};

export const premierEntretien = 'Dès le premier entretien, nous examinons avec vous toutes les voies possibles pour solutionner votre problème.';

export const dimensions: Record<string, { largeur: number; hauteur: number }> = {
  'photos/eve-ramaekers.webp': { largeur: 800, hauteur: 1063 },
  'photos/gilles-vandermeeren.webp': { largeur: 728, hauteur: 935 },
  'photos/salle-de-reunion.webp': { largeur: 1200, hauteur: 1600 },
};
