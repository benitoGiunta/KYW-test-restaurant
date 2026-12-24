// Données du cabinet : chaque valeur vient de data/avocats/yves-printz/ (donnees.json, dossier.md, site-actuel/textes/).
// Aucun contenu inventé : un fait non publié n'apparaît pas.
export const site = {
  cabinet: {
    nom: 'Cabinet d’avocat Yves Printz',
    nom_court: 'Yves Printz, avocat',
    barreau: 'Namur',
    bce: '0735.520.118',
    tva: 'BE 0735.520.118',
    accroche: 'Un cabinet namurois à visage humain qui place l’écoute, le contact personnel et l’intérêt du client au centre de la relation.',
    presentation: 'Notre cabinet est à « visage humain ». Nous privilégions par choix volontaire une structure légère et proche de vous. L’avocat que vous avez choisi sera toujours celui qui s’occupera de votre dossier.',
    adresse: { rue: 'Rue Patenier 57', cp: '5000', commune: 'Namur', quartier: 'Salzinnes', geo: [50.4634521, 4.8462706] as [number, number] },
    telephone: '081 73 82 79',
    email: 'y.printz@avocat.be',
    valeurs: [
      { titre: 'Écoute et disponibilité', texte: 'Dans notre cabinet, nous privilégions toujours un contact direct et personnalisé avec vous. Notre objectif premier est de vous écouter et de vous comprendre pour répondre à vos attentes.' },
      { titre: 'Un visage humain', texte: 'Nous privilégions par choix volontaire une structure légère et proche de vous. L’avocat que vous avez choisi sera toujours celui qui s’occupera de votre dossier.' },
      { titre: 'Un cabinet « artisan »', texte: 'Notre cabinet entend rester « artisan » au plein sens du terme en contrôlant parfaitement sa taille, ses frais d’exploitation et ses champs d’action.' },
      { titre: 'Dévoués à notre vocation', texte: 'Nos années d’activité et notre expérience ne font qu’augmenter la passion qui nous habite pour notre profession.' },
    ],
  },
  avocat: {
    nom: 'Yves Printz',
    initiales: 'YP',
    statut: 'Avocat au barreau de Namur',
    inscription: 1987,
    photo: 'photos/yves-printz.webp',
    vignette: 'photos/yves-printz-rond.webp',
    formation: [
      'Licencié en droit de l’Université catholique de Louvain (1986)',
      'Licencié en droit et économie des assurances de l’Université libre de Bruxelles (1987)',
    ],
    parcours: [
      'Inscrit au barreau de Namur depuis 1987',
      'Assistant-chercheur à l’Institut d’Informatique et à la Faculté de droit de l’Université de Namur, en droit des nouvelles technologies et droit de la santé, cellule de Technology Assessment (1990-1994)',
      'Professeur de droit de la procédure civile dans le cadre de la formation des avocats stagiaires depuis 2016',
      'Auteur de quelques publications',
    ],
    mandats: [
      'Trésorier adjoint et membre du Conseil de l’Ordre du barreau de Namur',
      'Administrateur de la Caisse de prévoyance des avocats et des huissiers de justice',
      'Membre de la Commission « droit et pratiques judiciaires » et de la Commission des finances de l’Ordre des barreaux francophones et germanophone',
      'Membre du Rotary International, ancien président du Club Rotary Namur Val mosan',
    ],
  },
  matieres: [
    {
      id: 'civil', nom: 'Droit civil',
      resume: 'Le droit civil concerne la prévention ou la résolution des conflits entre particuliers. Nous pouvons vous aider dans la rédaction de vos contrats, face aux conséquences d’une mauvaise exécution de la convention par votre partenaire, dans vos problèmes de voisinage, de bail, de colocation, de copropriété ou de relations difficiles entre propriétaire et locataire.',
      prestations: ['Rédaction de contrat', 'Rupture de contrats', 'Bail et location', 'Copropriété', 'Troubles du voisinage', 'Conflits entre particuliers'],
    },
    {
      id: 'famille', nom: 'Droit de la famille',
      resume: 'Vous devez faire face à une séparation et au partage de vos biens en commun. Vous avez perdu un proche et le règlement de la succession ne s’annonce pas sereinement avec vos cohéritiers. Vous espérez un hébergement strictement égalitaire pour votre ou vos enfants. Nous pouvons répondre à ces questions et à bien d’autres, et vous accompagner dans cette période douloureuse.',
      prestations: ['Divorce', 'Séparation', 'Succession', 'Filiation', 'Tutelle', 'Pension alimentaire'],
    },
    {
      id: 'responsabilite', nom: 'Responsabilité civile et pénale',
      resume: 'Vous pouvez être confronté à une action intentée soit par un particulier qui estime que votre comportement n’est pas celui d’un homme prudent et raisonnable, soit par la société, via le procureur du Roi, qui vous cite devant le tribunal de police ou correctionnel en vous reprochant des infractions. Vous pouvez également être victime et nous pouvons être là pour valoriser votre préjudice.',
      prestations: ['Préjudice corporel', 'Préjudice matériel', 'Dommage subi', 'Assurances', 'Contravention', 'Délits et crimes', 'Défense pénale'],
    },
    {
      id: 'commercial', nom: 'Droit commercial',
      resume: 'Le droit commercial concerne les relations entre entreprises au sens large (contrats de vente, de fourniture, de franchise), les conflits entre actionnaires, les difficultés financières rencontrées par votre société (réorganisation judiciaire, faillite, assignation en justice par un créancier en vue de récupérer ses factures, intérêts et clause pénale). Nous sommes là pour vous accompagner dans vos décisions.',
      prestations: ['Droit des sociétés', 'Liquidation et faillite', 'Recouvrement des créances', 'Droit bancaire', 'Litige entre actionnaires', 'Cession de parts sociales'],
    },
    {
      id: 'administratif', nom: 'Droit administratif',
      resume: 'Le droit administratif est constitué par l’ensemble des règles, indépendantes et autonomes par rapport au droit privé, qui déterminent l’organisation et le fonctionnement de l’administration au sens large. Nous pouvons être à vos côtés pour vous guider dans ce droit qui réglemente les relations entre la puissance publique ou des institutions (universités, par exemple) et les administrés.',
      prestations: ['Conflit avec l’administration', 'Marchés publics', 'Urbanisme', 'Partenariat public-privé', 'Responsabilité des autorités publiques', 'Refus de nomination', 'Subventions'],
    },
    {
      id: 'social-fiscal', nom: 'Droit social et fiscal',
      resume: 'Les relations entre employés, ouvriers et employeurs ne sont pas nécessairement un long fleuve tranquille. Licenciement, conflit, litiges sur le paiement des indemnités, incompatibilité d’humeur ou mauvaise exécution du travail peuvent émailler le parcours du salarié au sein de l’entreprise. Parfois, vous êtes confrontés à des difficultés avec l’administration fiscale qui ne comprend pas nécessairement la complexité de votre activité professionnelle ou la réalité de vos charges.',
      prestations: ['Contrat de travail', 'Licenciement', 'Gestion des licenciements', 'Conflit d’ordre professionnel', 'Impôts', 'Charges professionnelles', 'Fixation des revenus professionnels'],
    },
  ],
  honoraires: {
    calcul: [
      'Le cabinet applique, en principe, un mode de tarification horaire.',
      'Le tarif horaire hors TVA est de 100 €. Ce taux est indexable au 1er janvier de chaque année.',
      'Le cabinet se réserve de facturer en sus un honoraire de résultat lorsque le résultat obtenu est particulièrement favorable aux intérêts du client.',
      'À la demande du client, le cabinet peut évaluer le temps nécessaire au traitement de l’affaire. Cette évaluation a toujours un caractère aléatoire et, sauf stipulation expresse à l’ouverture du dossier, n’est donnée qu’à titre indicatif.',
      'D’autres modalités peuvent être convenues.',
      'La TVA, au taux de 21 %, s’ajoute à ces sommes lorsqu’elle est d’application.',
    ],
    urgence: 'En cas de demande de prestations urgentes, les tarifs honoraires sont majorés de 25 %. Est urgente toute prestation devant être réalisée par l’avocat dans un délai de 48 heures à compter de la réception de la demande du client, sans que l’avocat soit à l’initiative de cette urgence.',
    mission: 'Sauf accord exprès de l’avocat, la mission ne débute qu’à compter de la réception de la provision sollicitée.',
    frais: [
      ['Pages dactylographiées (correspondances ordinaires)', '10 € la page'],
      ['Pages dactylographiées (actes de procédure)', '12 € la page'],
      ['Frais d’ouverture de dossier', '50 €'],
      ['Frais de déplacement', '0,45 € par kilomètre'],
    ] as [string, string][],
    debours: 'Les débours sont les dépenses effectuées pour le compte du client (frais d’huissier, d’expertise, de greffe, de traduction, par exemple). Ils sont réclamés à prix coûtant.',
    provisions: 'Des provisions peuvent être réclamées tout au long du dossier ; elles sont déduites à la clôture. Des états intermédiaires peuvent être demandés.',
    protection: 'Si vous disposez d’une couverture protection juridique, informez-en l’avocat et communiquez-lui les références de l’assureur.',
    differend: 'En cas de différend sur les honoraires, une conciliation ou un avis préalable peut être demandé au bâtonnier de l’Ordre des avocats du barreau de Namur.',
  },
  etapes: [
    { titre: 'Appelez ou écrivez', texte: 'Par téléphone, par e-mail ou avec le formulaire de la page rendez-vous.' },
    { titre: 'Première consultation', texte: 'La mission confiée à l’avocat est définie lors de la première consultation.' },
    { titre: 'Protection juridique', texte: 'Signalez votre assurance protection juridique et les références de votre assureur.' },
  ],
  mentions: {
    assurance_rc: 'ETHIAS',
    ordre: 'Ordre des avocats du barreau de Namur, membre de l’Ordre des barreaux francophones et germanophone (AVOCATS.BE)',
    deontologie_url: 'https://avocats.be/deontologie',
    conditions_url: 'https://uploads-ssl.webflow.com/5fd9e682699937d38451b9c4/6177b0c02a6e1a5474d9fafb_conditions%20g%C3%A9n%C3%A9rales%20d%27intervention%20.pdf',
    site_actuel: 'https://www.yvesprintzavocat.be',
  },
};
export type Matiere = (typeof site.matieres)[number];

export const dimensions: Record<string, { largeur: number; hauteur: number }> = {
  'photos/yves-printz.webp': { largeur: 640, hauteur: 480 },
  'photos/yves-printz-rond.webp': { largeur: 320, hauteur: 320 },
  'photos/bureau-lampe.webp': { largeur: 1024, hauteur: 768 },
  'photos/bureau-ensemble.webp': { largeur: 1600, hauteur: 1200 },
  'photos/porte-manteau.webp': { largeur: 1200, hauteur: 900 },
};

export const description = `${site.cabinet.nom}, ${site.avocat.statut.toLowerCase().replace('namur', 'Namur')} : matières, honoraires et prise de rendez-vous.`;
export const adresseLigne = () => `${site.cabinet.adresse.rue}, ${site.cabinet.adresse.cp} ${site.cabinet.adresse.commune} (${site.cabinet.adresse.quartier})`;
export const telHref = () => `tel:+32${site.cabinet.telephone.replace(/\D/g, '').slice(1)}`;
