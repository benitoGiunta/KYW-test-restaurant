// Données du bureau de Namur de THALES. Source : data/avocats/davreux-avocats/ (donnees.json, dossier.md).
// Rien d'illustratif : un fait sans source n'apparaît pas.

export const cabinet = {
  nom: 'THALES Namur',
  societe: 'SRL Davreux-Avocats-Associés',
  bce: '0527.964.169',
  rue: 'Rue du Lombard 67',
  cp: '5000',
  commune: 'Namur',
  telephone: '+32 (0)81 22 21 81',
  email: 'namur@thales.be',
  linkedin: 'https://www.linkedin.com/company/thales-attorneys',
  site: 'https://www.thales.be',
};
export const adresseLigne = `${cabinet.rue}, ${cabinet.cp} ${cabinet.commune}`;
export const telHref = 'tel:+3281222181';

export const description = 'THALES Namur, avocats. Rue du Lombard 67 à Namur : les matières pratiquées, les cinq avocats et comment les joindre.';

export const liens = {
  deontologie: 'https://avocats.be/deontologie',
  aide: 'https://avocats.be/aide-juridique',
  annuaire: 'https://avocats.be/trouver-une-avocate',
  viePrivee: 'https://www.thales.be/politique-vie-privee/',
  emailViePrivee: 'privacy@thales.be',
};

export const presentation = {
  cabinet: 'THALES est un cabinet pluridisciplinaire établi à Bruxelles, Anvers et Namur.',
  clients:
    'THALES conseille les entreprises, les institutions publiques et privées, ainsi que les particuliers, et assure la défense de leurs intérêts devant les instances judiciaires et administratives belges et européennes, ainsi que dans le cadre des modes alternatifs de règlement des litiges.',
  associes: 'Chaque dossier est traité ou supervisé par l’un des avocats associés.',
  langues: 'Les dossiers sont traités en français, en néerlandais ou en anglais.',
  reseaux: 'Le cabinet est le membre belge des réseaux internationaux MSI Global Alliance et International Commercial Law Alliance.',
};

export interface Avocat {
  feminin?: boolean;
  id: string; prenom: string; nom: string; titre: string; barreau: string | null; email: string;
  photo: { fichier: string; l: number; h: number };
  matieres: string[]; // libellés de la fiche
  langues: string[]; parcours: string[];
}

const p = (fichier: string, l = 298, h = 291) => ({ fichier: `/photos/${fichier}.webp`, l, h });

export const avocats: Avocat[] = [
  {
    id: 'jean-francois-davreux', prenom: 'Jean-François', nom: 'Davreux', titre: 'Partner', barreau: 'Namur', email: 'jf.davreux@thales.be', photo: p('jf-davreux'),
    matieres: ['Réparation du dommage corporel', 'Assurances', 'Circulation routière', 'Droit des sociétés', 'Droit de la construction', 'Droit des marchés publics', 'Restructurations d’entreprises'],
    langues: ['français', 'anglais'],
    parcours: ['Licencié en droit de l’Université Catholique de Louvain.', 'Avocat au barreau de Namur depuis 2006, après une carrière dans le domaine de la banque et de l’assurance.'],
  },
  {
    id: 'francois-davreux', prenom: 'François', nom: 'Davreux', titre: 'Partner', barreau: null, email: 'f.davreux@thales.be', photo: p('f-davreux'),
    matieres: ['Droit commercial', 'Droit des sociétés', 'Procédures collectives', 'Droit civil', 'Droit des médias et de la presse'],
    langues: ['français', 'néerlandais'],
    parcours: ['Licencié en droit de l’Université Catholique de Louvain.', 'Serment prêté le 3 septembre 1973.', 'Membre du Conseil de l’Ordre durant sept années.'],
  },
  {
    id: 'frederic-loute', prenom: 'Frédéric', nom: 'Loute', titre: 'Partner', barreau: 'Namur', email: 'f.loute@thales.be', photo: p('loute'),
    matieres: ['Droit commercial (PME)', 'Recouvrement de créances (amiable et judiciaire)', 'Droit de l’immobilier', 'Droit de la construction', 'Droit de la location (baux civils, commerciaux et industriels)', 'Droit de la copropriété', 'Droit des contrats civils et commerciaux', 'Droit de la séparation entre époux et du divorce', 'Droit de la famille', 'Propriété, servitudes et autres droits réels', 'Circulation routière'],
    langues: ['français', 'néerlandais', 'anglais'],
    parcours: ['Licencié en droit de l’UCL en 1995.', 'Inscrit au barreau de Charleroi en octobre 1995, au barreau de Namur depuis juillet 2018 (cabinet secondaire à Charleroi).', 'Juge de paix suppléant.', 'Conseiller de l’Ordre du barreau de Charleroi de 2006 à 2009.'],
  },
  {
    id: 'sylvianne-leprince', feminin: true, prenom: 'Sylvianne', nom: 'Leprince', titre: 'Partner', barreau: 'Namur', email: 's.leprince@thales.be', photo: p('leprince', 200, 195),
    matieres: ['Droit de l’urbanisme et de l’environnement', 'Expropriation (sites à réaménager et sites contaminés)', 'Gestion des sols et des déchets', 'Droit de l’eau', 'Carrières et installations industrielles', 'Implantations commerciales'],
    langues: ['français'],
    parcours: ['Licenciée en droit de l’Université de Liège, D.E.S. en sciences de l’environnement.', 'Au barreau de Namur depuis 2004, après le barreau de Nivelles de 2000 à 2004.', 'Maître de conférences à l’Université de Liège, chargée du cours « Fondement de droit et politique de l’environnement ».'],
  },
  {
    id: 'lionel-albert-baum', prenom: 'Lionel-Albert', nom: 'Baum', titre: 'Partner', barreau: 'Namur', email: 'la.baum@thales.be', photo: p('baum'),
    matieres: ['Aménagement du territoire', 'Urbanisme', 'Environnement', 'Expropriation', 'Marchés publics', 'Droit administratif'],
    langues: ['français'],
    parcours: ['Licencié en droit de l’Université Libre de Bruxelles.', 'Master complémentaire en droit public et administratif (ULB) et en droit de l’environnement et droit public immobilier (Facultés Universitaires Saint-Louis).', 'Inscrit au barreau de Namur depuis 2008, membre de la commission d’actualité juridique du barreau de Namur, qu’il représente à la commission de droit public de l’OBFG.'],
  },
];
export const nomComplet = (a: Avocat) => `${a.prenom} ${a.nom}`;
export const statut = (a: Avocat) => (a.barreau ? `${a.titre}, barreau de ${a.barreau}` : a.titre);

export type Ton = 'paille' | 'ciel' | 'menthe';

export interface Matiere {
  id: string; nom: string; ton: Ton;
  avocats: string[];
  // Texte publié par le cabinet THALES pour la matière correspondante (commun aux trois bureaux).
  cabinet?: { titre: string; texte: string; liste: string[]; url: string };
}

const jf = 'jean-francois-davreux', fd = 'francois-davreux', fl = 'frederic-loute', sl = 'sylvianne-leprince', lb = 'lionel-albert-baum';
const m = (id: string, nom: string, ton: Ton, qui: string[], extra?: Matiere['cabinet']): Matiere => ({ id, nom, ton, avocats: qui, cabinet: extra });

export const matieres: Matiere[] = [
  m('dommage-corporel', 'Réparation du dommage corporel', 'ciel', [jf]),
  m('assurances', 'Assurances', 'ciel', [jf]),
  m('circulation-routiere', 'Circulation routière', 'ciel', [jf, fl]),
  m('societes', 'Droit des sociétés', 'paille', [jf, fd], {
    titre: 'Sociétés et M&A chez THALES, à Bruxelles, Anvers et Namur',
    texte: 'THALES conseille et assiste des clients nationaux et internationaux dans les domaines du droit des sociétés et dans le cadre d’opérations M&A.',
    liste: ['Suivi de la vie sociale de sociétés et de groupes', 'Choix de structures sociétales et constitution de sociétés', 'Opérations sur le capital et émissions de valeurs mobilières', 'Fusions, scissions et apports partiels d’actifs', 'Transformations de sociétés', 'Gouvernance et fonctionnement des organes de direction', 'Responsabilités des dirigeants', 'Relations intra-groupe'],
    url: 'https://www.thales.be/specialites/droit-des-societes/',
  }),
  m('restructurations', 'Restructurations d’entreprises', 'paille', [jf]),
  m('procedures-collectives', 'Procédures collectives', 'paille', [fd]),
  m('droit-commercial', 'Droit commercial', 'paille', [fd, fl]),
  m('recouvrement', 'Recouvrement de créances', 'paille', [fl]),
  m('contrats', 'Contrats civils et commerciaux', 'paille', [fl]),
  m('droit-civil', 'Droit civil', 'menthe', [fd]),
  m('famille', 'Famille, séparation et divorce', 'menthe', [fl]),
  m('construction', 'Droit de la construction', 'menthe', [jf, fl]),
  m('immobilier', 'Droit de l’immobilier', 'menthe', [fl], {
    titre: 'L’immobilier chez THALES, à Bruxelles, Anvers et Namur',
    texte: 'Nos avocats conseillent tant des promoteurs, investisseurs que des particuliers en matière de transactions et de litiges immobiliers.',
    liste: ['Litiges de copropriétés', 'Construction', 'Droit du bail de tous types', 'Expertise immobilière'],
    url: 'https://www.thales.be/specialites/immobilier/',
  }),
  m('baux-copropriete', 'Baux et copropriété', 'menthe', [fl]),
  m('droits-reels', 'Propriété, servitudes et droits réels', 'menthe', [fl]),
  m('urbanisme-environnement', 'Urbanisme et environnement', 'ciel', [sl, lb]),
  m('amenagement-territoire', 'Aménagement du territoire', 'ciel', [lb]),
  m('expropriation', 'Expropriation', 'ciel', [sl, lb]),
  m('marches-publics', 'Marchés publics', 'ciel', [jf, lb]),
  m('droit-administratif', 'Droit administratif', 'ciel', [lb]),
  m('sols-dechets', 'Gestion des sols et des déchets', 'menthe', [sl]),
  m('droit-eau', 'Droit de l’eau', 'menthe', [sl]),
  m('carrieres', 'Carrières et installations industrielles', 'menthe', [sl]),
  m('implantations-commerciales', 'Implantations commerciales', 'menthe', [sl]),
  m('medias-presse', 'Droit des médias et de la presse', 'paille', [fd]),
];
export const avocatsDe = (mat: Matiere) => mat.avocats.map((id) => avocats.find((a) => a.id === id)!);
export const matieresDe = (a: Avocat) => matieres.filter((x) => x.avocats.includes(a.id));

// Domaines du cabinet THALES sans avocat de Namur nommé sur les pages du cabinet.
export const autresDomaines = [
  ['Droit fiscal', 'droit-fiscal'], ['Planification patrimoniale', 'planification-patrimoniale'], ['Droit social', 'droit-social'],
  ['Propriété intellectuelle', 'droit-de-la-propriete-intellectuelle'], ['Distribution et consommation', 'distribution-consommation'],
  ['Data Protection & IT', 'data-protection-it'], ['Médiation', 'mediation'], ['Sport', 'sport'],
].map(([nom, slug]) => ({ nom, url: `https://www.thales.be/specialites/${slug}/` }));
