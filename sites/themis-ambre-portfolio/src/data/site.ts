// Contenu : data/avocats/themis-ambre/ (donnees.json, dossier.md, site-actuel/textes/). Rien d'inventé ni d'illustratif.
// Un fait non publié n'apparaît pas (horaires, premier rendez-vous, pièces à apporter, PMR, RGPD, TVA : absents).

export const site = {
  cabinet: {
    nom: 'Themisambre',
    nom_court: 'Themisambre',
    barreau: 'Namur',
    bce: '0508.659.288',
    adresse: { rue: 'Avenue Reine Astrid 4', cp: '5000', commune: 'Namur', geo: [50.4621364, 4.858077] },
    siege: 'Allée des Alouettes 4, 5101 Erpent',
    telephone: '081 73 15 15',
    fax: '081 73 15 94',
    email: 'info@themisambre.be',
    reseaux: {
      LinkedIn: 'https://be.linkedin.com/company/themisambre',
      Facebook: 'https://www.facebook.com/themisambre/',
      Twitter: 'https://twitter.com/themisambre',
    },
  },
};

export interface Avocat {
  id: string; nom: string; court: string; role: string; photo: string; email: string;
  faits: string[]; formation: string[]; langues: string[]; presentation: string | null;
}
export const avocats: Avocat[] = [
  {
    id: 'isabelle-sohet', nom: 'Isabelle Sohet', court: 'Me Sohet', role: 'Avocate, gérante',
    photo: 'photos/isabelle-sohet.webp', email: 'i.sohet@avocat.be',
    faits: ['Médiatrice agréée en matière civile et commerciale par la Commission fédérale de médiation'],
    formation: ['Université catholique de Louvain, licence en droit, 1982', 'Université catholique de Louvain, candidature en philosophie, 1980'],
    langues: [], presentation: null,
  },
  {
    id: 'raphael-canvat', nom: 'Raphaël Canvat', court: 'Me Canvat', role: 'Avocat',
    photo: 'photos/raphael-canvat.webp', email: 'r.canvat@themisambre.be',
    faits: ['Droit civil et commercial', 'Prestation de serment le 9 octobre 2020'],
    formation: [
      'Université catholique de Louvain, master en droit, 2020',
      'Université de Namur, bachelier en droit, 2017',
      'Stanford University, master en littérature, 2014',
      'Miami University, master en littérature, 2012',
      'Université libre de Bruxelles, bachelier en philosophie, 2010',
    ],
    langues: ['Français (langue maternelle)', 'Anglais (quasi natif)', 'Allemand (lecture)', 'Néerlandais (lecture)', 'Italien et espagnol (débutant)'],
    presentation: 'Après une carrière dans la recherche et l’enseignement en philosophie et en littérature comparée aux États-Unis, Raphaël Canvat s’est tourné vers le droit en 2014.',
  },
];

export const personnel = [
  { nom: 'Coralie Metzler', role: 'Secrétaire juridique et collaboratrice (non avocate)', photo: 'photos/coralie-metzler.webp' },
];

export interface Matiere { id: string; nom: string; resume: string; paragraphes: string[]; points: string[]; avocat: string | null }
/** Matières pour lesquelles le cabinet publie un texte : une page chacune. */
export const matieres: Matiere[] = [
  {
    id: 'societes-entreprises', nom: 'Droit des sociétés et des entreprises',
    resume: 'Démarches administratives et difficultés de l’entreprise.',
    paragraphes: ['Au travers notamment du mandat de curateur de faillite et du conseil lors de procédures de redressement judiciaire, Themisambre accompagne, pas à pas, votre entreprise ou société, quelle que soit sa forme, au travers des démarches administratives et des éventuelles difficultés.'],
    points: ['Curatelle de faillite (mandat exercé)', 'Conseil lors de procédures de redressement judiciaire', 'Démarches administratives et difficultés de l’entreprise'],
    avocat: null,
  },
  {
    id: 'civil', nom: 'Droit civil',
    resume: 'Les rapports entre particuliers.',
    paragraphes: ['Le droit civil concerne les rapports entre particuliers. Il s’agit de trancher un conflit juridique entre deux parties : le demandeur et le défendeur.', 'Il inclut le droit des personnes, de la famille, des biens, des obligations et des contrats spéciaux.'],
    points: ['Droit des personnes', 'Famille', 'Biens', 'Obligations', 'Contrats spéciaux'],
    avocat: 'raphael-canvat',
  },
  {
    id: 'famille', nom: 'Droit de la famille',
    resume: 'Mariage, filiation, adoption, régimes matrimoniaux, successions.',
    paragraphes: ['Dans ses aspects personnels, le droit de la famille règle notamment le mariage, la parenté, la filiation et les adoptions.', 'Dans ses aspects patrimoniaux, il concerne les régimes matrimoniaux et les successions auxquelles se rattachent les libéralités.'],
    points: ['Mariage', 'Parenté', 'Filiation', 'Adoption', 'Régimes matrimoniaux', 'Successions et libéralités'],
    avocat: null,
  },
  {
    id: 'penal', nom: 'Droit pénal',
    resume: 'Les infractions et la réaction de la société.',
    paragraphes: ['Le droit pénal concerne le rapport entre la société et l’individu.', 'Il détermine les comportements antisociaux (les infractions) et prévoit la réaction de la société envers ces comportements (les sanctions et les peines).'],
    points: [], avocat: null,
  },
  {
    id: 'droits-intellectuels', nom: 'Droits intellectuels',
    resume: 'Droit d’auteur, brevets et marques.',
    paragraphes: ['Les droits intellectuels constituent un mode de réservation juridique de valeurs qui résultent non de biens tangibles, mais de créations intellectuelles immatérielles. On parle alors de droit d’auteur, des brevets et des marques.'],
    points: ['Droit d’auteur', 'Brevets', 'Marques'], avocat: null,
  },
  {
    id: 'mediation', nom: 'Médiation',
    resume: 'Un processus volontaire de règlement des conflits.',
    paragraphes: [
      'La médiation est un processus volontaire de règlement des conflits. Les parties trouvent elles-mêmes la solution à leur différend ; le juge n’intervient ensuite que pour homologuer l’accord et lui donner autorité de chose jugée.',
      'Maître Isabelle Sohet est médiatrice agréée en matière civile et commerciale par la Commission fédérale de médiation. Le cabinet reçoit les médiations dans une salle qui leur est dédiée.',
    ],
    points: ['Matière civile et commerciale (Maître Sohet)'], avocat: 'isabelle-sohet',
  },
];

/** Domaines que le cabinet nomme sans les détailler : liste seule, pas de page. */
export const autresDomaines = [
  'Droit des étrangers', 'Litiges familiaux', 'Litiges locatifs', 'Surendettement', 'Récupération de créance',
  'Défense pénale', 'Roulage', 'Réparation de préjudice corporel', 'Litiges entre associés',
];

export const aideJuridique = 'Si vos revenus sont modestes, nous pouvons faire les démarches utiles pour que vous puissiez bénéficier de l’aide juridique et/ou de l’assistance judiciaire.';

// Conditions générales du cabinet (/cabinet/conditions-generales/) : reprises complètes, jamais un montant isolé.
export const honoraires = {
  taux: '125 €',
  tauxNote: 'de l’heure, hors TVA de 21 %. Base : indice des prix à la consommation de septembre 2018, indexé chaque année et arrondi à l’euro supérieur. Le montant indexé actuel n’est pas publié : demandez-le au cabinet.',
  methode: 'Sauf autre mode de calcul convenu avec vous, les honoraires sont fixés sur la base d’un taux horaire. Le temps consacré au dossier est consigné dans des fiches de prestations, avec une description sommaire de chaque prestation.',
  variation: 'Le taux horaire peut varier selon le degré d’urgence, la complexité de la question, l’importance de la cause, la nature des devoirs à accomplir, les chances de récupération des montants demandés ou l’argumentation de la partie adverse. Les honoraires peuvent être réduits si l’application stricte du taux menait à un montant disproportionné par rapport à l’enjeu.',
  resultat: {
    intro: 'En cas de succès et/ou d’obtention d’avantages importants, selon notamment la nature de l’affaire et les intérêts en jeu, l’avocat peut majorer les honoraires calculés au taux horaire d’un honoraire de résultat correspondant à : une réévaluation de la base horaire, un montant forfaitaire, ou un pourcentage des montants récupérés ou économisés en principal et intérêts, comme suit.',
    tranches: [
      ['Moins de 5.000 €', '15 à 30 %'], ['De 5.001 à 25.000 €', '12 à 16 %'], ['De 25.001 à 50.000 €', '10 à 13 %'],
      ['De 50.001 à 125.000 €', '8 à 11 %'], ['De 125.001 à 250.000 €', '5 à 9 %'], ['Au-delà de 250.001 €', '4 à 8 %'],
    ],
  },
  frais: [
    ['Ouverture, clôture et archivage du dossier', '50,00 €'],
    ['Page dactylographiée, correspondance (frais postaux compris, hors recommandés)', '9,00 €'],
    ['Page dactylographiée, notes, conventions, conclusions, inventaires', '11,00 €'],
    ['Frais de recommandé ou d’expédition', 'prix coûtant'],
    ['Copie ou photocopie, par page', '0,50 €'],
    ['Frais de bureau, téléphone, fax', '10 % des frais de dactylographie'],
    ['Déplacement, par kilomètre', '0,50 €'],
  ],
  debours: 'Les débours (droits de greffe, frais d’huissier, documents administratifs, traducteur juré, expert, avocat extérieur au cabinet, etc.) sont refacturés à prix coûtant. Si vous êtes assujetti à la TVA, le fournisseur vous les facture directement.',
  devis: 'À votre demande, un devis estimatif écrit des frais et honoraires peut être établi. Il n’engage le cabinet que dans les limites des prestations qu’il décrit.',
  provisions: 'Des provisions sont demandées au début puis au fil de l’intervention. Sur demande, des états intermédiaires avec le relevé des prestations peuvent être émis. À la fin de la mission, un état de clôture détaille les devoirs accomplis, le résultat, les montants et les provisions reçues.',
  tiers: 'Avant le début de la prestation, vérifiez si vous pouvez bénéficier de l’aide juridique, ou de l’intervention d’un tiers payant : assureur de protection juridique, syndicat, association, assistance judiciaire. La partie non couverte reste à votre charge.',
  delegation: 'Les prestations sont accomplies en priorité par l’avocat consulté, qui peut en confier tout ou partie à des avocats collaborateurs du cabinet ou extérieurs.',
  paiement: 'Les états de frais et honoraires sont payables dans les 14 jours calendrier de leur envoi. À défaut, le montant est majoré d’une indemnité forfaitaire de 10 % du solde et d’intérêts de retard de 8 % après mise en demeure. Le cabinet applique les mêmes indemnités à sa charge s’il ne vous rembourse pas une somme due dans les 30 jours d’une mise en demeure.',
};

export const dimensions: Record<string, { largeur: number; hauteur: number }> = {
  'photos/isabelle-sohet.webp': { largeur: 404, hauteur: 476 },
  'photos/raphael-canvat.webp': { largeur: 581, hauteur: 860 },
  'photos/coralie-metzler.webp': { largeur: 435, hauteur: 528 },
};

export const dossier = {
  reference: 'Dossier Themisambre',
  sommaire: [
    { num: '1', titre: 'Le cabinet', ancre: 's1' },
    { num: '2', titre: 'Qui vous reçoit', ancre: 's2' },
    { num: '3', titre: 'Matières', ancre: 's3' },
    { num: '4', titre: 'Honoraires', ancre: 's4' },
    { num: '5', titre: 'Nous joindre', ancre: 's5' },
  ],
};

export const description = 'Themisambre, cabinet d’avocats à Namur près du Palais de justice : droit civil, des entreprises et de la famille, droit pénal, droits intellectuels, médiation.';
export const adresseLigne = () => `${site.cabinet.adresse.rue}, ${site.cabinet.adresse.cp} ${site.cabinet.adresse.commune}`;
export const telHref = () => `tel:+32${site.cabinet.telephone.replace(/\D/g, '').slice(1)}`;
