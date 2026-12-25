// Seule source de contenu. Chaque champ vient de data/avocats/davreux-avocats/donnees.json
// (site du cabinet thales.be, BCE, annuaire AVOCATS.BE). Rien d'inventé.

export const cabinet = {
  nom: 'THALES Namur', // thales.be
  denomination: 'Davreux-Avocats-Associés', // thales.be/informations-juridiques, BCE
  forme: 'SRL',
  bce: '0527.964.169',
  rue: 'Rue du Lombard 67',
  cp: '5000',
  ville: 'Namur',
  tel: '+3281222181',
  telAff: '081 22 21 81',
  email: 'namur@thales.be',
  linkedin: 'https://www.linkedin.com/company/thales-attorneys',
  plan: 'https://www.openstreetmap.org/search?query=Rue%20du%20Lombard%2067%2C%205000%20Namur',
  // thales.be/vision
  bureaux: 'THALES est un cabinet pluridisciplinaire établi à Bruxelles, Anvers et Namur.',
  presentation:
    'THALES conseille les entreprises, les institutions publiques et privées, ainsi que les particuliers dans tous les domaines juridiques importants et assure la défense de leurs intérêts devant les instances judiciaires et administratives belges et européennes, ainsi que dans le cadre des modes alternatifs de règlement des litiges.',
  associes: 'Chaque dossier est traité ou supervisé par l’un des avocats associés.',
  langues: 'Les dossiers sont traités en français, en néerlandais ou en anglais.',
  reseaux: 'Membre belge des réseaux internationaux MSI Global Alliance et International Commercial Law Alliance.',
  tarifs: 'THALES veut pratiquer des tarifs raisonnables et transparents.',
};

export interface Avocat {
  id: string; prenom: string; nom: string; portrait: string; largeur: number;
  statut: string; email: string; matieres: string[]; langues: string; formation: string[]; bio: string;
}

// thales.be/avocats-namur et fiches /avocat/<nom>/ ; barreau, annuaire AVOCATS.BE.
export const avocats: Avocat[] = [
  {
    id: 'jean-francois-davreux', prenom: 'Jean-François', nom: 'Davreux', portrait: '03-portrait-jf-davreux.jpg', largeur: 298,
    statut: 'Avocat au barreau de Namur, Partner', email: 'jf.davreux@thales.be',
    matieres: ['Réparation du dommage corporel', 'Assurances', 'Circulation routière', 'Droit des sociétés', 'Droit de la construction', 'Droit des marchés publics', 'Restructurations d’entreprises'],
    langues: 'Français, anglais', formation: ['Licencié en droit de l’Université Catholique de Louvain'],
    bio: 'Inscrit depuis 2006, après une carrière dans le domaine de la banque et de l’assurance.',
  },
  {
    // Absent de l'annuaire AVOCATS.BE : pas de mention de barreau (RAPPORT.md, à vérifier).
    id: 'francois-davreux', prenom: 'François', nom: 'Davreux', portrait: '04-portrait-f-davreux.jpg', largeur: 298,
    statut: 'Avocat, Partner', email: 'f.davreux@thales.be',
    matieres: ['Droit commercial', 'Droit des sociétés', 'Procédures collectives', 'Droit civil', 'Droit des médias et de la presse'],
    langues: 'Français, néerlandais', formation: ['Licencié en droit de l’Université Catholique de Louvain'],
    bio: 'Il a prêté serment le 3 septembre 1973. Il a été membre du Conseil de l’Ordre durant sept années.',
  },
  {
    id: 'frederic-loute', prenom: 'Frédéric', nom: 'Loute', portrait: '05-portrait-loute.jpg', largeur: 298,
    statut: 'Avocat au barreau de Namur, Partner', email: 'f.loute@thales.be',
    matieres: ['Droit commercial (PME)', 'Recouvrement de créances (amiable et judiciaire)', 'Droit de l’immobilier', 'Droit de la construction', 'Droit de la location (baux civils, commerciaux et industriels)', 'Droit de la copropriété', 'Droit des contrats civils et commerciaux', 'Droit de la séparation entre époux et du divorce', 'Droit de la famille', 'Propriété, servitudes et autres droits réels', 'Circulation routière'],
    langues: 'Français, néerlandais, anglais', formation: ['Licencié en droit de l’UCL, 1995'],
    bio: 'Inscrit au barreau de Namur depuis juillet 2018 et au barreau de Charleroi (cabinet secondaire), après une inscription au barreau de Charleroi en octobre 1995. Juge de paix suppléant.',
  },
  {
    id: 'sylvianne-leprince', prenom: 'Sylvianne', nom: 'Leprince', portrait: '06-portrait-leprince.jpg', largeur: 200,
    statut: 'Avocate au barreau de Namur, Partner', email: 's.leprince@thales.be',
    matieres: ['Droit de l’urbanisme et de l’environnement', 'Expropriation (sites à réaménager et sites contaminés)', 'Gestion des sols et des déchets', 'Droit de l’eau', 'Carrières et installations industrielles', 'Implantations commerciales'],
    langues: 'Français', formation: ['Licenciée en droit de l’Université de Liège', 'D.E.S. en sciences de l’environnement'],
    bio: 'Inscrite au barreau de Namur depuis 2004, après le barreau de Nivelles de 2000 à 2004. Maître de conférences à l’Université de Liège, où elle est chargée du cours « Fondement de droit et politique de l’environnement ».',
  },
  {
    id: 'lionel-albert-baum', prenom: 'Lionel-Albert', nom: 'Baum', portrait: '07-portrait-baum.jpg', largeur: 298,
    statut: 'Avocat au barreau de Namur, Partner', email: 'la.baum@thales.be',
    matieres: ['Aménagement du territoire', 'Urbanisme', 'Environnement', 'Expropriation', 'Marchés publics', 'Droit administratif'],
    langues: 'Français',
    formation: ['Licencié en droit de l’Université Libre de Bruxelles', 'Master complémentaire en droit public et administratif (ULB)', 'Master complémentaire en droit de l’environnement et droit public immobilier (Facultés Universitaires Saint-Louis)'],
    bio: 'Inscrit au barreau de Namur depuis 2008, il est membre de la commission d’actualité juridique du barreau de Namur et représente ce barreau à la commission de droit public de l’OBFG.',
  },
];

export const nomComplet = (id: string) => { const a = avocats.find((x) => x.id === id)!; return `Me ${a.prenom} ${a.nom}`; };

// Matières traitées à Namur : fiches des avocats et annuaire. Le regroupement en trois parallèles
// (personnes, entreprises, territoire) est un classement d'orientation, pas un fait.
const JF = 'jean-francois-davreux', FD = 'francois-davreux', FL = 'frederic-loute', SL = 'sylvianne-leprince', LB = 'lionel-albert-baum';

export interface Groupe { id: string; titre: string; resume: string; matieres: { nom: string; avocats: string[] }[] }

export const groupes: Groupe[] = [
  {
    id: 'personnes', titre: 'Personnes', resume: 'Dommage corporel, famille, circulation',
    matieres: [
      { nom: 'Réparation du dommage corporel', avocats: [JF] },
      { nom: 'Assurances', avocats: [JF] },
      { nom: 'Circulation routière', avocats: [JF, FL] },
      { nom: 'Droit de la famille, séparation et divorce', avocats: [FL] },
      { nom: 'Droit civil', avocats: [FD] },
      { nom: 'Droit des médias et de la presse', avocats: [FD] },
    ],
  },
  {
    id: 'entreprises', titre: 'Entreprises', resume: 'Sociétés, commerce, contrats, recouvrement',
    matieres: [
      { nom: 'Droit commercial', avocats: [FD, FL] },
      { nom: 'Droit des sociétés', avocats: [JF, FD] },
      { nom: 'Restructurations d’entreprises', avocats: [JF] },
      { nom: 'Procédures collectives', avocats: [FD] },
      { nom: 'Droit des contrats civils et commerciaux', avocats: [FL] },
      { nom: 'Recouvrement de créances', avocats: [FL] },
    ],
  },
  {
    id: 'territoire', titre: 'Territoire et immeuble', resume: 'Construction, urbanisme, baux, marchés publics',
    matieres: [
      { nom: 'Droit de la construction', avocats: [JF, FL] },
      { nom: 'Droit de l’immobilier', avocats: [FL] },
      { nom: 'Baux (civils, commerciaux, industriels) et copropriété', avocats: [FL] },
      { nom: 'Propriété, servitudes et autres droits réels', avocats: [FL] },
      { nom: 'Urbanisme et environnement', avocats: [SL, LB] },
      { nom: 'Aménagement du territoire', avocats: [LB] },
      { nom: 'Expropriation', avocats: [SL, LB] },
      { nom: 'Gestion des sols et des déchets', avocats: [SL] },
      { nom: 'Droit de l’eau', avocats: [SL] },
      { nom: 'Carrières et installations industrielles', avocats: [SL] },
      { nom: 'Implantations commerciales', avocats: [SL] },
      { nom: 'Marchés publics', avocats: [JF, LB] },
      { nom: 'Droit administratif', avocats: [LB] },
    ],
  },
];

// Matières du cabinet THALES (thales.be/specialites/*), textes repris sans les mots « experts » ni « spécialisés ».
export const matieresCabinet: { nom: string; texte: string; situations: string[] }[] = [
  { nom: 'Sociétés et opérations M&A', texte: 'THALES conseille et assiste des clients nationaux et internationaux dans les domaines du droit des sociétés et dans le cadre d’opérations M&A.',
    situations: ['Suivis de la vie sociale de sociétés et de groupes', 'Choix de structures sociétales, constitution de sociétés', 'Opérations sur le capital, émissions de valeurs mobilières', 'Opérations de restructuration : fusion, scissions, apports partiels d’actifs, dissolutions par confusion de patrimoine', 'Transformations de sociétés', 'Gouvernances, fonctionnements des organes de direction', 'Responsabilités des dirigeants', 'Gestions des relations intra-groupe'] },
  { nom: 'Immobilier', texte: 'Nos avocats conseillent tant des promoteurs, investisseurs que des particuliers en matière de transactions et de litiges immobiliers.',
    situations: ['Litiges de copropriétés', 'Construction', 'Droit du bail de tous types', 'Expertise immobilière'] },
  { nom: 'Droit fiscal', texte: 'Nos avocats conseillent les entreprises, leurs dirigeants et actionnaires, ainsi que les particuliers, dans tous les domaines de la fiscalité, dans un contexte national et international. Ils assurent également leur défense en cas de litige, au stade du contentieux administratif et judiciaire.',
    situations: ['Impôt des sociétés', 'Impôt des personnes physiques', 'TVA', 'Droits d’enregistrement', 'Droits de succession', 'Rulings en ces matières', 'Responsabilité civile professionnelle relative aux professions comptables et fiscales'] },
  { nom: 'Planification patrimoniale', texte: 'Nos avocats conseillent les familles pour la structuration et l’optimisation fiscale de leur patrimoine entrepreneurial, financier et immobilier. Ils les assistent pour la planification et la transmission successorale en vue de limiter les droits de succession, y compris dans un contexte transnational.',
    situations: ['Donations', 'Successions', 'Sociétés patrimoniales', 'Sociétés simples', 'Fondations', 'Testaments', 'Pactes successoraux', 'Conventions matrimoniales et de vie commune', 'Mandats extrajudiciaires', 'Assurances-vie'] },
  { nom: 'Droit social', texte: 'Notre département Social conseille les entreprises et les particuliers en droit du travail et de la sécurité sociale.',
    situations: ['Engagement et recrutement (négociation et rédaction des contrats de travail)', 'Rupture du contrat de travail (négociations, lettres de licenciement, évaluation des indemnités, convention transactionnelle)', 'Rédaction des règlements internes (règlement de travail, car policy)', 'Rémunération et avantages sociaux', 'Santé et bien-être au travail (prévention, trajet de réintégration, harcèlement)', 'Mobilité internationale (permis de travail, lettre de détachement)', 'Vie privée au travail et traitement des données personnelles', 'Dirigeants (convention de management, statut social)', 'Élections sociales', 'Contrôles sociaux (lois sociales, ONSS, bien-être au travail)', 'Droit pénal social (accidents du travail)', 'Droit collectif', 'Restructuration, transfert et fermeture d’entreprises', 'Représentation devant les cours et tribunaux du travail belges'] },
  { nom: 'Propriété intellectuelle', texte: 'La propriété intellectuelle fait partie du patrimoine d’une entreprise. Elle peut lui donner une identité qui la différencie de ses concurrents, voire une exclusivité technologique.',
    situations: ['Marques, brevets, droits d’auteur, noms de domaine, noms commerciaux, appellations d’origine, indications géographiques'] },
  { nom: 'Distribution et consommation', texte: 'Notre équipe assiste les entreprises dans leurs choix stratégiques portant sur la mise en place de leur organisation commerciale et de leur réseau de distribution, en tenant compte des contraintes réglementaires spécifiques entourant la commercialisation de leurs produits et services.', situations: [] },
  { nom: 'Data Protection & IT', texte: 'La technologie soulève des questions juridiques, et de nouvelles règles imposent aux entreprises des obligations de conformité.', situations: [] },
  { nom: 'Médiation', texte: 'La médiation est un mode de résolution des conflits commerciaux et sociaux.', situations: [] },
  { nom: 'Sport', texte: 'Le cabinet accompagne les athlètes, les clubs, les agents, les fédérations sportives et les entreprises.', situations: [] },
];
