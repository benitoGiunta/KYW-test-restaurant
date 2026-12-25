// Faits du cabinet (data/avocats/bouvier-avocats/donnees.json et site-actuel/textes/). Aucun contenu illustratif.
export const cabinet = {
  nom: 'Cabinet d’avocats Bouvier',
  structure: 'BOUVIER SRL',
  bce: '0740.852.544',
  barreau: 'Barreau de Namur-Dinant',
  rue: 'Avenue Reine Elisabeth 40',
  cp: '5000',
  commune: 'Namur',
  quartier: 'Beez',
  telephone: '081 25 01 00',
  email: 'info@bouvier.be',
  jours: 'Du lundi au vendredi',
  heures: 'de 7h30 à 18h30',
  fondation: 1967,
  presentation: 'Notre cabinet allie l’expérience des aînés à la vivacité des jeunes collaborateurs. Il est proche du centre-ville de Namur et des autoroutes.',
  deontologie: 'https://avocats.be/deontologie',
  aideJuridique: 'https://avocats.be/aide-juridique',
};
export const telHref = `tel:+32${cabinet.telephone.replace(/\D/g, '').slice(1)}`;
export const adresseLigne = `${cabinet.rue}, ${cabinet.cp} ${cabinet.commune} (${cabinet.quartier})`;
export const description = `${cabinet.nom}, à Beez (Namur) : matières, avocats, questions fréquentes, honoraires et prise de rendez-vous.`;

export interface Avocat {
  id: string; prenom: string; nom: string; statut: string; barreau: string | null; inscription: string;
  matieres: string[]; preferentielles: string[]; mandats: string[]; formation: string[]; aide: boolean; photo: string;
}
export const avocats: Avocat[] = [
  { id: 'thibault', prenom: 'Thibault', nom: 'Bouvier', statut: 'Associé', barreau: cabinet.barreau, inscription: 'Prestation de serment le 14 janvier 1992',
    matieres: ['Droit fiscal', 'Régularisations fiscales', 'Droit immobilier', 'Droit patrimonial', 'Planification successorale', 'Droit des sociétés', 'Droit commercial', 'Droit des affaires', 'Faillites et liquidations'],
    preferentielles: ['Droit des biens', 'Droit commercial', 'Droit pénal des affaires', 'Droit de la construction', 'Droit fiscal'],
    mandats: ['Curateur', 'Administrateur de biens'],
    formation: ['1986-1988 : candidature en droit, Université de Namur', '1988-1991 : licence en droit, UCLouvain', '1991-1992 : licence de spécialisation en droit économique, UCLouvain (grande distinction)', '1992-1993 : licence de spécialisation en droit fiscal, ULB (distinction)'],
    aide: false, photo: 'photos/thibault.webp' },
  { id: 'geoffroy', prenom: 'Geoffroy', nom: 'Bouvier', statut: 'Associé', barreau: cabinet.barreau, inscription: 'Prestation de serment en septembre 1993',
    matieres: ['Droit des assurances', 'Droit commercial', 'Droit familial', 'Droit pénal'],
    preferentielles: ['Droit des biens', 'Droit pénal', 'Responsabilité, assurances, circulation routière', 'Droit médical'],
    mandats: ['Curateur'],
    formation: ['1987-1989 : candidature en droit, Université de Namur (avec distinction)', '1989-1992 : licence en droit, UCLouvain (avec distinction)', '1992-1993 : licence de spécialisation en droit économique et des assurances, ULB (avec grande distinction)'],
    aide: false, photo: 'photos/geoffroy.webp' },
  { id: 'justine', prenom: 'Justine', nom: 'Bouvier', statut: 'Associée', barreau: cabinet.barreau, inscription: 'Prestation de serment le 24 septembre 2021',
    matieres: ['Droit commercial', 'Droit des biens', 'Droit pénal', 'Droit immobilier', 'Droit familial', 'Droit de la circulation routière', 'Droit des malades mentaux'],
    preferentielles: [], mandats: [],
    formation: ['2015-2018 : bachelier en droit, Université de Namur', '2018-2020 : master en droit de l’entreprise, UCLouvain', '2020-2021 : LL.M. in International Business Law, ULB (avec distinction)', 'Membre de la Conférence du Jeune Barreau depuis 2022'],
    aide: true, photo: 'photos/justine.webp' },
  { id: 'henri', prenom: 'Henri', nom: 'Lesne', statut: 'Collaborateur', barreau: cabinet.barreau, inscription: 'A rejoint le barreau de Namur en 2021',
    matieres: ['Droit des assurances', 'Droit de la responsabilité civile et des contrats', 'Droit de la santé et du dommage corporel', 'Droit social', 'Droit de la circulation', 'Droit du bail'],
    preferentielles: ['Responsabilité, assurances, circulation routière', 'Droit du travail', 'Réparation du dommage', 'Droit de la sécurité sociale', 'Droit social'],
    mandats: [],
    formation: ['Bachelier en droit, Université de Namur', 'Master en droit, UCLouvain (finalité justice civile et pénale, options droit de la santé et droit des assurances)', '2018 : Moot Court avec l’Université de Namur (concours de plaidoiries devant la Cour constitutionnelle, procès fictif)'],
    aide: true, photo: 'photos/henri.webp' },
  { id: 'lise', prenom: 'Lise', nom: 'Roiseux', statut: 'Collaboratrice', barreau: null, inscription: 'Prestation de serment le 28 avril 2023',
    matieres: ['Droit de la famille', 'Droit de la jeunesse', 'Droit du bail', 'Droit des assurances', 'Droit de la circulation routière'],
    preferentielles: [], mandats: [],
    formation: ['2017-2021 : bachelier en droit, Université Saint-Louis Bruxelles (option interdisciplinaire, satisfaction)', '2020-2022 : master en droit, finalité justice civile et pénale, UCLouvain, options droit de la famille et droit des assurances (distinction)'],
    aide: false, photo: 'photos/lise.webp' },
  { id: 'claire', prenom: 'Claire', nom: 'Guillaume', statut: 'Collaboratrice', barreau: cabinet.barreau, inscription: 'Prestation de serment le 25 octobre 2024',
    matieres: ['Droit commercial', 'Droit pénal', 'Droit des biens', 'Droit familial', 'Droit de la circulation routière', 'Droit de la responsabilité civile', 'Droit des assurances', 'Droit des malades mentaux', 'Droit de la propriété intellectuelle', 'Droit du numérique'],
    preferentielles: [], mandats: [],
    formation: ['2017-2021 : bachelier en droit, Université de Namur', '2021-2023 : master en droit, finalité civile et pénale, ULB', '2023-2024 : master complémentaire en IP/IT, Université Paris 1 Panthéon-Sorbonne'],
    aide: true, photo: 'photos/claire.webp' },
];
export const nomDe = (a: Avocat) => `Me ${a.prenom} ${a.nom}`;
export const titreDe = (a: Avocat) => {
  const titre = a.statut === 'Associée' || a.statut === 'Collaboratrice' ? 'avocate' : 'avocat';
  return a.barreau ? `${titre} au ${a.barreau.replace(/^B/, 'b')}` : titre;
};

// `qui` : identifiant, ou [identifiant, libellé de SA fiche quand il diffère du nom de la matière].
export interface Matiere { id: string; nom: string; qui: (string | [string, string])[]; situations: string[] }
export const matieres: Matiere[] = [
  { id: 'familial', nom: 'Droit familial', qui: ['geoffroy', 'justine', ['lise', 'Droit de la famille'], 'claire'], situations: ['Contrats de mariage', 'Divorce à l’amiable', 'Garde d’enfants'] },
  { id: 'penal', nom: 'Droit pénal', qui: ['geoffroy', 'justine', 'claire'], situations: ['Défense devant les tribunaux', 'Garde à vue et auditions', 'Demande de remise en liberté'] },
  { id: 'immobilier', nom: 'Droit immobilier', qui: ['thibault', 'justine'], situations: ['Rédaction et négociation de contrats de vente ou de baux', 'Litiges entre propriétaires et locataires', 'Assistance dans les procédures de succession immobilière'] },
  { id: 'biens', nom: 'Droit des biens', qui: ['thibault', 'geoffroy', 'justine', 'claire'], situations: ['Contrats de vente', 'Litiges de voisinage'] },
  { id: 'assurances', nom: 'Droit des assurances', qui: ['geoffroy', 'henri', 'lise', 'claire'], situations: ['Interprétation des polices d’assurance', 'Litiges avec les assureurs', 'Refus de couverture ou de sinistre'] },
  { id: 'travail', nom: 'Droit du travail', qui: ['henri'], situations: ['Rédaction et négociation de contrats de travail', 'Conflits entre employeurs et employés', 'Licenciement abusif ou discrimination au travail'] },
  { id: 'commercial', nom: 'Droit commercial', qui: ['thibault', 'geoffroy', 'justine', 'claire'], situations: ['Rédaction et négociation de contrats commerciaux', 'Litiges commerciaux'] },
  { id: 'affaires', nom: 'Droit des affaires', qui: ['thibault'], situations: ['Structuration de transactions financières'] },
  { id: 'societes', nom: 'Droit des sociétés', qui: ['thibault'], situations: ['Rédaction et négociation des statuts', 'Opérations de fusion-acquisition', 'Conflits entre actionnaires', 'Gouvernance d’entreprise'] },
  { id: 'faillites', nom: 'Faillites et liquidations', qui: ['thibault'], situations: ['Procédures de faillite', 'Accords de règlement avec les créanciers', 'Vente d’actifs et liquidation des dettes'] },
  { id: 'fiscal', nom: 'Droit fiscal', qui: ['thibault'], situations: [] },
  { id: 'regularisations', nom: 'Régularisations fiscales', qui: ['thibault'], situations: ['Préparation et dépôt de déclarations rectificatives', 'Négociation de modalités de paiement des impôts dus', 'Représentation des contribuables devant l’administration fiscale en cas de litige'] },
  { id: 'patrimonial', nom: 'Droit patrimonial', qui: ['thibault'], situations: ['Rédaction de testaments', 'Mise en place de donations'] },
  { id: 'succession', nom: 'Planification successorale', qui: ['thibault'], situations: ['Résolution de problèmes liés à la succession'] },
  // Matières préférentielles des fiches de l'annuaire, avec leur libellé exact (sans situations : hors roue).
  { id: 'penal-affaires', nom: 'Droit pénal des affaires', qui: ['thibault'], situations: [] },
  { id: 'construction', nom: 'Droit de la construction', qui: ['thibault'], situations: [] },
  { id: 'medical', nom: 'Droit médical', qui: ['geoffroy'], situations: [] },
  { id: 'dommage', nom: 'Réparation du dommage', qui: ['henri'], situations: [] },
  { id: 'securite-sociale', nom: 'Droit de la sécurité sociale', qui: ['henri'], situations: [] },
  { id: 'circulation', nom: 'Droit de la circulation routière', qui: [['geoffroy', 'Responsabilité, assurances, circulation routière'], 'justine', 'lise', 'claire', ['henri', 'Droit de la circulation']], situations: [] },
  { id: 'bail', nom: 'Droit du bail', qui: ['henri', 'lise'], situations: [] },
  { id: 'jeunesse', nom: 'Droit de la jeunesse', qui: ['lise'], situations: [] },
  { id: 'social', nom: 'Droit social', qui: ['henri'], situations: [] },
  { id: 'sante', nom: 'Droit de la santé et du dommage corporel', qui: ['henri'], situations: [] },
  { id: 'rc-contrats', nom: 'Droit de la responsabilité civile et des contrats', qui: ['henri'], situations: [] },
  { id: 'rc', nom: 'Droit de la responsabilité civile', qui: ['claire'], situations: [] },
  { id: 'malades-mentaux', nom: 'Droit des malades mentaux', qui: ['justine', 'claire'], situations: [] },
  { id: 'pi', nom: 'Droit de la propriété intellectuelle', qui: ['claire'], situations: [] },
  { id: 'numerique', nom: 'Droit du numérique', qui: ['claire'], situations: [] },
];
export const quiDe = (m: Matiere) => m.qui.map((q) => {
  const [id, libelle] = typeof q === 'string' ? [q, null] : q;
  return { a: avocats.find((x) => x.id === id)!, libelle };
});

// Questions publiées à la page FAQ du cabinet, réponses reprises telles quelles.
export const faq = [
  { id: 'conseil', q: 'J’ai besoin d’un conseil', r: `Pour toute demande de conseil, nous vous invitons à prendre contact par téléphone à notre secrétariat au ${cabinet.telephone} afin de fixer une consultation. Un conseil juridique constructif ne peut être donné sans que nous ayons connaissance de votre dossier et des pièces qu’il contient.` },
  { id: 'tribunal', q: 'Je dois me rendre au tribunal', r: 'Dès réception de votre avis de fixation, nous vous invitons à prendre contact avec notre secrétariat afin que nous puissions vous rencontrer.' },
  { id: 'loyers', q: 'Mon locataire ne paye pas ses loyers', r: 'En fonction de votre dossier, du montant des arriérés des loyers et de l’attitude de votre locataire, nous pourrons vous conseiller afin d’envisager soit une conciliation, soit une procédure judiciaire.' },
  { id: 'creance', q: 'Je veux récupérer mon argent', r: 'Une action en récupération de créance est différente lorsque nous agissons contre une entreprise ou un particulier. Nous devrons analyser vos éventuelles conditions générales ainsi que l’historique de votre relation pour vous conseiller utilement.' },
  { id: 'faillite', q: 'Je veux me mettre en faillite', r: 'Se déclarer en faillite n’est pas une décision qu’il faut prendre à la légère. Nous devrons analyser avec vous vos difficultés et vérifier si d’autres solutions ne sont pas envisageables.' },
];

export type Ton = 'paille' | 'ciel' | 'menthe';
const rotation: Ton[] = ['ciel', 'paille', 'menthe'];
export interface Cran { slug: string; texte: string; ton: Ton; href: string; matiere: Matiere | null; reponse: string | null }
// Les crans de la roue : les questions de la FAQ, puis les situations publiées par matière (libellés nominaux).
export const crans: Cran[] = [
  ...faq.map((f) => ({ slug: f.id, texte: f.q, href: `/faq/#${f.id}`, matiere: null, reponse: f.r })),
  ...matieres.flatMap((m) => m.situations.map((t, i) => ({ slug: `${m.id}-${i + 1}`, texte: t, href: `/matieres/#${m.id}`, matiere: m, reponse: null }))),
].map((c, i) => ({ ...c, ton: rotation[i % 3] }));

export const honoraires = {
  methode: 'Les honoraires rémunèrent le travail intellectuel de l’avocat. Notre cabinet travaille sur base d’un tarif horaire. Ce dernier vous est précisé lors de notre rencontre.',
  provision: 'Les frais et honoraires se règlent régulièrement par le biais de provisions ou d’états intermédiaires et à la clôture du dossier.',
  prestations: 'Les honoraires couvrent notamment : correspondance usuelle, consultations et avis, actes de procédure, conventions, conclusions, réunions utiles à l’avancement du dossier, recherches juridiques si besoin, comparutions aux audiences, plaidoiries et démarches habituelles liées au traitement d’un dossier.',
};

export const dimensions: Record<string, [number, number]> = {
  'photos/thibault.webp': [640, 853], 'photos/geoffroy.webp': [640, 853], 'photos/justine.webp': [640, 858],
  'photos/henri.webp': [640, 657], 'photos/lise.webp': [640, 681], 'photos/claire.webp': [640, 744],
  'photos/christian.webp': [800, 752], 'photos/facade.webp': [1536, 1272], 'photos/salle.webp': [1400, 1050],
  'photos/groupe.webp': [1600, 1200], 'photos/logo.png': [600, 137],
};
