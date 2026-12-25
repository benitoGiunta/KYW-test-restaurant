// Contenu du cabinet. Sources : data/avocats/boplaw/{donnees.json,dossier.md,site-actuel/textes/}.

export const cabinet = {
  nom: 'Boplaw Avocats', // logo du site
  marque: 'Boplaw Avocats',
  url: 'https://www.boplaw.be',
  rue: 'Rue Rogier 28', // BCE + site
  cp: '5000',
  commune: 'Namur',
  tel: '081 23 05 02', // site
  telHref: 'tel:+3281230502',
  email: 'info@boplaw.be',
  carte: 'https://www.openstreetmap.org/?mlat=50.467646&mlon=4.866593#map=18/50.467646/4.866593', // carte du site
  denomination: 'SNC Sion, Etienne, Lambert & Dassonville', // BCE
  bce: '0449.052.689',
  tva: 'BE0449052689',
};

export const deontologie = 'https://avocats.be/deontologie';
export const aideJuridique = 'https://avocats.be/aide-juridique';

// Fiches du site du cabinet ; barreau : annuaire AVOCATS.BE.
export const avocats = [
  {
    id: 'sion', prenom: 'François', nom: 'Sion', email: 'sion@boplaw.be', inscription: '16 septembre 1997', iso: '1997-09-16', aideJuridique: false,
    bio: 'Avocat depuis le 16 septembre 1997, Maître François Sion a débuté sa carrière au cabinet, dont il est devenu associé en 2005. Ancien membre de la Conférence du Jeune Barreau, il est membre de différentes ASBL.',
    matieres: ['Circulation routière et préjudice corporel', 'Droit des assurances', 'Droit du bail (civil et commercial)', 'Droit des sociétés et conflits d’actionnaires', 'Récupération de créances'],
  },
  {
    id: 'etienne', prenom: 'François', nom: 'Étienne', email: 'etienne@boplaw.be', inscription: '16 septembre 1997', iso: '1997-09-16', aideJuridique: true, // annuaire
    bio: 'Avocat depuis le 16 septembre 1997, Maître François Étienne a rejoint le cabinet le 1er septembre 2000 et en est associé depuis 2005. Il est curateur de faillites, administrateur provisoire (civil et commercial) et conférencier en matière immobilière (droit de la copropriété).',
    matieres: ['Droit de la construction (litiges entre entrepreneurs, architectes et maîtres de l’ouvrage)', 'Droit immobilier', 'Droit du bail et de la copropriété', 'Droit commercial (faillites)', 'Panneaux photovoltaïques', 'Crédit à la consommation'],
  },
  {
    id: 'lambert', prenom: 'Olivier', nom: 'Lambert', email: 'lambert@boplaw.be', inscription: '1er février 2000', iso: '2000-02-01', aideJuridique: false,
    bio: 'Avocat depuis le 1er février 2000, Maître Olivier Lambert a débuté sa carrière au cabinet et en est associé depuis 2005. Il a en charge le département de droit social : droit du travail (licenciement, accident du travail) et sécurité sociale (chômage, CPAS, mutuelle). Il traite aussi des dossiers de responsabilité professionnelle. Médiateur de dettes auprès du Tribunal du travail de Namur, il dispense des formations en droit des contrats et en droit commercial.',
    matieres: ['Droit du travail', 'Droit de la sécurité sociale', 'Responsabilité civile et responsabilité professionnelle', 'Droit des biens (servitudes, copropriété)', 'Entreprises en difficultés (réorganisations judiciaires)', 'Règlement collectif de dettes'],
  },
  {
    id: 'dassonville', prenom: 'Jean-François', nom: 'Dassonville', email: 'dassonville@boplaw.be', inscription: '14 janvier 1992', iso: '1992-01-14', aideJuridique: false,
    bio: 'Avocat depuis le 14 janvier 1992, Maître Jean-François Dassonville a rejoint le cabinet le 1er juillet 2003 et en est l’un des associés depuis 2005. Il a en charge le département du droit de la famille et des personnes.',
    matieres: ['Droit de la famille et des personnes', 'Droit du divorce et de la jeunesse', 'Droit des successions', 'Droit de la responsabilité et de la circulation routière', 'Réparation du dommage corporel', 'Droit des biens', 'Droit pénal'],
  },
];

// Pages de matières du cabinet ; rattachements : donnees.json.
export const matieres: { id: string; nom: string; texte: string | null; situations: string[]; avocats: string[] }[] = [
  { id: 'famille', nom: 'Droit de la famille', texte: 'Le droit de la famille est une branche du droit civil qui traite des relations entre les membres d’une même famille. On distingue deux types de liens familiaux : les liens de parenté et les liens d’alliance.', situations: ['L’adoption', 'L’autorité parentale', 'La garde des enfants', 'Le divorce', 'Le contrat de mariage'], avocats: ['dassonville'] },
  { id: 'biens', nom: 'Droit des biens', texte: 'Le droit des biens est l’une des branches du droit civil qui a pour objet les relations entre les personnes et les biens, matériels ou immatériels, meubles ou immeubles.', situations: ['La propriété', 'La servitude', 'Le droit réel', 'Le droit des sûretés', 'La copropriété', 'Les baux à loyer et baux commerciaux'], avocats: ['lambert', 'dassonville'] },
  { id: 'responsabilite', nom: 'Responsabilité, assurances et circulation routière', texte: 'Le cabinet traite les domaines liés aux assurances et aux responsabilités qui peuvent survenir, y compris en circulation routière.', situations: ['La responsabilité civile', 'L’assurance', 'La réparation de dommages', 'La circulation routière', 'La responsabilité professionnelle', 'La responsabilité notariale', 'La responsabilité médicale'], avocats: ['sion', 'lambert', 'dassonville'] },
  { id: 'construction', nom: 'Droit de la construction', texte: 'Le droit de la construction fixe les règles relatives aux obligations des différentes parties : les concepteurs d’ouvrages immobiliers, les maîtres d’œuvre et la personne pour qui l’ouvrage est réalisé.', situations: ['La responsabilité des entrepreneurs et architectes', 'La défense des intérêts du maître de l’ouvrage : vice de construction, délais non respectés'], avocats: ['etienne'] },
  { id: 'societes', nom: 'Droit des sociétés', texte: 'Le droit des sociétés régit les règles nécessaires à la création d’une société, à son fonctionnement et à sa liquidation, ainsi que les relations entre actionnaires, dirigeants et administrateurs.', situations: ['La création', 'La fusion', 'Le droit des entreprises en difficulté', 'La réorganisation judiciaire', 'La défense des intérêts des administrateurs et gérants', 'Les conflits d’actionnaires'], avocats: ['sion'] },
  { id: 'commercial', nom: 'Droit commercial', texte: null, situations: ['Le droit des contrats et de la distribution (franchises, concessions)', 'Les pratiques du commerce', 'Le droit bancaire', 'La récupération de créances'], avocats: ['etienne'] },
  { id: 'social', nom: 'Droit social', texte: 'Le droit social traite de l’ensemble des règles qui régissent les relations individuelles et collectives de travail.', situations: ['Le droit du travail', 'Le droit de la sécurité sociale'], avocats: ['lambert'] },
  { id: 'penal', nom: 'Droit pénal', texte: 'Le droit pénal définit et classe les infractions selon leur gravité et détermine les sanctions applicables.', situations: ['Le droit pénal des affaires', 'Le droit pénal social', 'La défense devant le tribunal de police (infractions de roulage)'], avocats: ['dassonville'] },
  { id: 'roulage', nom: 'Droit de roulage', texte: 'Aussi appelé droit de la circulation routière, le droit de roulage traite des règles en matière de non-respect du Code de la route.', situations: ['Excès de vitesse', 'Alcool au volant', 'Délit de fuite'], avocats: ['sion'] },
  { id: 'bail', nom: 'Droit de bail', texte: 'Le droit de bail régit les contrats de bail et les accords conclus entre le propriétaire et le locataire, privés ou commerciaux.', situations: ['Le contrat de bail', 'Le litige entre bailleur et locataire', 'Le contentieux de la propriété'], avocats: ['sion', 'etienne'] },
];

// Accueil et page « cabinet » du site.
export const engagements = [
  'Une approche pragmatique des dossiers',
  'Un cabinet accessible',
  'Des honoraires calculés avec transparence et modération',
  'Un suivi régulier des dossiers, assorti de contrôles, et leur affectation au sein du cabinet en fonction des compétences',
  'Une acceptation claire et précise du mandat que vous confiez',
  'La gestion des délais par un échéancier administratif et un échéancier judiciaire',
  'La restitution des pièces confiées au cabinet',
];
