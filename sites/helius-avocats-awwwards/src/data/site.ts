// Données : data/avocats/helius-avocats/donnees.json, dossier.md et site-actuel/textes/. Rien d'inventé.
import type { ImageMetadata } from 'astro';
import eve from '../assets/photos/eve-ramaekers.jpg';
import gilles from '../assets/photos/gilles-vandermeeren.jpg';
import salle from '../assets/photos/salle.jpg';
import contact from '../assets/photos/contact.jpg';

export const photos = {
  salle: { src: salle, alt: 'Salle de réunion du cabinet, vue par une porte à panneaux entrouverte' },
  contact: { src: contact, alt: 'Lampe noire sur un meuble en bois, à côté d’une chaise où est posée une robe d’avocat' },
};

export const cabinet = {
  nom: 'Helius Avocats', // site, BCE
  forme: 'Société à responsabilité limitée', // BCE
  bce: '1035.286.146', // BCE
  tva: 'BE1035.286.146', // BCE
  rue: 'Rue Henri Lemaître 86', // site, BCE
  cp: '5000',
  localite: 'Namur',
  tel: '+32 81 22 64 53', // site
  telHref: 'tel:+3281226453',
  email: 'info@helius-avocats.be', // site, BCE
  site: 'https://helius-avocats.be',
  devise: 'Engagement - Innovation - Intégrité', // site
  public: 'Helius conseille et défend les entreprises, les administrations ainsi que les particuliers.', // site
  actifs: 'Nous sommes principalement actifs dans les domaines impliquant les administrations et le développement de projets immobiliers.', // site
  premierEntretien: 'Dès le premier entretien, nous examinons avec vous toutes les voies possibles pour solutionner votre problème.', // FAQ
  carte: 'https://www.openstreetmap.org/search?query=Rue%20Henri%20Lema%C3%AEtre%2086%2C%205000%20Namur',
};

export interface Avocat {
  slug: string; prenom: string; nom: string; titre: string; barreau: string; bce?: string;
  email: string; mobile?: string; mobileHref?: string; photo: ImageMetadata;
  matieres: string[]; langues: string[]; formation: string[]; bio: string[]; aideJuridique: boolean;
}

export const avocats: Avocat[] = [
  {
    slug: 'eve-ramaekers', prenom: 'Eve', nom: 'Ramaekers', titre: 'Avocate',
    barreau: 'Barreau de Namur-Dinant', // annuaire AVOCATS.BE
    bce: '0792.758.036', email: 'e.ramaekers@helius-avocats.be', photo: eve,
    matieres: [ // page Notre cabinet, mots de sa fiche
      'Droit de l’immobilier (droit des biens et droit de la construction)',
      'Droit administratif (urbanisme, environnement, marchés publics et aides d’état)',
    ],
    langues: ['Français'],
    formation: ['Doctorat en sciences économiques', 'Master en droit'],
    bio: [
      'Eve Ramaekers est titulaire d’un doctorat en sciences économiques et d’un master en droit.',
      'Elle traite de dossiers qui relèvent du droit de l’immobilier (droit des biens et droit de la construction) et du droit administratif (urbanisme, environnement, marchés publics et aides d’état).',
      'La pratique de ces dernières matières s’inscrit dans la perspective de ses cours et travaux universitaires liés notamment aux politiques publiques et à l’économie publique. En effet, avant de se consacrer à la profession d’avocate, elle a enseigné et mené des recherches tant à l’étranger (USA, UK, France, Canada, Inde) qu’en Belgique (Université de Namur et Université catholique de Louvain).',
    ],
    aideJuridique: true, // annuaire : « Accepte l'aide juridique »
  },
  {
    slug: 'gilles-vandermeeren', prenom: 'Gilles', nom: 'Vandermeeren', titre: 'Avocat',
    barreau: 'Barreau de Namur-Dinant', // annuaire AVOCATS.BE
    email: 'g.vandermeeren@helius-avocats.be', mobile: '+32 495 92 46 29', mobileHref: 'tel:+32495924629', photo: gilles,
    matieres: ['Droit communal', 'Droit de l’urbanisme et de l’environnement', 'Contrats publics & PPPs', 'Droit des biens', 'Droit des marchés publics', 'Droit administratif', 'Droit de la construction'],
    langues: ['Français'],
    formation: [],
    bio: [
      'Il intervient aussi bien au stade non contentieux d’un dossier (élaboration d’un contrat d’entreprise ou d’architecte, d’un dossier de demande de permis, etc.) qu’en cas de litige devant les cours et tribunaux (réclamations, sols pollués, vices de construction, responsabilité professionnelle, expertises) ou le Conseil d’État (permis d’urbanisme, d’urbanisation, d’environnement, SAR, certification, etc.).',
      'Ses matières privilégiées l’ont conduit à développer une pratique assidue du droit communal et du droit de l’urbanisme et de l’environnement et, ensuite, des contrats publics & PPPs.',
      'Il conseille les administrations et assiste les entrepreneurs ou les particuliers. Il intervient lors de colloques et publie régulièrement.',
    ],
    aideJuridique: false,
  },
];

export interface Matiere { slug: string; nom: string; court: string; texte: string; situations: string[]; qui: [string, string][] }
// qui : [avocat, libellé recopié de SA fiche] (déontologie § 3).
export const matieres: Matiere[] = [
  {
    slug: 'droit-administratif', nom: 'Droit administratif', court: 'L’action des administrations, jusqu’au Conseil d’État.',
    texte: 'L’action administrative est complexe tant pour les citoyens et les entreprises que pour les administrations elles-mêmes. Elle est à l’origine d’un contentieux abondant qui touche la forme ou la procédure suivie ainsi que les droits mis en œuvre. Des atteintes peuvent être portées, non seulement aux droits subjectifs du citoyen, mais également à ses intérêts légitimes.',
    situations: ['Préparation des dossiers de demande', 'Choix des procédures', 'Motivation des décisions', 'Accès aux documents, transparence', 'Expropriation', 'Contacts avec les administrations', 'Responsabilité des pouvoirs publics', 'Recours internes et procédures devant le Conseil d’État', 'Ombudsman', 'Économie publique : aides d’état'],
    qui: [['eve-ramaekers', 'Droit administratif (urbanisme, environnement, marchés publics et aides d’état)'], ['gilles-vandermeeren', 'Droit administratif']],
  },
  {
    slug: 'droit-immobilier', nom: 'Droit immobilier', court: 'Les immeubles et les droits dont on peut disposer.',
    texte: 'Les différentes sortes d’immeubles qui nous entourent sont dotés d’un régime juridique propre. C’est le droit immobilier qui indique quels sont les droits dont on peut disposer. Il compte parmi les branches les plus anciennes du droit mais fait preuve d’une étonnante modernité en s’adaptant inlassablement aux exigences de son temps. Le droit immobilier est la clé de compréhension de nombreuses disciplines juridiques qui reposent sur lui parmi lesquelles le droit de la construction, le droit de l’urbanisme, le droit des marchés publics, les règles en matière de voirie.',
    situations: ['Contrats de vente', 'Démembrements et RDA', 'Promotion et copropriétés', 'Droit de la construction', 'Saisie', 'Servitudes', 'Conflits de voisinage', 'Responsabilité des édificateurs et expertise', 'Contrats d’architecte', 'Procédure devant les juridictions civiles'],
    qui: [['eve-ramaekers', 'Droit de l’immobilier (droit des biens et droit de la construction)'], ['gilles-vandermeeren', 'Droit des biens, droit de la construction']],
  },
  {
    slug: 'marches-publics', nom: 'Marchés publics', court: 'Comment les pouvoirs publics achètent produits, services et travaux.',
    texte: 'Le droit des marchés publics règle la manière dont les pouvoirs publics font l’acquisition de produits, de services et de travaux. Il couvre des domaines variés tels que la construction, l’immobilier, l’informatique, la santé, le mobilier urbain, le transport, l’aide et les services aux personnes, les formations professionnelles, l’énergie. Avec les concessions domaniales et les partenariats publics-privés (PPPs), il fait partie du droit des contrats publics. Plus généralement, le droit de la commande publique est un droit en perpétuelle mutation sous l’influence du droit européen et d’une jurisprudence abondante à travers lesquels ont été dégagés de grands principes directeurs comme la concurrence, l’égalité et la transparence. Les procédures sont complexes tant en ce qui concerne le choix des partenaires économiques que l’exécution des contrats.',
    situations: ['Contrats, marchés publics et PPPs', 'Mesures d’office et autres sanctions', 'Choix de la procédure & conception des documents de marché', 'Analyse des offres et motivation rapport d’attribution', 'Commande publique', 'Secteurs classiques et spéciaux', 'Subventions', 'Avis de marché', 'Concessions', 'Contentieux', 'Respect de normes environnementales, sociales et du travail (DNSH)'],
    qui: [['eve-ramaekers', 'Droit administratif (marchés publics)'], ['gilles-vandermeeren', 'Droit des marchés publics, contrats publics & PPPs']],
  },
  {
    slug: 'urbanisme', nom: 'Urbanisme', court: 'Permis, certificats, contrôles et recours.',
    texte: 'Les pouvoirs publics sont chargés de la structuration spatiale du territoire et de l’affectation des sols et ce, à travers différents instruments permettant tantôt d’énoncer des objectifs à atteindre ou des principes à respecter, tantôt de mettre en œuvre concrètement les règles d’urbanisme, à savoir principalement les permis d’urbanisme et d’urbanisation, les certificats d’urbanisme ainsi que les contrôles et sanctions des infractions.',
    situations: ['Bâtiments classés (AWAP)', 'Démarches préparatoires', 'Enquêtes publiques', 'Infractions et régularisations', 'Permis d’urbanisation (anciennement permis de lotir)', 'Autorisations de voiries', 'Permis d’urbanisme et de constructions groupées', 'Recours contre les décisions sur les permis', 'Sites à réaménager et périmètres de remembrement urbain', 'Implantations commerciales'],
    qui: [['eve-ramaekers', 'Droit administratif (urbanisme)'], ['gilles-vandermeeren', 'Droit de l’urbanisme et de l’environnement']],
  },
  {
    slug: 'environnement', nom: 'Environnement', court: 'Ressources naturelles, permis, sols et déchets.',
    texte: 'Le droit de l’environnement est la branche du droit qui régit la protection, la conservation et la gestion des ressources naturelles et des écosystèmes. Il vise à prévenir et à remédier aux dommages environnementaux par le biais de règlements et de normes juridiques. Il recouvre de nombreuses problématiques telles que celles des établissements classés, du développement des énergies renouvelables, la gestion des déchets, la lutte contre le bruit, la protection des sols, etc.',
    situations: ['Permis d’environnement et permis unique', 'Évaluation des incidences', 'Démarches préparatoires et suivi de la procédure', 'Natura 2000', 'Établissements classés', 'Infractions', 'Déclaration environnementale', 'Normes légales', 'Pollution des sols, gestion et assainissement', 'Gestion des terres', 'Déchets', 'Recours contre les décisions sur les permis'],
    qui: [['eve-ramaekers', 'Droit administratif (environnement)'], ['gilles-vandermeeren', 'Droit de l’urbanisme et de l’environnement']],
  },
  {
    slug: 'droit-communal', nom: 'Droit communal', court: 'Les relations entre les autorités locales et les citoyens.',
    texte: 'Les communes sont devenues la première interface entre le citoyen et les pouvoirs publics. Le droit communal encadre les relations entre les autorités locales et les citoyens, ainsi que la gestion des affaires locales. C’est un domaine pluridisciplinaire en évolution constante.',
    situations: ['Sanctions administratives', 'Tutelle', 'Voiries', 'Réglementation incendie', 'Régies communales et fabriques d’église', 'Responsabilité pénale des mandataires', 'Taxes communales', 'Logement et colocation', 'Polices et arrêtés du bourgmestre', 'Responsabilité extra-contractuelle de la commune et de ses agents', 'Cours d’eau non navigables', 'Concessions et autorisations domaine public'],
    qui: [['gilles-vandermeeren', 'Droit communal']],
  },
];

export const modes = [ // site, modes d'intervention
  ['Consultance', 'Nous mettons en œuvre nos compétences et notre expérience afin de vous aider à réaliser vos projets. Nous vous guidons dans vos choix. Nous rédigeons ou analysons vos contrats ou documents de marché.'],
  ['Procédures et recours administratifs', 'Nous vous aidons à monter vos dossiers. Nous introduisons les recours administratifs ou contentieux devant le Conseil d’État ou toute autre juridiction administrative pour contester les décisions rendues par les autorités administratives.'],
  ['Négocier', 'Nous vous assistons pour dégager une solution équilibrée en cas de litige, notamment dans le cadre des modes alternatifs de règlement des conflits comme la médiation ou l’arbitrage.'],
  ['Litiges complexes', 'Nous assurons la défense de vos intérêts devant les cours et tribunaux judiciaires.'],
];

export const honoraires = { // FAQ du site ; aucun montant publié
  methode: 'Les honoraires sont déterminés en fonction du temps consacré à l’affaire, sur la base d’un taux horaire dont il est convenu, conformément aux recommandations en la matière. Le taux horaire peut varier en fonction de la complexité du dossier, de l’urgence, du résultat obtenu, de la situation financière du client.',
  tva: 'Les avocats sont assujettis à la TVA. Les honoraires sont donc augmentés de cette taxe de 21\u00a0%.',
  frais: 'Il s’agit d’un taux « tout compris ». Helius n’ajoute pas de frais de dossier (ouverture, copies, etc). Seuls les débours sont portés en compte (frais de justice, d’huissier ou d’expert).',
  provision: 'Des demandes de provisions sont régulièrement adressées en fonction des prestations déjà réalisées et celles encore à prévoir. Helius adresse régulièrement un relevé détaillé des prestations accomplies.',
};

export const liens = {
  deontologie: 'https://avocats.be/deontologie',
  aide: 'https://avocats.be/aide-juridique',
  annuaire: 'https://avocats.be/trouver-une-avocate',
};
