// Source unique : data/avocats/themis-ambre/{donnees.json,dossier.md,site-actuel/textes/}. Aucun contenu inventé.
const n = '\u00a0';

export const cabinet = {
  nom: 'Themisambre', // donnees.json nom
  rue: 'Avenue Reine Astrid 4', cp: '5000', ville: 'Namur', // donnees.json adresses[0]
  acces: 'À proximité du Palais de justice, du Parlement wallon et de la Citadelle', // cabinet.txt
  tel: `081${n}73${n}15${n}15`, telHref: 'tel:+3281731515', fax: `081${n}73${n}15${n}94`,
  email: 'info@themisambre.be',
  geo: { lat: 50.4621364, lon: 4.858077 },
  plan: 'https://www.openstreetmap.org/?mlat=50.4621364&mlon=4.8580770#map=18/50.46214/4.85808',
  reseaux: [
    ['LinkedIn', 'https://be.linkedin.com/company/themisambre'],
    ['Facebook', 'https://www.facebook.com/themisambre/'],
    ['Twitter', 'https://twitter.com/themisambre'],
  ],
};
export const mailto = `mailto:${cabinet.email}`;

export const avocats = [
  { // isohet.txt, informations-legales.txt
    prenom: 'Isabelle', nom: 'Sohet', titre: 'Avocate au barreau de Namur, gérante', email: 'i.sohet@avocat.be', photo: 'sohet',
    lignes: ['Médiatrice agréée en matière civile et commerciale par la Commission fédérale de médiation'],
    matieres: [] as string[], langues: [] as string[],
    formation: ['Université catholique de Louvain, licence en droit, 1982', 'Université catholique de Louvain, candidature en philosophie, 1980'],
    bio: null as string | null,
  },
  { // rcanvat.txt ; titre contradictoire sur le site : « Avocat » seul
    prenom: 'Raphaël', nom: 'Canvat', titre: 'Avocat', email: 'r.canvat@themisambre.be', photo: 'canvat',
    lignes: [`Prestation de serment le 9${n}octobre 2020`],
    matieres: ['Droit civil et commercial'],
    langues: ['français (langue maternelle)', 'anglais (quasi natif)', 'allemand et néerlandais (lecture)', 'italien et espagnol (débutant)'],
    formation: ['Université catholique de Louvain, master en droit, 2020', 'Université de Namur, bachelier en droit, 2017', 'Stanford University, master en littérature, 2014', 'Miami University, master en littérature, 2012', 'Université libre de Bruxelles, bachelier en philosophie, 2010'],
    bio: 'Après une carrière dans la recherche et l’enseignement en philosophie et en littérature comparée aux États-Unis, Raphaël Canvat s’est tourné vers le droit en 2014.',
  },
];
export const secretariat = { prenom: 'Coralie', nom: 'Metzler', titre: 'Secrétaire juridique et collaboratrice (non avocate)', photo: 'metzler' }; // cmetzler.txt

// rive : regroupement repris de la présentation (cabinet.txt) ; « autres » = hors de cette phrase.
export const matieres = [
  { id: 'entreprises', nom: 'Droit des sociétés et des entreprises', court: 'Entreprises', rive: 'tradition', texte: ['Le cabinet accompagne, pas à pas, votre entreprise ou société, quelle que soit sa forme, au travers des démarches administratives et des éventuelles difficultés.'], points: ['Mandat de curateur de faillite', 'Conseil lors de procédures de redressement judiciaire', 'Démarches administratives et difficultés de l’entreprise'] },
  { id: 'civil', nom: 'Droit civil', court: 'Civil', rive: 'tradition', texte: ['Le droit civil concerne les rapports entre particuliers. Il inclut le droit des personnes, de la famille, des biens, des obligations et des contrats spéciaux.'], points: ['Personnes', 'Biens', 'Obligations', 'Contrats spéciaux'] },
  { id: 'famille', nom: 'Droit de la famille', court: 'Famille', rive: 'tradition', texte: ['Dans ses aspects personnels, le droit de la famille règle notamment le mariage, la parenté, la filiation et les adoptions.', 'Dans ses aspects patrimoniaux, il concerne les régimes matrimoniaux et les successions auxquelles se rattachent les libéralités.'], points: ['Mariage', 'Filiation et adoption', 'Régimes matrimoniaux', 'Successions et libéralités'] },
  { id: 'intellectuel', nom: 'Droits intellectuels', court: 'Droit intellectuel', rive: 'avenir', texte: ['Les droits intellectuels constituent un mode de réservation juridique de valeurs qui résultent non de biens tangibles, mais de créations intellectuelles immatérielles. On parle alors de droit d’auteur, des brevets et des marques.'], points: ['Droit d’auteur', 'Brevets', 'Marques'] },
  { id: 'etrangers', nom: 'Droit des étrangers', court: 'Étrangers', rive: 'avenir', texte: ['Une matière que le cabinet cite dans sa présentation, aux côtés du droit intellectuel.'], points: [] as string[] },
  { id: 'penal', nom: 'Droit pénal', court: 'Pénal', rive: 'autres', texte: ['Le droit pénal concerne le rapport entre la société et l’individu. Il détermine les comportements antisociaux (les infractions) et prévoit la réaction de la société envers ces comportements (les sanctions et les peines).'], points: [] as string[] },
];

export const mediation = { // mediation.txt
  texte: 'La médiation est un processus volontaire de règlement des conflits.',
  suite: 'Les parties en conflit peuvent, avec l’aide d’avocats, dégager un accord pour dénouer leur différend, sans passer devant un juge.',
  source: 'https://avocats.be/fr/la-médiation',
  agree: 'Me Isabelle Sohet est médiatrice agréée en matière civile et commerciale. Le cabinet reçoit les médiations dans une salle dédiée.',
};
// Titres publiés par le cabinet, sans texte.
export const autres = ['Litiges familiaux', 'Litiges locatifs', 'Surendettement', 'Récupération de créance', 'Défense pénale', 'Roulage', 'Réparation de préjudice corporel', 'Litiges entre associés'];

export const aide = 'Si vos revenus sont modestes, le cabinet peut faire les démarches utiles pour que vous puissiez bénéficier de l’aide juridique et/ou de l’assistance judiciaire.'; // accueil.txt
export const tiersPayant = 'Vérifiez si un tiers payant peut intervenir en tout ou en partie : assureur de protection juridique, syndicat, association.'; // conditions-generales 4.2

// conditions-generales.txt, 4.4 à 4.10 : repris complets.
export const honoraires = {
  taux: `125${n}€`,
  base: `Sauf autre mode de calcul convenu avec vous, les honoraires sont fixés sur la base d’un taux horaire de 125${n}€, hors TVA de 21${n}%. Ce taux est indexé chaque année selon l’indice des prix à la consommation publié par le SPF Économie, puis arrondi à l’euro supérieur. Le montant de 125${n}€ est établi sur l’indice de septembre 2018.`,
  variation: 'Le taux peut varier selon les particularités du dossier : urgence, complexité, importance de la cause, nature des devoirs à accomplir, chances de récupération des montants demandés, argumentation de la partie adverse. Les honoraires peuvent aussi être réduits si l’application stricte du taux conduisait à un montant disproportionné par rapport à l’enjeu du litige.',
  devis: 'À votre demande, un devis estimatif écrit des frais et honoraires peut être établi. Il n’engage le cabinet que dans les limites des prestations qu’il décrit.',
  frais: [
    ['Ouverture, clôture et archivage du dossier', `50,00${n}€`],
    ['Page dactylographiée, correspondance (frais postaux compris, hors recommandés)', `9,00${n}€`],
    ['Page dactylographiée, notes, conventions, conclusions, inventaires', `11,00${n}€`],
    ['Envoi recommandé, taxipost ou poste privée', 'prix coûtant'],
    ['Copie ou photocopie, la page', `0,50${n}€`],
    ['Frais de bureau, téléphone, fax', `10${n}% des frais de dactylographie`],
    ['Indemnité de déplacement, le kilomètre', `0,50${n}€`],
  ],
  debours: 'Les débours (droits de greffe, frais d’huissier, coûts de documents, traducteur juré, expert-conseil, avocat extérieur au cabinet, notamment) sont refacturés à prix coûtant. Si vous êtes assujetti à la TVA, le fournisseur est invité à vous les facturer directement.',
  resultatIntro: 'En cas de succès ou d’obtention d’avantages importants, selon la nature de l’affaire et les intérêts en jeu, l’avocat peut majorer les honoraires calculés ci-dessus d’un honoraire de résultat (article 4.9 des conditions générales), sous l’une de ces formes : une réévaluation de la base horaire, un montant forfaitaire, ou un pourcentage des montants récupérés ou économisés, en principal et intérêts.',
  resultat: [
    [`Moins de 5.000${n}€`, `15 à 30${n}%`], [`De 5.001 à 25.000${n}€`, `12 à 16${n}%`], [`De 25.001 à 50.000${n}€`, `10 à 13${n}%`],
    [`De 50.001 à 125.000${n}€`, `8 à 11${n}%`], [`De 125.001 à 250.000${n}€`, `5 à 9${n}%`], [`Au-delà de 250.001${n}€`, `4 à 8${n}%`],
  ],
  provisions: 'Des provisions sont demandées au début puis au fil de l’intervention. Sur demande, des états intermédiaires avec le relevé des prestations peuvent être émis. À la fin de la mission, un état de clôture détaille les devoirs accomplis, les honoraires, frais, débours et provisions.',
};

export const mentions = { // informations-legales.txt, BCE
  denomination: 'Themisambre, SRL (les informations légales du site actuel mentionnent encore « SPRL »)',
  bce: '0508.659.288', siege: 'Allée des Alouettes 4, 5101 Erpent', representant: 'Maître I. Sohet, associée-gérante',
  ordre: 'Ordre des avocats du barreau de Namur',
  rc: `AXA Belgium, Place du Trône 1, 1000 Bruxelles ; couverture dans le monde entier sauf les États-Unis et le Canada ; plafond de 1.250.000${n}€ par sinistre.`,
  droit: 'Droit belge ; tribunaux de Liège, division Namur.',
};
