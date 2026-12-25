// Sources : data/avocats/lydie-potelle/donnees.json et dossier.md (site lydiepotelle.be, annuaire AVOCATS.BE, BCE).
export const cabinet = {
  nom: 'Lydie Potelle', // site
  titre: 'Avocate à Namur',
  structure: 'SRL Lydie POTELLE Avocate', // BCE 1032.551.439
  url: 'https://lydiepotelle.be',
  tel: '081 25 75 97', // site, BCE
  telHref: 'tel:+3281257597',
  email: 'contact@lydiepotelle.be', // site, BCE
  rue: 'Rue Galliot 15, boîte 5', cp: '5000', commune: 'Namur', // BCE
  chimay: { rue: 'Chaussée de Couvin 50b', cp: '6460', commune: 'Chimay' }, // pied du site
  barreau: 'Barreau de Namur-Dinant', // annuaire
  langue: 'Français', // annuaire
  plan: 'https://www.openstreetmap.org/search?query=Rue%20Galliot%2015%2C%205000%20Namur',
  planChimay: 'https://www.openstreetmap.org/search?query=Chauss%C3%A9e%20de%20Couvin%2050b%2C%206460%20Chimay',
};

export const liens = {
  code: 'https://avocats.be/deontologie',
  aide: 'https://avocats.be/aide-juridique',
  annuaire: 'https://avocats.be/trouver-une-avocate',
};

export const avocate = {
  nom: 'Me Lydie Potelle',
  depuis: 2020, // «\u00a0Avocat au Barreau de Namur depuis 2020\u00a0» (page équipe Derenne & Associés)
  matieres: ['Circulation routière', 'Réparation du dommage', 'Responsabilité', 'Assurances'], // site, annuaire
  formation: [ // page équipe Derenne & Associés
    { annee: '2019', titre: 'Master en gestion à finalité spécialisée en droit, ULiège' },
    { annee: '2020', titre: 'Master en droit à finalité spécialisée en gestion, ULiège' },
    { annee: '2021', titre: 'Certificat universitaire en droit des assurances, UCL' },
  ],
  bio: 'Depuis mon plus jeune âge, je rêvais de devenir avocate. J’ai toujours eu une opinion sur tout et une forte volonté de défendre les droits des autres.', // /a-propos/
};

export const valeurs = [ // /a-propos/
  { titre: 'Écoute', texte: 'L’écoute attentive est fondamentale dans ma pratique. Je prends le temps d’entendre les préoccupations de mes clients et de comprendre leurs besoins.' },
  { titre: 'Justice', texte: 'Chacun mérite une défense équitable et une résolution conforme à la loi.' },
];

// Pages /expertise/… du site
export const matieres = [
  { id: 'circulation', nom: 'Circulation routière',
    resume: 'Infractions au code de la route, indemnisation des victimes et procédures devant le tribunal de police.',
    texte: 'J’examine attentivement le dossier répressif (auditions, constatations par les services de police) et les circonstances de l’infraction.',
    situations: ['Défense pénale devant le tribunal de police', 'Infractions au code de la route\u00a0: excès de vitesse, non-respect du feu rouge, conduite sous l’influence d’alcool ou de drogues, usage du téléphone au volant, délit de fuite', 'Déchéance du droit de conduire', 'Indemnisation des victimes d’accidents de la route', 'Démarches à la suite d’un jugement de condamnation'],
    travail: ['Analyser le dossier répressif et les préventions à votre charge', 'Pointer les éventuels vices de procédure', 'Rechercher des informations ou pièces en votre faveur (témoins, vidéos de surveillance, prise de sang, situation professionnelle et familiale, circonstances de fait, casier judiciaire)', 'En cas de désaccord avec les assureurs, je peux entamer des poursuites judiciaires'] },
  { id: 'dommage', nom: 'Réparation du dommage',
    resume: 'Dommages corporels et matériels, accident en droit commun ou accident du travail.',
    texte: 'Mon rôle consiste à vous assister dans l’obtention d’une indemnisation appropriée, notamment pour les dommages corporels, dommages matériels, résultant d’un accident en droit commun ou d’un accident du travail.',
    situations: ['Dommage corporel', 'Dommage matériel', 'Demande d’expertises médicales ou autres', 'Accident du travail', 'Assurance maladie-invalidité (refus de l’assureur)'],
    travail: ['Je m’efforce de recueillir des preuves solides, d’évaluer l’étendue de vos dommages', 'Vous représenter, négocier ou, si nécessaire, saisir les tribunaux', 'Expertises médicales ou techniques\u00a0: choix des experts, coordination des évaluations', 'Assurance invalidité souscrite\u00a0: examiner les termes du contrat, négocier avec l’assureur'] },
  { id: 'responsabilite', nom: 'Responsabilité',
    resume: 'Enquêter, analyser les preuves et établir qui est responsable\u00a0: accidents, construction, responsabilité médicale.',
    texte: 'Mon rôle est d’enquêter, d’analyser les preuves et d’établir qui est responsable, qu’il s’agisse d’un accident, d’une affaire de construction ou d’un cas de responsabilité médicale.',
    situations: ['Accidents (route, travail, domestique, animal, chute)', 'Responsabilité pour faute ou sans faute', 'Responsabilité en matière de construction', 'Responsabilité médicale', 'Responsabilité professionnelle'],
    travail: ['Construction\u00a0: élaboration de contrats, représentation en cas de litige, malfaçons', 'Responsabilité professionnelle\u00a0: agir en réparation ou défendre le professionnel mis en cause', 'Responsabilité médicale\u00a0: examiner les circonstances, recueillir des preuves médicales'] },
  { id: 'assurances', nom: 'Assurances',
    resume: 'Comprendre votre contrat et la couverture dont vous disposez.',
    texte: 'Mon rôle est de vous aider à comprendre et à gérer la RC auto, la RC exploitation pour les entreprises, la RC vie privée et familiale ou encore l’assurance incendie.',
    situations: ['RC auto et dégâts matériels', 'RC exploitation', 'RC immeuble', 'RC vie privée et familiale', 'Assurance incendie', 'Protection juridique (défense en justice)'],
    travail: ['J’examine les termes de votre contrat d’assurance, j’évalue la couverture dont vous disposez', 'RC auto\u00a0: je vous aide à établir la preuve lorsque la responsabilité de l’accident est contestée ou partagée', 'RC auto\u00a0: j’interviens lorsque votre demande d’indemnisation est rejetée injustement ou que l’assureur propose un montant insuffisant', 'RC auto\u00a0: victime ou responsable, je vous guide de la déclaration de sinistre à l’indemnisation'] },
];

export const premierRdv = 'Lors de la première consultation, nous discutons de votre problème juridique. Vous me fournissez des informations et je vous poserai des questions pour mieux comprendre votre situation.'; // /faqs/

export const mentions = { bce: '1032.551.439', tva: 'BE 1032.551.439' }; // BCE
