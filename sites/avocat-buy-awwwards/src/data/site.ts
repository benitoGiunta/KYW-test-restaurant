// Toute donnée vient de data/avocats/avocat-buy/{donnees.json,dossier.md}. Rien d’inventé.
const nb = '\u00a0';

export const cabinet = {
  nom: 'Julien Buy', // logo et accueil du site du cabinet
  metier: 'Avocat fiscaliste', // baseline
  ville: 'Namur',
  email: 'j.buy@avocat.be', // contact/
  horaires: [['Lundi au vendredi', `9${nb}h à 18${nb}h`], ['Rendez-vous', 'Sur rendez-vous uniquement']], // accueil
  bureaux: [
    { libelle: 'Cabinet principal', rue: 'Rue Henri Lemaître 53', ville: '5000 Namur (Salzinnes)', tel: '+32 81 40 79 40', telHref: 'tel:+3281407940', telAff: '081 40 79 40' },
    { libelle: 'Cabinet secondaire', rue: "Rue de l’Escalier 29", ville: '5000 Beez (Namur)', tel: '+32 497 26 64 83', telHref: 'tel:+32497266483', telAff: '0497 26 64 83' },
  ], // contact/, mentions-legales/
  reseaux: [
    ['LinkedIn', 'https://www.linkedin.com/in/julien-buy-4796b5186/'],
    ['Facebook', 'https://www.facebook.com/Avocat.Julien.Buy'],
  ],
  rendezVousUrl: null as string | null, // aucun agenda en ligne
};

export const avocat = {
  nom: 'Julien Buy',
  titre: 'Avocat au barreau de Namur', // a-propos-de-nous/
  presentation: "Associé du cabinet Walter, bureau d’avocats à Namur, j’entends vous rendre un service personnalisé, être à l’écoute de vos besoins et de vos souhaits et traiter personnellement votre dossier.", // accueil
  actif: 'Je suis actif principalement dans le droit fiscal : dossiers de contentieux et dossiers de consultance.',
  parcours: [
    ['2007', "Juriste au département « Corporate Tax » d’Ernst & Young, à Bruxelles"],
    ['2009', 'Avocat au barreau de Namur'],
    ['2016', 'Master en gestion fiscale (ULB, Solvay), grande distinction'],
    ['2018', 'Médiateur de dettes'],
    ['2024', 'Curateur de faillites'],
  ],
  formation: ['Master en droit (UCL)', 'Master complémentaire en droit économique et fiscal (ULg)'],
  enseignement: "Séminaires et cours en matière fiscale aux Ateliers des FUCaM, à l’O.E.C.C.B.B. et à l’EPHEC.",
};

export type Matiere = { id: string; nom: string; detail?: string; situations: string[] };
export const groupes: { id: string; titre: string; court: string; matieres: Matiere[] }[] = [ // matieres-preferentielles/
  { id: 'fiscal', titre: 'Droit fiscal', court: 'Impôts, TVA, fiscalité communale, patrimoine', matieres: [
    { id: 'contentieux', nom: 'Contentieux fiscal', detail: 'Impôts sur les revenus, TVA, fiscalité communale, etc.', situations: ['Réponse à un avis de rectification', 'Réclamation', 'Conciliation fiscale', 'Recours judiciaire, défense en justice'] },
    { id: 'endettement', nom: 'Endettement fiscal', situations: ["Surséance indéfinie au recouvrement de l’impôt", 'Règlement administratif de dettes', "Demande de remise d’amendes et d’exonération des intérêts de retard"] },
    { id: 'regularisation', nom: 'Régularisation fiscale', situations: ['Assistance dans le rapatriement de fonds étrangers'] },
    { id: 'patrimoine', nom: 'Planification patrimoniale', situations: ['Programmation successorale', "Cession d’entreprises"] },
    { id: 'droits-auteur', nom: "Fiscalité des droits d’auteurs", situations: [] },
    { id: 'ruling', nom: 'Consultation', situations: ['Demande de ruling au Service des décisions anticipées (SDA)'] },
    { id: 'demembrement', nom: 'Démembrements de propriété', situations: ['Usufruit, superficie, emphytéose'] },
  ] },
  { id: 'difficulte', titre: 'Entreprises et personnes en difficulté financière', court: 'Réorganisation judiciaire, faillite, médiation de dettes', matieres: [
    { id: 'entreprises', nom: 'Entreprises et indépendants en difficulté', situations: ['Procédure en réorganisation judiciaire (PRJ)', 'Faillite'] },
    { id: 'personnes', nom: 'Personnes en difficulté', situations: ['Médiation de dettes'] },
  ] },
  { id: 'autres', titre: 'Autres matières', court: 'Recouvrement, bail, roulage, actionnaires', matieres: [
    { id: 'recouvrement', nom: 'Recouvrement de créances', situations: ['Mise en demeure', 'Citation'] },
    { id: 'bail', nom: 'Droit du bail', detail: 'Y compris le bail commercial.', situations: [] },
    { id: 'roulage', nom: 'Roulage', situations: [] },
    { id: 'actionnaires', nom: 'Conflits entre actionnaires', situations: [] },
  ] },
];

export const honoraires = { // honoraires/
  premier: `125${nb}€${nb}HTVA`,
  lignes: [
    ['Première réunion', `Une heure au maximum pour examiner la situation et donner les premiers conseils. 125,00${nb}€${nb}HTVA. TVA de 21${nb}% en sus. Les frais et débours sont comptés séparément.`],
    ['Tarification horaire', `Dans la majorité des cas. En 2025, entre 100,00${nb}€${nb}HTVA et 150,00${nb}€${nb}HTVA de l’heure, selon la matière, la complexité du dossier et la situation financière, avec un taux majoré en cas d’urgence. TVA de 21${nb}% en sus. Les frais et débours sont comptés séparément.`],
    ['Forfait', 'Négociable dans certains cas.'],
    ['Abonnement', 'Possible pour des questions récurrentes.'],
    ["Convention d’honoraires", 'Envoyée avant toute prestation.'],
    ['Provisions', 'Facturation par provisions, avec des factures intermédiaires envoyées régulièrement.'],
    ['Frais et débours', 'Comptés séparément.'],
    ['TVA', `21${nb}% en sus.`],
  ],
};

export const publications: [string, string][] = [ // publications/
  ['2025', '« Les délais d’imposition et de recouvrement en matière d’impôts directs », Le Manuel de procédure fiscale, 4e édition, Anthemis'],
  ['2025', 'Avec V. Lissoir, « Actualités 2024 en matière de procédure fiscale », Le droit fiscal en Belgique, Anthemis'],
  ['2024', 'Avec V. Lissoir, « Actualités 2023 en matière de procédure fiscale », Le droit fiscal en Belgique, Anthemis'],
  ['2023', 'Avec V. Lissoir, « Actualités 2022 en matière de procédure fiscale », Le droit fiscal en Belgique, Anthemis'],
  ['2023', 'Avec R. Gason, « Le règlement collectif de dettes en 2022 », La nouvelle loi sur l’insolvabilité et les PME, Anthemis'],
  ['2021', 'Avec M. Laluye, « Actualités 2020 en matière de procédure fiscale », Le droit fiscal en Belgique, Anthemis'],
  ['2020', 'Avec M. Laluye, « Actualités 2019 en matière de procédure fiscale », Le droit fiscal en Belgique, Anthemis'],
  ['2019', 'Avec Ch. Lenoir, « Les moyens de preuve » et « Les délais d’imposition », Le Manuel de procédure fiscale, 3e édition, Anthemis'],
  ['2019', 'Avec E. Dassy, « Actualités 2018 en matière de procédure fiscale », Le droit fiscal en Belgique, Anthemis'],
  ['2018', 'Avec E. Dassy, « Actualités 2017 en matière de procédure fiscale », Le droit fiscal en Belgique, Anthemis'],
  ['2017', '« Actualités 2016 en matière de procédure fiscale », Le droit fiscal en Belgique, Anthemis'],
];

export const mentions = { bce: '0823.877.319', tva: 'BE0823.877.319' };
export const credit = 'Photos : cabinet Julien Buy';
