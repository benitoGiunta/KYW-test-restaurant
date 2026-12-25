// Contenu = data/avocats/boplaw/ (donnees.json, dossier.md, site-actuel/textes). Aucun champ sans source.

export type Ton = 'pale' | 'celadon' | 'brun';

export const cabinet = {
  nom: 'Boplaw Avocats',
  forme: 'Société en nom collectif (SNC Sion, Etienne, Lambert & Dassonville)',
  barreau: 'Namur-Dinant',
  bce: '0449.052.689',
  tva: 'BE 0449 052 689',
  telephone: '+32 81 23 05 02',
  email: 'info@boplaw.be',
};

export const bureaux = [{ libelle: 'Cabinet', rue: 'Rue Rogier 28', cp: '5000', commune: 'Namur', telephone: cabinet.telephone }];

export const adresseLigne = (b = bureaux[0]) => `${b.rue}, ${b.cp} ${b.commune}`;
export const telHref = (t = cabinet.telephone) => `tel:${t.replace(/[^+\d]/g, '')}`;
export const description = `${cabinet.nom}, rue Rogier 28 à Namur : famille, biens, construction, sociétés, commercial, social, pénal, responsabilité, assurances et circulation routière, bail.`;

export const aideJuridiqueUrl = 'https://avocats.be/aide-juridique';
export const deontologieUrl = 'https://avocats.be/deontologie';

export interface Avocat {
  id: string; prenom: string; nom: string; role: string; serment: string; email: string;
  domaines: string[]; aide: boolean; bio: string[]; photo: { l: number; h: number };
}

export const avocats: Avocat[] = [
  {
    id: 'francois-sion', prenom: 'François', nom: 'Sion', role: 'Avocat associé', serment: 'Avocat depuis le 16 septembre 1997', email: 'sion@boplaw.be', aide: false,
    domaines: ['Circulation routière et préjudice corporel', 'Droit des assurances', 'Droit du bail, civil et commercial', 'Droit des sociétés et conflits d’actionnaires', 'Récupération de créances'],
    bio: ['Maître François Sion a débuté sa carrière au cabinet, dont il est devenu associé en 2005.', 'Ancien membre de la Conférence du Jeune Barreau, il est membre de différentes ASBL.'],
    photo: { l: 900, h: 872 },
  },
  {
    id: 'francois-etienne', prenom: 'François', nom: 'Étienne', role: 'Avocat associé', serment: 'Avocat depuis le 16 septembre 1997', email: 'etienne@boplaw.be', aide: true,
    domaines: ['Droit de la construction : litiges entre entrepreneurs, architectes et maîtres de l’ouvrage', 'Droit immobilier', 'Droit du bail et de la copropriété', 'Droit commercial (faillites)', 'Panneaux photovoltaïques', 'Crédit à la consommation'],
    bio: ['Maître François Étienne a rejoint le cabinet le 1er septembre 2000 et en est associé depuis 2005.', 'Il est curateur de faillites, administrateur provisoire (civil et commercial) et conférencier en matière immobilière (droit de la copropriété).'],
    photo: { l: 900, h: 938 },
  },
  {
    id: 'olivier-lambert', prenom: 'Olivier', nom: 'Lambert', role: 'Avocat associé', serment: 'Avocat depuis le 1er février 2000', email: 'lambert@boplaw.be', aide: false,
    domaines: ['Droit du travail', 'Droit de la sécurité sociale', 'Responsabilité civile et responsabilité professionnelle', 'Droit des biens : servitudes, copropriété', 'Entreprises en difficulté : réorganisations judiciaires', 'Règlement collectif de dettes'],
    bio: ['Maître Olivier Lambert a débuté sa carrière au cabinet et en est associé depuis 2005.', 'Il a en charge le département de droit social : droit du travail (licenciement, accident du travail) et sécurité sociale (chômage, CPAS, mutuelle). Il traite aussi des dossiers de responsabilité professionnelle.', 'Médiateur de dettes auprès du Tribunal du travail de Namur, il dispense des formations en droit des contrats et en droit commercial.'],
    photo: { l: 900, h: 940 },
  },
  {
    id: 'jean-francois-dassonville', prenom: 'Jean-François', nom: 'Dassonville', role: 'Avocat associé', serment: 'Avocat depuis le 14 janvier 1992', email: 'dassonville@boplaw.be', aide: false,
    domaines: ['Droit de la famille et des personnes', 'Divorce et droit de la jeunesse', 'Droit des successions', 'Responsabilité et circulation routière', 'Réparation du dommage corporel', 'Droit des biens'],
    bio: ['Maître Jean-François Dassonville a rejoint le cabinet le 1er juillet 2003 et en est l’un des associés depuis 2005.', 'Il a en charge le département du droit de la famille et des personnes.'],
    photo: { l: 900, h: 775 },
  },
];

export interface Matiere {
  id: string; nom: string; court: string; ton: Ton; scene: string; alt: string;
  resume: string; texte: string[]; situations: string[]; avocats: string[];
}

export const matieres: Matiere[] = [
  {
    id: 'droit-de-la-famille', nom: 'Droit de la famille', court: 'Droit de la famille', ton: 'pale', scene: 'famille',
    alt: 'Deux personnes assises face à face à la table de la cuisine, un document entre elles.',
    resume: 'Les relations entre les membres d’une même famille.',
    texte: ['Le droit de la famille est une branche du droit civil qui traite des relations entre les membres d’une même famille. On distingue deux types de liens familiaux : les liens de parenté et les liens d’alliance.'],
    situations: ['L’adoption', 'L’autorité parentale', 'L’hébergement des enfants', 'Le divorce', 'Le contrat de mariage'],
    avocats: ['jean-francois-dassonville'],
  },
  {
    id: 'droit-des-biens', nom: 'Droit des biens', court: 'Droit des biens', ton: 'celadon', scene: 'immobilier',
    alt: 'Une personne relève la limite entre deux maisons avec un appareil de géomètre.',
    resume: 'Les relations entre les personnes et les biens, meubles ou immeubles.',
    texte: ['Le droit des biens est l’une des branches du droit civil qui a pour objet les relations entre les personnes et les biens, matériels ou immatériels, meubles ou immeubles.'],
    situations: ['La propriété', 'La servitude', 'Le droit réel', 'Le droit des sûretés', 'La copropriété', 'Les baux à loyer et baux commerciaux'],
    avocats: ['olivier-lambert', 'jean-francois-dassonville'],
  },
  {
    id: 'responsabilite-assurances', nom: 'Responsabilité, assurances et circulation routière', court: 'Responsabilité et assurances', ton: 'brun', scene: 'accident',
    alt: 'Deux conducteurs remplissent un constat à côté de leurs voitures.',
    resume: 'Les assurances et les responsabilités, y compris en circulation routière.',
    texte: ['Le cabinet traite les domaines liés aux assurances et aux responsabilités qui peuvent survenir, y compris en circulation routière.'],
    situations: ['La responsabilité civile', 'L’assurance', 'La réparation de dommages', 'La circulation routière', 'La responsabilité professionnelle', 'La responsabilité notariale', 'La responsabilité médicale'],
    avocats: ['francois-sion', 'olivier-lambert', 'jean-francois-dassonville'],
  },
  {
    id: 'droit-de-la-construction', nom: 'Droit de la construction', court: 'Construction', ton: 'pale', scene: 'chantier',
    alt: 'Deux personnes examinent un plan devant un mur en construction.',
    resume: 'Les obligations des concepteurs, des maîtres d’œuvre et des maîtres de l’ouvrage.',
    texte: ['Le droit de la construction fixe les règles relatives aux obligations des différentes parties : les concepteurs d’ouvrages immobiliers, les maîtres d’œuvre et la personne pour qui l’ouvrage est réalisé.'],
    situations: ['La responsabilité des entrepreneurs et architectes', 'La défense des intérêts du maître de l’ouvrage : vice de construction, délais non respectés'],
    avocats: ['francois-etienne'],
  },
  {
    id: 'droit-des-societes', nom: 'Droit des sociétés', court: 'Droit des sociétés', ton: 'celadon', scene: 'societes',
    alt: 'Trois personnes réunies autour d’une table, un tableau derrière elles.',
    resume: 'De la création d’une société à sa liquidation.',
    texte: ['Le droit des sociétés régit les règles nécessaires à la création d’une société, à son fonctionnement et à sa liquidation, ainsi que les relations entre actionnaires, dirigeants et administrateurs.'],
    situations: ['La création', 'La fusion', 'Le droit des entreprises en difficulté', 'La réorganisation judiciaire', 'La défense des intérêts des administrateurs et gérants', 'Les conflits d’actionnaires'],
    avocats: ['francois-sion'],
  },
  {
    id: 'droit-commercial', nom: 'Droit commercial', court: 'Droit commercial', ton: 'brun', scene: 'civil',
    alt: 'Au comptoir d’une boulangerie, une cliente reçoit son pain.',
    resume: 'Contrats, distribution, droit bancaire et récupération de créances.',
    texte: [],
    situations: ['Le droit des contrats et de la distribution (franchises, concessions)', 'Les pratiques du commerce', 'Le droit bancaire', 'La récupération de créances'],
    avocats: ['francois-etienne'],
  },
  {
    id: 'droit-social', nom: 'Droit social', court: 'Droit social', ton: 'pale', scene: 'travail',
    alt: 'Dans un atelier, deux personnes parlent près d’un établi.',
    resume: 'Les relations individuelles et collectives de travail.',
    texte: ['Le droit social traite de l’ensemble des règles qui régissent les relations individuelles et collectives de travail.'],
    situations: ['Le droit du travail', 'Le droit de la sécurité sociale'],
    avocats: ['olivier-lambert'],
  },
  {
    id: 'droit-penal', nom: 'Droit pénal', court: 'Droit pénal', ton: 'celadon', scene: 'penal',
    alt: 'À l’audience, un avocat plaide debout devant trois juges.',
    resume: 'Les infractions, leur gravité et les sanctions applicables.',
    texte: ['Le droit pénal définit et classe les infractions selon leur gravité et détermine les sanctions applicables.'],
    situations: ['Le droit pénal des affaires', 'Le droit pénal social', 'La défense devant le tribunal de police (infractions de roulage)'],
    avocats: ['jean-francois-dassonville'],
  },
  {
    id: 'droit-de-roulage', nom: 'Droit de roulage', court: 'Droit de roulage', ton: 'brun', scene: 'roulage',
    alt: 'Une voiture passe devant un radar au bord de la route.',
    resume: 'Les règles en matière de non-respect du Code de la route.',
    texte: ['Aussi appelé droit de la circulation routière, le droit de roulage traite des règles en matière de non-respect du Code de la route.'],
    situations: ['Excès de vitesse', 'Alcool au volant', 'Délit de fuite'],
    avocats: ['francois-sion'],
  },
  {
    id: 'droit-de-bail', nom: 'Droit de bail', court: 'Droit de bail', ton: 'pale', scene: 'bail',
    alt: 'Sur le pas d’une porte, une personne remet une clé à une autre.',
    resume: 'Les accords entre propriétaire et locataire, privés ou commerciaux.',
    texte: ['Le droit de bail régit les contrats de bail et les accords conclus entre le propriétaire et le locataire, privés ou commerciaux.'],
    situations: ['Le contrat de bail', 'Le litige entre bailleur et locataire', 'Le contentieux de la propriété'],
    avocats: ['francois-sion', 'francois-etienne'],
  },
];

export const numero = (i: number) => String(i + 1).padStart(2, '0');
export const total = numero(matieres.length - 1);
export const avocatsDe = (id: string) => {
  const m = matieres.find((x) => x.id === id);
  return m ? avocats.filter((a) => m.avocats.includes(a.id)) : [];
};
export const nomComplet = (a: Avocat) => `${a.prenom} ${a.nom}`;
