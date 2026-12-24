// Sources : data/avocats/yves-printz/donnees.json (S1 = yvesprintzavocat.be, relevé le 24/12/2026).
const nb = '\u00a0';
export const cabinet = {
  nom: "Cabinet d'avocat Yves Printz", // S1
  rue: 'Rue Patenier 57', // S1
  cp: '5000',
  commune: 'Namur',
  quartier: 'Salzinnes',
  telephone: `081${nb}73${nb}82${nb}79`, // S1
  tel: 'tel:+3281738279',
  email: 'y.printz@avocat.be', // S1
  geo: { lat: 50.4634521, lon: 4.8462706 }, // donnees.json geo
  plan: 'https://www.openstreetmap.org/?mlat=50.46345&mlon=4.84627#map=18/50.46345/4.84627',
  linkedin: 'https://www.linkedin.com/in/yvesprintz/', // S1
  siteActuel: 'https://www.yvesprintzavocat.be',
  conditions:
    'https://uploads-ssl.webflow.com/5fd9e682699937d38451b9c4/6177b0c02a6e1a5474d9fafb_conditions%20g%C3%A9n%C3%A9rales%20d%27intervention%20.pdf', // S1 honoraires
};

export const avocat = {
  nom: 'Yves Printz',
  titre: 'Avocat au barreau de Namur', // S1 /nos-avocats
  inscription: '1987',
  parcours: [
    { an: '1986', quoi: 'Licence en droit, Université catholique de Louvain.' },
    { an: '1987', quoi: 'Licence en droit et économie des assurances, Université libre de Bruxelles. Inscription au barreau de Namur la même année.' },
    { an: '1990 à 1994', quoi: "Assistant-chercheur à l'Institut d'Informatique et à la Faculté de droit de l'Université de Namur : droit des nouvelles technologies et droit de la santé, cellule de Technology Assessment." },
    { an: 'Depuis 2016', quoi: 'Professeur de procédure civile dans la formation des avocats stagiaires.' },
  ],
  fonctions: [
    "Trésorier adjoint et membre du Conseil de l'Ordre du barreau de Namur.",
    'Administrateur de la Caisse de prévoyance des avocats et des huissiers de justice.',
    "Membre de la Commission « droit et pratiques judiciaires » et de la Commission des finances de l'Ordre des barreaux francophones et germanophone.",
    'Membre du Rotary International, ancien président du Club Rotary Namur Val mosan.',
    'Auteur de quelques publications.',
  ],
};

// Libellés et situations : S1 /nos-activites (réunion des blocs, coquilles corrigées).
// Textes : reformulation fidèle, sans « expertise », « garantir » ni superlatif.
export const matieres = [
  { id: 'civil', nom: 'Droit civil', court: 'Civil', voir: 'le droit civil',
    texte: "Prévenir ou résoudre les conflits entre particuliers : rédiger vos contrats, faire face à une mauvaise exécution par l'autre partie, régler un problème de voisinage, de bail, de colocation, de copropriété ou des relations difficiles entre propriétaire et locataire.",
    situations: ['Rédaction de contrat', 'Rupture de contrat', 'Bail et location', 'Copropriété', 'Troubles de voisinage', 'Conflits entre particuliers'] },
  { id: 'famille', nom: 'Droit de la famille', court: 'Famille', voir: 'le droit de la famille',
    texte: "Une séparation et le partage des biens communs, une succession qui s'annonce difficile entre héritiers après la perte d'un proche, la question de l'hébergement des enfants : le cabinet répond à ces questions et vous accompagne dans cette période douloureuse.",
    situations: ['Divorce', 'Séparation', 'Succession', 'Filiation', 'Tutelle', 'Pension alimentaire'] },
  { id: 'responsabilite', nom: 'Responsabilité civile et pénale', court: 'Responsabilité', voir: 'la responsabilité civile et pénale',
    texte: "Un particulier estime que votre comportement n'a pas été prudent, ou le procureur du Roi vous cite devant le tribunal de police ou correctionnel : le cabinet vous épaule dans ces situations angoissantes. Si vous êtes victime, il vous aide à faire évaluer votre préjudice.",
    situations: ['Défense pénale', 'Délits et crimes', 'Contravention', 'Préjudice corporel', 'Préjudice matériel', 'Dommage subi', 'Assurances'] },
  { id: 'commercial', nom: 'Droit commercial', court: 'Commercial', voir: 'le droit commercial',
    texte: "Les relations entre entreprises (ventes, fournitures, franchise), les conflits entre actionnaires et les difficultés financières de votre société : réorganisation judiciaire, faillite, assignation par un créancier qui veut récupérer ses factures.",
    situations: ['Droit des sociétés', 'Liquidation et faillite', 'Recouvrement de créances', 'Droit bancaire', 'Litige entre actionnaires', 'Cession de parts sociales'] },
  { id: 'administratif', nom: 'Droit administratif', court: 'Administratif', voir: 'le droit administratif',
    texte: "Le droit administratif organise l'administration et ses relations avec les administrés, qu'il s'agisse de la puissance publique ou d'institutions comme les universités. Le cabinet vous guide dans ce droit spécifique.",
    situations: ["Conflit avec l'administration", 'Marchés publics', 'Urbanisme', 'Partenariat public-privé', 'Responsabilité des autorités publiques', 'Refus de nomination', 'Subventions'] },
  { id: 'social', nom: 'Droit social et fiscal', court: 'Social et fiscal', voir: 'le droit social et fiscal',
    texte: "Le cabinet intervient en cas de licenciement, de litige sur le paiement d'indemnités ou de conflit au travail. Il traite aussi les difficultés avec l'administration fiscale, qui ne mesure pas toujours la réalité de vos charges ou la construction juridique de votre activité.",
    situations: ['Contrat de travail', 'Licenciement', "Conflit d'ordre professionnel", 'Impôts', 'Charges professionnelles', 'Fixation des revenus professionnels'] },
];

// S1 /nos-valeurs, reprises dans les mots du cabinet.
export const valeurs = [
  { titre: 'Écoute et contact direct', texte: 'Un contact direct et personnalisé : d’abord vous écouter et comprendre ce que vous attendez, puis vous conseiller selon votre situation.' },
  { titre: 'Visage humain', texte: 'Une structure légère et proche du justiciable, par choix.' },
  { titre: 'Un cabinet « artisan »', texte: "Un cabinet qui maîtrise sa taille, ses frais d'exploitation et ses champs d'action, et limite les coûts non essentiels." },
];

// S1 /nos-honoraires et conditions générales (publiées vers 2021, taux indexable).
export const honoraires = {
  taux: `100${nb}€`,
  regles: [
    'Le cabinet applique, en principe, une tarification horaire.',
    `Le tarif horaire est de 100${nb}€ hors TVA (21${nb}%), indexable au 1er janvier de chaque année.`,
    `Prestation urgente, à réaliser dans les 48 heures de la demande, sans que l'avocat soit à l'initiative de l'urgence : le tarif horaire est majoré de 25${nb}%.`,
    'Un honoraire de résultat peut être facturé en plus lorsque le résultat obtenu est particulièrement favorable à vos intérêts.',
    "D'autres modalités peuvent être convenues.",
    "À votre demande, le cabinet peut évaluer le temps nécessaire. Cette évaluation reste aléatoire : sauf stipulation expresse à l'ouverture du dossier, elle est indicative.",
  ],
  frais: [
    ['Page dactylographiée, correspondance ordinaire', `10${nb}€`],
    ['Page dactylographiée, acte de procédure', `12${nb}€`],
    ["Ouverture de dossier", `50${nb}€`],
    ['Déplacement, par kilomètre', `0,45${nb}€`],
  ],
  debours: "Les dépenses faites pour votre compte (huissier, expertise, greffe, traduction…) sont réclamées à prix coûtant.",
  provision: 'Des provisions peuvent être demandées en cours de dossier ; elles sont déduites à la clôture. Vous pouvez demander des états intermédiaires.',
  protection: "Si vous avez une assurance protection juridique, signalez-la et communiquez les références de l'assureur.",
  differend: 'En cas de différend sur les honoraires, une conciliation ou un avis préalable peuvent être demandés au Bâtonnier.',
};

export const mentions = {
  bce: '0735.520.118', // S1 + kbopub
  tva: 'BE 0735 520 118',
  assurance: 'ETHIAS', // conditions générales
  ordre: 'Ordre des avocats du barreau de Namur',
};
