// Source unique : data/avocats/helius-avocats/{donnees.json,dossier.md,site-actuel/textes}. Rien d'inventé.
export const u = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p}`;
/** Typographie française : espaces insécables. */
export const fr = (s: string) => s.replace(/ ([:;?!»%€])/g, '\u00a0$1').replace(/« /g, '«\u00a0');

export const cabinet = {
  nom: 'Helius Avocats',
  rue: 'Rue Henri Lemaître 86',
  ville: '5000 Namur',
  tel: '+32 81 22 64 53',
  telHref: 'tel:+3281226453',
  email: 'info@helius-avocats.be',
  bce: '1035.286.146',
  tva: 'BE1035.286.146',
  itineraire: 'https://www.google.com/maps/search/?api=1&query=Rue+Henri+Lema%C3%AEtre+86%2C+5000+Namur',
  deontologie: 'https://avocats.be/deontologie',
  aide: 'https://avocats.be/aide-juridique',
  accroche: 'Helius conseille et défend les entreprises, les administrations ainsi que les particuliers.',
};

export const nav = [
  { href: 'notre-cabinet/', label: 'Notre cabinet' },
  { href: 'nos-competences/', label: 'Nos compétences' },
  { href: 'faqs/', label: 'Questions fréquentes' },
  { href: 'contact/', label: 'Contact' },
];

export const avocats = [
  {
    id: 'eve-ramaekers',
    nom: 'Eve Ramaekers',
    affiche: 'Eve Ramaekers, Ph.D.',
    titre: 'Avocate',
    barreau: 'Barreau de Namur-Dinant',
    email: 'e.ramaekers@helius-avocats.be',
    mobile: null as string | null,
    bce: '0792.758.036' as string | null,
    photo: { nom: 'eve', petit: 400, grand: 800, w: 800, h: 1063 },
    matieres: [
      'Droit de l’immobilier (droit des biens et droit de la construction)',
      'Droit administratif (urbanisme, environnement, marchés publics et aides d’État)',
    ],
    aideJuridique: true,
    bio: [
      'Eve Ramaekers est titulaire d’un doctorat en sciences économiques et d’un master en droit.',
      'Elle traite de dossiers qui relèvent du droit de l’immobilier (droit des biens et droit de la construction) et du droit administratif (urbanisme, environnement, marchés publics et aides d’État).',
      'La pratique de ces dernières matières s’inscrit dans la perspective de ses cours et travaux universitaires liés notamment aux politiques publiques et à l’économie publique. En effet, avant de se consacrer à la profession d’avocate, elle a enseigné et mené des recherches tant à l’étranger (USA, UK, France, Canada, Inde) qu’en Belgique (Université de Namur et Université catholique de Louvain).',
    ],
  },
  {
    id: 'gilles-vandermeeren',
    nom: 'Gilles Vandermeeren',
    affiche: 'Gilles Vandermeeren',
    titre: 'Avocat',
    barreau: 'Barreau de Namur-Dinant',
    email: 'g.vandermeeren@helius-avocats.be',
    mobile: '+32 495 92 46 29' as string | null,
    bce: null as string | null,
    photo: { nom: 'gilles', petit: 400, grand: 728, w: 728, h: 935 },
    matieres: [
      'Droit communal',
      'Droit de l’urbanisme et de l’environnement',
      'Contrats publics & PPPs',
      'Droit des biens',
      'Droit des marchés publics',
      'Droit administratif',
      'Droit de la construction',
    ],
    aideJuridique: false,
    bio: [
      'Gilles Vandermeeren intervient aussi bien au stade non contentieux d’un dossier (élaboration d’un contrat d’entreprise ou d’architecte, d’un dossier de demande de permis, etc.) qu’en cas de litige devant les cours et tribunaux (réclamations, sols pollués, vices de construction, responsabilité professionnelle, expertises) ou le Conseil d’État (permis d’urbanisme, d’urbanisation, d’environnement, SAR, certification, etc.).',
      'Ses matières privilégiées l’ont conduit à développer une pratique assidue du droit communal et du droit de l’urbanisme et de l’environnement et, ensuite, des contrats publics & PPPs.',
      'Il conseille les administrations et assiste les entrepreneurs ou les particuliers. Il intervient lors de colloques et publie régulièrement.',
    ],
  },
];

export const modes = [
  { titre: 'Consultance', texte: 'Nous mettons en œuvre nos compétences et notre expérience afin de vous aider à réaliser vos projets. Nous vous guidons dans vos choix. Nous rédigeons ou analysons vos contrats ou documents de marché.' },
  { titre: 'Procédures et recours administratifs', texte: 'Nous vous aidons à monter vos dossiers. Nous introduisons les recours administratifs ou contentieux devant le Conseil d’État ou toute autre juridiction administrative pour contester les décisions rendues par les autorités administratives.' },
  { titre: 'Négocier', texte: 'Nous vous assistons pour dégager une solution équilibrée en cas de litige, notamment dans le cadre des modes alternatifs de règlement des conflits comme la médiation ou l’arbitrage.' },
  { titre: 'Litiges complexes', texte: 'Nous assurons la défense de vos intérêts devant les cours et tribunaux judiciaires.' },
];

// « qui » : les mots de la fiche de chaque personne, jamais un libellé composé (déontologie § 3).
const eveAdm = (x: string) => ['eve-ramaekers', `droit administratif (${x})`] as const;
const gil = (x: string) => ['gilles-vandermeeren', x] as const;
export const matieres = [
  {
    id: 'droit-administratif', nom: 'Droit administratif',
    qui: [['eve-ramaekers', 'droit administratif'], gil('droit administratif')],
    texte: 'L’action administrative est complexe tant pour les citoyens et les entreprises que pour les administrations elles-mêmes. Elle est à l’origine d’un contentieux abondant qui touche la forme ou la procédure suivie ainsi que les droits mis en œuvre. Des atteintes peuvent être portées, non seulement aux droits subjectifs du citoyen, mais également à ses intérêts légitimes.',
    situations: ['Préparation des dossiers de demande', 'Choix des procédures', 'Motivation des décisions', 'Accès aux documents et transparence', 'Expropriation', 'Contacts avec les administrations', 'Responsabilité des pouvoirs publics', 'Recours internes et procédures devant le Conseil d’État', 'Ombudsman', 'Économie publique, aides d’État'],
  },
  {
    id: 'droit-immobilier', nom: 'Droit immobilier',
    qui: [['eve-ramaekers', 'droit de l’immobilier (droit des biens et droit de la construction)'], gil('droit des biens, droit de la construction')],
    texte: 'Les différentes sortes d’immeubles qui nous entourent sont dotés d’un régime juridique propre. C’est le droit immobilier qui indique quels sont les droits dont on peut disposer. Il compte parmi les branches les plus anciennes du droit. Il a été profondément réformé par le livre 3 du Code civil. Le droit immobilier est la clé de compréhension de nombreuses disciplines juridiques qui reposent sur lui parmi lesquelles le droit de la construction, le droit de l’urbanisme, le droit des marchés publics, les règles en matière de voirie.',
    situations: ['Contrats de vente', 'Démembrements et RDA', 'Promotion et copropriétés', 'Droit de la construction', 'Saisie', 'Servitudes', 'Conflits de voisinage', 'Responsabilité des édificateurs et expertise', 'Contrats d’architecte', 'Procédure devant les juridictions civiles'],
  },
  {
    id: 'marches-publics', nom: 'Marchés publics',
    qui: [eveAdm('marchés publics'), gil('droit des marchés publics, contrats publics & PPPs')],
    texte: 'Le droit des marchés publics règle la manière dont les pouvoirs publics font l’acquisition de produits, de services et de travaux. Il couvre des domaines variés tels que la construction, l’immobilier, l’informatique, la santé, le mobilier urbain, le transport, l’aide et les services aux personnes, les formations professionnelles, l’énergie. Avec les concessions domaniales et les partenariats publics-privés (PPPs), il fait partie du droit des contrats publics. Plus généralement, le droit de la commande publique est un droit en perpétuelle mutation sous l’influence du droit européen et d’une jurisprudence abondante à travers lesquels ont été dégagés de grands principes directeurs comme la concurrence, l’égalité et la transparence. Les procédures sont complexes tant en ce qui concerne le choix des partenaires économiques que l’exécution des contrats.',
    situations: ['Contrats, marchés publics et PPPs', 'Mesures d’office et autres sanctions', 'Choix de la procédure & conception des documents de marché', 'Analyse des offres et motivation du rapport d’attribution', 'Commande publique', 'Secteurs classiques et spéciaux', 'Subventions', 'Avis de marché', 'Concessions', 'Contentieux', 'Respect de normes environnementales, sociales et du travail (DNSH)'],
  },
  {
    id: 'urbanisme', nom: 'Urbanisme',
    qui: [eveAdm('urbanisme'), gil('droit de l’urbanisme et de l’environnement')],
    texte: 'Les pouvoirs publics sont chargés de la structuration spatiale du territoire et de l’affectation des sols et ce, à travers différents instruments permettant tantôt d’énoncer des objectifs à atteindre ou des principes à respecter, tantôt de mettre en œuvre concrètement les règles d’urbanisme, à savoir principalement les permis d’urbanisme et d’urbanisation, les certificats d’urbanisme ainsi que les contrôles et sanctions des infractions.',
    situations: ['Bâtiments classés (AWAP)', 'Démarches préparatoires', 'Enquêtes publiques', 'Infractions et régularisations', 'Permis d’urbanisation (anciennement permis de lotir)', 'Autorisations de voiries', 'Permis d’urbanisme et de constructions groupées', 'Recours contre les décisions sur les permis', 'Sites à réaménager et périmètres de remembrement urbain', 'Implantations commerciales'],
  },
  {
    id: 'environnement', nom: 'Environnement',
    qui: [eveAdm('environnement'), gil('droit de l’urbanisme et de l’environnement')],
    texte: 'Branche du droit qui régit la protection, la conservation et la gestion des ressources naturelles et des écosystèmes. Il vise à prévenir et à remédier aux dommages environnementaux par le biais de règlements et de normes juridiques. Il recouvre de nombreuses problématiques telles que celles des établissements classés, du développement des énergies renouvelables, la gestion des déchets, la lutte contre le bruit, la protection des sols, etc.',
    situations: ['Permis d’environnement et permis unique', 'Évaluation des incidences', 'Démarches préparatoires et suivi de la procédure', 'Natura 2000', 'Établissements classés', 'Infractions', 'Déclaration environnementale', 'Normes légales', 'Pollution des sols, gestion et assainissement', 'Gestion des terres', 'Déchets', 'Recours contre les décisions sur les permis'],
  },
  {
    id: 'droit-communal', nom: 'Droit communal',
    qui: [gil('droit communal')],
    texte: 'Les communes sont devenues la première interface entre le citoyen et les pouvoirs publics. Le droit communal encadre les relations entre les autorités locales et les citoyens, ainsi que la gestion des affaires locales. C’est un domaine pluridisciplinaire.',
    situations: ['Sanctions administratives', 'Tutelle', 'Voiries', 'Réglementation incendie', 'Régies communales et fabriques d’église', 'Responsabilité pénale des mandataires', 'Taxes communales', 'Logement et colocation', 'Polices et arrêtés du bourgmestre', 'Responsabilité extra-contractuelle de la commune et de ses agents', 'Cours d’eau non navigables', 'Concessions et autorisations domaine public'],
  },
];
export const avocat = (id: string) => avocats.find((a) => a.id === id)!;
