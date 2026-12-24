// Rive Avocats (Namur). Chaque fait vient de data/avocats/rive-avocats/ (dossier.md, donnees.json). Aucun contenu inventé.
// Les phrases « je » sont des formulations d'interface des situations listées par le cabinet, pas des faits.

export interface Avocat {
  id: string; nom: string; role: string; fiche: boolean; matieres: string[]; langues: string[]; parcours: string[]; bio?: string;
  photo: string | null; email: string | null; telephone: string | null;
}
export interface Membre { nom: string; role: string; texte: string | null; langues: string[]; photo: string | null }
export interface Situation { texte: string; phrase: string; pilule: string }
export interface Matiere { id: string; nom: string; situations: Situation[]; avocats: string[]; accroche: { avocat: string } }
export interface Portrait { photo: string; nom?: string; alt?: string; legende?: string }

export const site = {
  cabinet: {
    nom: 'Rive Avocats',
    accroche: 'Chez Rive Avocats, chaque client est unique.',
    presentation: 'Nous croyons que l’écoute est la première étape d’une réponse juridique pertinente et humaine. À Namur, notre cabinet vous accueille dans un cadre serein et accessible.',
    histoire: 'Le cabinet Rive Avocats est né de la volonté de deux avocates de mettre l’humain au centre de leur pratique.',
    reseau: 'Parce que les enjeux juridiques touchent souvent à la vie personnelle, le cabinet collabore avec des assistants sociaux, des psychologues, des médiateurs et d’autres professionnels, dans ses bureaux ou à l’extérieur.',
    adresse: { rue: 'Rue Patenier 52', cp: '5000', commune: 'Namur', geo: [50.4637958, 4.8466218] as [number, number] },
    horaires: [{ jours: 'Du lundi au vendredi', heures: '8 h à 17 h' }],
  },
  /** Aucun numéro général publié : les deux lignes directes, avec leur nom. */
  lignes: [
    { nom: 'Me Richir', numero: '0473/30.31.12', email: 'j.richir@avocat.be' },
    { nom: 'Me Velle', numero: '0472/33.09.58', email: 'violaine.velle@avocat.be' },
  ],
  avocats: [
    {
      id: 'juliette-richir', nom: 'Juliette Richir', role: 'Avocate associée, cofondatrice', fiche: true,
      matieres: ['etrangers', 'jeunesse', 'famille'], langues: ['français', 'anglais', 'néerlandais'],
      parcours: ['Avocate depuis 2016', 'Licence en droit, Université de Namur et UCLouvain', 'LLM en droit international, Université de Cape Town'],
      bio: 'Elle donne des formations en droit des étrangers et en droit de la famille (assistants sociaux, tuteurs, éducateurs ; masters et formations continues) et intervient dans les écoles sur les réalités de la migration. Avocate volontaire à plusieurs reprises au camp de Moria, à Lesbos, auprès de European Lawyers in Lesvos, elle rédige aussi des articles et des cartes blanches. Cofondatrice de l’ASBL Parents and Co’M, elle a été assistante en droit de la famille à l’Université de Namur.',
      photo: 'photos/juliette-richir.webp', email: 'j.richir@avocat.be', telephone: '0473/30.31.12',
    },
    {
      id: 'violaine-velle', nom: 'Violaine Velle', role: 'Avocate associée', fiche: true,
      matieres: ['penal', 'jeunesse', 'famille', 'etrangers'], langues: [],
      parcours: ['Master en droit (justice civile et pénale), UCLouvain, 2017', 'Certificat d’aptitude à la profession d’avocat (CAPA), 2018', 'Certificat universitaire en droits de l’enfant, 2018'],
      bio: 'Elle plaide régulièrement devant les juridictions et a enseigné le droit des étrangers en haute école.',
      photo: 'photos/violaine-velle.webp', email: 'violaine.velle@avocat.be', telephone: '0472/33.09.58',
    },
    { id: 'helene-gribomont', nom: 'Hélène Gribomont', role: 'Avocate collaboratrice', fiche: false, matieres: [], langues: [], parcours: [], photo: null, email: 'helene.gribomont@avocat.be', telephone: null },
    { id: 'rosalie-dognies', nom: 'Rosalie Dognies', role: 'Avocate collaboratrice', fiche: false, matieres: [], langues: [], parcours: [], photo: null, email: 'rosalie.dognies@avocat.be', telephone: '0492/02.14.54' },
    { id: 'lisa-signore', nom: 'Lisa Signore', role: 'Avocate collaboratrice', fiche: false, matieres: [], langues: [], parcours: [], photo: null, email: null, telephone: null },
  ] as Avocat[],
  equipe: [
    {
      nom: 'Margaux Gilloteaux', role: 'Juriste',
      texte: 'Droit administratif et droit des étrangers : recours contre les décisions administratives, séjour, séjour lié au travail, regroupement familial.',
      langues: ['français', 'anglais', 'espagnol'], photo: 'photos/margaux-gilloteaux.webp',
    },
    { nom: 'Marie-Frédérique Biernaux', role: 'Assistante sociale et sociologue', texte: null, langues: [], photo: null },
  ] as Membre[],
  matieres: [
    {
      id: 'famille', nom: 'Droit de la famille', avocats: ['juliette-richir', 'violaine-velle'], accroche: { avocat: 'juliette-richir' },
      situations: [
        { texte: 'Hébergement et mesures alimentaires relatives aux enfants', phrase: 'Je dois régler l’hébergement de mes enfants', pilule: 'enfants' },
        { texte: 'Divorce', phrase: 'Je traverse un divorce', pilule: 'divorce' },
        { texte: 'Reconnaissance ou contestation de paternité, de maternité', phrase: 'Je m’interroge sur une paternité ou une maternité', pilule: 'paternité' },
      ],
    },
    {
      id: 'jeunesse', nom: 'Droit de la jeunesse', avocats: ['violaine-velle', 'juliette-richir'], accroche: { avocat: 'violaine-velle' },
      situations: [
        { texte: 'Audition d’enfant', phrase: 'Mon enfant va être entendu en audition', pilule: 'audition' },
        { texte: 'Mineur en danger', phrase: 'Je m’inquiète pour un mineur en danger', pilule: 'danger' },
        { texte: 'Mineur auteur de faits qualifiés infraction', phrase: 'Mon enfant mineur est mis en cause pour des faits', pilule: 'mineur' },
      ],
    },
    {
      id: 'etrangers', nom: 'Droit des étrangers', avocats: ['juliette-richir', 'violaine-velle'], accroche: { avocat: 'juliette-richir' },
      situations: [
        { texte: 'Asile et protection subsidiaire', phrase: 'Je demande l’asile ou la protection subsidiaire', pilule: 'asile' },
        { texte: 'Droits du MENA (mineur étranger non accompagné)', phrase: 'Je suis un mineur étranger non accompagné', pilule: 'mineur' },
        { texte: 'Séjours : regroupement familial, régularisation pour raisons humanitaires ou médicales', phrase: 'Je demande un droit de séjour en Belgique', pilule: 'séjour' },
        { texte: 'Aide sociale (Fedasil, CPAS)', phrase: 'J’ai un problème avec Fedasil ou le CPAS', pilule: 'CPAS' },
      ],
    },
    {
      id: 'penal', nom: 'Droit pénal', avocats: ['violaine-velle'], accroche: { avocat: 'violaine-velle' },
      situations: [
        { texte: 'Circulation routière', phrase: 'Je dois répondre d’une infraction de roulage', pilule: 'roulage' },
        { texte: 'Infractions', phrase: 'Je suis mis en cause pour une infraction', pilule: 'infraction' },
      ],
    },
  ] as Matiere[],
  valeurs: [
    { titre: 'Écouter, comprendre, agir', texte: 'Prendre le temps de vous écouter pour identifier vos besoins et proposer des solutions juridiques adaptées à votre situation.' },
    { titre: 'Une formation continue', texte: 'Des conseils précis et adaptés, nourris par une formation continue.' },
    { titre: 'Un réseau psycho-social à vos côtés', texte: 'Assistants sociaux, psychologues, médiateurs : le cabinet collabore avec eux, dans ses bureaux ou à l’extérieur.' },
    { titre: 'Engagées pour les plus vulnérables', texte: 'Un engagement sur le terrain : hotspots pour réfugiés, création d’ASBL pour protéger l’intérêt des enfants de familles séparées, actions bénévoles.' },
  ],
  etapes: [
    { titre: 'Vous prenez contact', texte: 'Par téléphone ou par e-mail. Nous fixons un premier rendez-vous pour discuter en détail de votre situation.' },
    { titre: 'Le premier rendez-vous', texte: 'Vous exposez votre problème juridique et nous répondons à vos questions. Ce rendez-vous ne vous engage à rien.' },
    { titre: 'La suite, ensemble', texte: 'Nous définissons la manière de travailler. Avant toute action, vous recevez une convention d’honoraires qui reprend les tarifs.' },
  ],
  honoraires: {
    convention: 'Avant toute action, le cabinet vous fournit une convention d’honoraires reprenant les tarifs.',
    premierRdv: 'Le premier rendez-vous peut être gratuit si vous êtes dans les conditions pour bénéficier de l’aide juridique totalement gratuite. Dans ce cas, envoyez au préalable l’intégralité de vos documents par e-mail. Sinon, le tarif de cet entretien vous est communiqué au préalable, avec la convention d’honoraires.',
  },
};

export const dimensions: Record<string, { largeur: number; hauteur: number }> = {
  'photos/juliette-richir.webp': { largeur: 800, hauteur: 800 },
  'photos/violaine-velle.webp': { largeur: 500, hauteur: 500 },
  'photos/margaux-gilloteaux.webp': { largeur: 1366, hauteur: 1529 },
  'photos/namur.webp': { largeur: 1200, hauteur: 900 },
};

export const description = 'Rive Avocats, à Namur : droit de la famille, de la jeunesse, des étrangers et droit pénal. Prenez rendez-vous par téléphone ou par e-mail.';
export const adresseLigne = () => `${site.cabinet.adresse.rue}, ${site.cabinet.adresse.cp} ${site.cabinet.adresse.commune}`;
export const tel = (numero: string) => `tel:+32${numero.replace(/\D/g, '').slice(1)}`;

export const d02 = {
  accueil: { matiere: 'famille', avocat: 'juliette-richir' },
  monogramme: 'RA',
  /** Phrases des pages qui ne portent pas sur une matière (formulations d'interface). */
  phrases: {
    matieres: { texte: 'Je cherche quelqu’un qui comprenne ma situation', pilule: 'situation' },
    avocats: { texte: 'Je voudrais savoir à qui je vais parler', pilule: 'parler' },
    honoraires: { texte: 'Je voudrais savoir combien cela va me coûter', pilule: 'coûter' },
    rdv: { texte: 'Je voudrais prendre rendez-vous', pilule: 'rendez-vous' },
    contact: { texte: 'Je cherche à vous joindre', pilule: 'joindre' },
    mentions: { texte: 'Je voudrais savoir à qui j’ai affaire', pilule: 'affaire' },
    introuvable: { texte: 'Cette page reste introuvable', pilule: 'introuvable' },
  },
  portraits: {
    matieres: { photo: 'photos/violaine-velle.webp', nom: 'Violaine Velle', legende: 'Violaine Velle, avocate associée' },
    avocats: { photo: 'photos/juliette-richir.webp', nom: 'Juliette Richir', legende: 'Juliette Richir, avocate associée' },
    honoraires: { photo: 'photos/violaine-velle.webp', nom: 'Violaine Velle', legende: 'Violaine Velle, avocate associée' },
    rdv: { photo: 'photos/juliette-richir.webp', nom: 'Juliette Richir', legende: 'Juliette Richir, avocate associée' },
    contact: { photo: 'photos/namur.webp', alt: 'Vue aérienne de Namur, pont sur la Meuse', legende: 'Namur' },
    mentions: { photo: 'photos/namur.webp', alt: 'Vue aérienne de Namur, pont sur la Meuse', legende: 'Namur' },
    introuvable: { photo: 'photos/namur.webp', alt: 'Vue aérienne de Namur, pont sur la Meuse', legende: 'Namur' },
  } as Record<string, Portrait>,
  secret: 'N’indiquez pas ici d’informations confidentielles : décrivez brièvement l’objet de votre demande, le cabinet vous recontacte.',
};

export const avocatParId = (id: string | null | undefined) => site.avocats.find((a) => a.id === id);
export const matiereParId = (id: string) => site.matieres.find((m) => m.id === id);
export const maitre = (a: { nom: string }) => `Me ${a.nom.split(' ').slice(1).join(' ')}`;
export const initiales = (nom: string) => nom.split(/[ ]/).filter((m) => /^\p{Lu}/u.test(m)).map((m) => m[0]).join('').slice(0, 2);
export const phraseMatiere = (id: string) => {
  const m = matiereParId(id)!;
  const s = m.situations[0];
  return { texte: s.phrase, pilule: s.pilule, avocat: m.accroche.avocat };
};
