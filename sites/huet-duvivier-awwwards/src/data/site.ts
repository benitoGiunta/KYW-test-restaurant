// Données : data/avocats/huet-duvivier/donnees.json et site-actuel/textes/. Aucune valeur inventée.
export const cabinet = {
  nom: 'Avocats Huet-Duvivier', // donnees.nom
  rue: 'Rue Jean-Baptiste Brabant 24, boîte 8', // donnees.adresses
  lieu: 'Les Avresses',
  ville: '5000 Namur',
  plan: 'https://maps.app.goo.gl/XZmXQ11zepL3fRiN8', // donnees.carte_url (lien du site)
  geo: { lat: 50.4650953, lon: 4.8722123 },
  // donnees.telephones
  tels: [
    { aff: '081\u00a073\u00a079\u00a040', href: 'tel:+3281737940' },
    { aff: '0472\u00a060\u00a029\u00a066', href: 'tel:+32472602966' },
  ],
  // donnees.horaires (disponibilité téléphonique, pas des heures d'ouverture)
  permanence: [
    { jours: 'Du lundi au mercredi', heures: 'de 14\u00a0h\u00a030 à 17\u00a0h' },
    { jours: 'Jeudi et vendredi', heures: 'de 14\u00a0h\u00a030 à 16\u00a0h' },
  ],
  baseline: 'Une défense attentive et adaptée à chaque moment de votre vie.', // donnees.baseline
  presentation:
    'Maîtres Nathalie Duvivier et Hélène Huet accompagnent particuliers et professionnels en droit de la circulation, responsabilité civile et assurances, indemnisation du préjudice corporel, droit familial, contrats, bail et biens.', // donnees.presentation
  approche:
    'Le cabinet privilégie une approche lisible\u00a0: comprendre votre situation, identifier les enjeux, puis définir une stratégie proportionnée au dossier.', // donnees.approche
  aideJuridique: 'https://avocats.be/aide-juridique',
};

// donnees.fondateur et textes/accueil.txt (histoire)
export const relais = [
  { id: 'jp-huet', nom: 'Me JP Huet', deces: true, role: 'Docteur en droit, fondateur du cabinet.', serment: 'A prêté serment en 1967.' },
  { id: 'duvivier', nom: 'Me Nathalie Duvivier', deces: false, role: 'Licenciée en droit, administrateur de la société.', serment: 'A prêté serment en 1998.' },
  { id: 'huet', nom: 'Me Hélène Huet', deces: false, role: 'Titulaire d’un master en droit, collaboratrice.', serment: 'A prêté serment en 2024.' },
];

export const histoire = [
  'Depuis sa création par Me JP Huet, l’histoire du cabinet s’inscrit dans la durée, ancrée sur une pratique de proximité et une gestion personnalisée des dossiers rendues possibles par sa structure familiale. En bref, le cabinet se caractérise par son approche humaine.',
  'Formée par Me JP Huet, Me Duvivier se charge désormais de la formation de Me H. Huet, lui rappelant les valeurs jadis inculquées par son patron de stage\u00a0: rigueur, confraternité, honnêteté et engagement.',
  'Fortes de cet héritage, Me Duvivier et Me Huet assurent la continuité du cabinet et accompagnent chaque client de manière personnalisée.',
];

export const avocats = [
  {
    id: 'nathalie-duvivier', nom: 'Nathalie Duvivier', court: 'Me Duvivier',
    titre: 'Avocate, administrateur de la société', // donnees.avocats
    barreau: 'Barreau de Namur-Dinant', // annuaire
    email: 'n.duvivier@avocatshd.be',
    langues: 'Français', // annuaire
    parcours: [
      'Licenciée en droit de l’UCL, Maître Nathalie Duvivier est inscrite au barreau de Namur depuis septembre 1998.',
      'Elle a été membre de la Commission des Honoraires de 2012 à 2024 et membre du Conseil de l’Ordre de 2018 à 2021.',
      'Oratrice de la Rentrée solennelle du Barreau de Namur en décembre 2007\u00a0: «\u00a0Tu Quoque Filia Mea\u00a0».',
    ],
    preferentielles: ['Responsabilité, assurances, circulation routière', 'Droit de la responsabilité médicale'], // annuaire
    sansMatieres: [] as string[],
  },
  {
    id: 'helene-huet', nom: 'Hélène Huet', court: 'Me Huet',
    titre: 'Avocate, collaboratrice',
    barreau: 'Barreau de Namur-Dinant',
    email: 'h.huet@avocatshd.be',
    langues: 'Français',
    parcours: [
      'Diplômée de l’UCL en 2024, master en droit civil et pénal, elle prête serment en septembre 2024.',
      'Elle a défendu le mémoire intitulé «\u00a0Les modes d’indemnisation du dommage corporel\u00a0- forfait, rente, capital\u00a0: La guerre des Trois aura-t-elle lieu\u00a0?\u00a0».',
      'Elle est également certifiée en droit des assurances (formation UCL 2026).',
    ],
    preferentielles: [] as string[],
    sansMatieres: ['responsabilite-medicale'],
  },
];

// textes/accueil.txt (cinq domaines, mots du cabinet). La présentation de l'accueil nomme les deux avocates
// pour tout sauf la responsabilité médicale, que l'annuaire ne cite que pour Me Duvivier.
export const matieres = [
  { id: 'circulation-routiere', nom: 'Circulation routière', texte: 'Infractions, accidents, permis, assurances et conséquences civiles ou pénales.' },
  { id: 'prejudice-corporel', nom: 'Préjudice corporel', texte: 'Évaluation du dommage, expertises, négociation et indemnisation des victimes.' },
  { id: 'responsabilite-civile', nom: 'Responsabilité civile', texte: 'Responsabilité, assurances et litiges liés au dommage.' },
  { id: 'responsabilite-medicale', nom: 'Responsabilité médicale', texte: 'Accompagnement dans les dossiers de responsabilité médicale.' },
  { id: 'famille-patrimoine', nom: 'Famille et patrimoine', texte: 'Droit de la famille, contrats, bail, biens et conflits civils du quotidien.' },
];


// donnees.honoraires (textes du site)
export const honoraires = [
  { titre: 'Information', texte: 'Les modalités sont expliquées au début du dossier, selon sa nature, son urgence et les diligences nécessaires.' },
  { titre: 'Provisions', texte: 'Une provision peut être demandée afin d’organiser le traitement du dossier avec visibilité.' },
  { titre: 'Protection juridique', texte: 'Le cabinet peut tenir compte d’une éventuelle assurance protection juridique ou aide applicable.' },
];

export const miseEnGarde = 'N’indiquez pas d’informations confidentielles dans votre premier message\u00a0: décrivez brièvement l’objet de votre demande, le cabinet vous recontacte.';
export const mailRdv = `mailto:n.duvivier@avocatshd.be,h.huet@avocatshd.be?subject=${encodeURIComponent('Demande de rendez-vous')}`;
