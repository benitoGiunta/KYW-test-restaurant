// Voix du gabarit d08 (franc, sans détour). Aucun fait ajouté : tout se rattache à donnees.json ou à exemples.json
// (texte générique du métier). Toutes les chaînes passent par fr().
import { fr } from '../lib/fr';

/** Ce que dit la phrase quand un besoin est choisi (la valeur envoyée reste le nom de l'expertise). */
export const VERBES: Record<string, string> = {
  'cession': 'céder mon entreprise',
  'acquisition': 'acheter une entreprise',
  'transmission-familiale': 'transmettre à ma famille',
  'levee-de-fonds': 'lever des fonds',
  'conseil-financier-strategique': 'épauler ma direction financière',
  'evaluation': 'valoriser mon entreprise',
  'montage-financier': 'modéliser mon projet',
  'reporting': 'mettre en place un reporting',
};
export const AUTRE = fr('parler d’un autre sujet');

// Seule la taille « Indépendant seul » se réécrit (« je dirige X, où je travaille seul ») ; les autres se lisent telles quelles
// en apposition (« je dirige X, 2 à 9 personnes ») et gardent la ligne de la phrase à 1440.
export const TAILLES: Record<string, string> = {
  'Indépendant seul': 'où je travaille seul',
};

/** Un cas en une phrase : client, secteur, opération (faits de references[]). */
export const CAS: Record<string, string> = Object.fromEntries(Object.entries({
  'fidusud': 'Fidusud, recouvrement de créances : la famille Legrain cède sa société à Thomas Decamps.',
  'yvelec': 'Yvelec, installations électriques : Benoît Fabry et Jan Van der Beke reprennent l’entreprise.',
  'synaco': 'Synaco, arômes pour l’agroalimentaire : Pascale Azzam passe la main à un duo de repreneurs.',
  'omega-group': 'Omega Group, chauffage et ventilation : Jérémy Busiau rachète l’entreprise en MBO.',
  'entreprises-denis': 'Entreprises Denis, rénovation de bâtiments : Jérémy Monciaux reprend la direction.',
  'r-medic': 'R-Medic, transport médical : le capital s’ouvre à Stéphane Masson.',
  'si-hbel-stassart': 'Groupe SI-HBEL, travaux routiers : acquisition de Travaux Publics JM Stassart.',
  'houppe': 'Brasserie Houppe : une augmentation de capital avec une dizaine d’investisseurs namurois.',
  'solidfog': 'Solidfog Technologies, bio-décontamination : rapprochement avec Devea Environnement.',
}).map(([k, v]) => [k, fr(v)]));

/** Une date relative (« depuis près de 40 ans ») vieillit : elle disparaît, l'année de fondation reste. */
export const sansAge = (t: string) => t
  .replace(/Acteur de référence du recouvrement de créances depuis près de cinquante ans, Fidusud/u, 'Acteur de référence du recouvrement de créances, Fidusud')
  .replace(/^Active depuis plus de dix ans, l([’'])entreprise est spécialisée/u, 'L$1entreprise est spécialisée')
  .replace(/^Active depuis près de 40\s?ans, /u, '')
  .replace(/^Active depuis plus de 30\s?ans, /u, '');

/** Texte d'exemples.json réécrit dans la voix du gabarit, par fiche. */
export const QUESTIONS: Record<string, { q: string; r: string }> = Object.fromEntries(Object.entries({
  'cession': { q: 'Quand s’y prendre ?', r: 'Tôt. La place du dirigeant, l’organisation et la lisibilité des comptes pèsent sur l’intérêt d’un repreneur, et chacune peut se travailler tant que la vente n’est pas lancée.' },
  'acquisition': { q: 'Par où commencer une reprise ?', r: 'Par le portrait de la cible : secteur, taille, région et rôle que vous voulez y tenir. Les entreprises qui y répondent sont ensuite identifiées puis analysées, avant toute offre.' },
  'transmission-familiale': { q: 'Qu’est-ce qui se joue avec un enfant repreneur ?', r: 'L’entreprise, le patrimoine et la famille à la fois. Il faut préparer le successeur, organiser le retrait du cédant et choisir un montage : vente, donation ou les deux.' },
  'evaluation': { q: 'Que vaut mon entreprise ?', r: 'Aucune formule ne répond seule. Rentabilité, perspectives, actifs et intérêt de l’acquéreur se croisent pour donner une fourchette argumentée, base de la négociation.' },
}).map(([k, v]) => [k, { q: fr(v.q), r: fr(v.r) }]));

/** Les étapes de la méthode (titres du dossier) éclairées par exemples.json, usage « methode ». */
export const ETAPES: (string | null)[] = [
  null,
  fr('Vous clarifiez ce que vous voulez : céder tout ou partie, à qui, à quel moment, et ce que vous attendez pour vous et pour l’entreprise. Le reste du projet suit ce cap.'),
  fr('On rassemble ce qu’un acquéreur ou un investisseur voudra lire : analyse, valorisation, documents de présentation. Un dossier prêt évite les surprises à la table.'),
  fr('Contacts, échanges, négociations et conventions. Un seul chef d’orchestre pour les avocats, les comptables et les banques, qui avancent au même pas.'),
  fr('Les conditions convenues sont vérifiées, les documents définitifs signés, le prix réglé : la propriété change de mains.'),
];

/** Variante « fiche » et « lettre » de la phrase : mêmes besoins, autres mots (aucune phrase reprise de l'accueil). */
export const VERBES_FICHE: Record<string, string> = Object.fromEntries(Object.entries({
  'cession': 'vendre mon entreprise',
  'acquisition': 'reprendre une société',
  'transmission-familiale': 'passer le relais à mes enfants',
  'levee-de-fonds': 'financer ma croissance',
  'conseil-financier-strategique': 'renforcer ma gestion financière',
  'evaluation': 'connaître la valeur de ma société',
  'montage-financier': 'chiffrer mon développement',
  'reporting': 'mieux suivre mes chiffres',
}).map(([k, v]) => [k, fr(v)]));
export const AUTRE_FICHE = fr('aborder une autre question');

export const TAILLES_COURTES: Record<string, string> = {
  'Indépendant seul': 'en indépendant',
  '2 à 9 personnes': 'de 2 à 9 personnes',
  '10 à 49 personnes': 'de 10 à 49 personnes',
  '50 à 249 personnes': 'de 50 à 249 personnes',
  '250 personnes et plus': 'de 250 personnes ou plus',
};

/** Avertissement de confidentialité, dit autrement selon la page. */
export const AVERTISSEMENT: Record<string, string> = {
  accueil: fr('N’envoyez aucune information confidentielle avant notre premier échange.'),
  fiche: fr('N’envoyez aucune information confidentielle avant notre premier échange.'),
  lettre: fr('N’envoyez aucune information confidentielle avant notre premier échange.'),
};

/** Fiches peu documentées : comment la mission avance, temps par temps (exemples.json, usage « methode »). */
export const TEMPS_COURTS: (string | null)[] = [
  fr('Un premier échange pour poser la question telle que vous la vivez.'),
  fr('Le cap : ce que vous attendez, pour l’entreprise et pour vous.'),
  fr('Les chiffres et documents réunis, lisibles par un tiers.'),
  fr('Les intervenants coordonnés, chacun au même rythme.'),
  fr('La signature des conventions, qui clôt le dossier.'),
];

/** Fiches sans question rédigée : le premier échange, dit pour ce besoin (exemples.json, « faq-premier-echange »). */
export const PREMIER_PAS = {
  q: fr('Et pour commencer ?'),
  r: fr('Un échange sur votre entreprise, vos objectifs et le calendrier que vous imaginez. Vous en sortez en voyant plus clairement les étapes possibles, avant tout engagement.'),
};

/** Déroulé « Préparation : … / Action : … » (donnees.json) réécrit en phrases adressées au dirigeant, sans rien ajouter. */
export const DEROULE_PHRASES: Record<string, string[]> = {
  cession: [fr('D’abord, nous préparons la vente avec vous : réflexion stratégique, diagnostic pré-cession, valorisation et documents de présentation.'), fr('Ensuite, nous cherchons les acquéreurs, prenons contact, coordonnons tout le processus de cession et menons les négociations jusqu’aux conventions.')],
  acquisition: [fr('D’abord, nous définissons avec vous le profil de l’entreprise recherchée, identifions les cibles et les pré-évaluons.'), fr('Ensuite, nous prenons contact, valorisons la cible, coordonnons tout le processus d’acquisition et son financement, puis menons les négociations jusqu’aux conventions.')],
  'transmission-familiale': [fr('D’abord, nous posons trois plannings : le vôtre, celui de votre successeur et celui de l’entreprise.'), fr('Ensuite, nous menons la médiation familiale et le montage fiscal et financier, jusqu’à la vente, la donation ou la succession.')],
  'levee-de-fonds': [fr('D’abord, nous préparons avec vous le business plan, l’évaluation et le dossier de présentation.'), fr('Ensuite, nous cherchons les fonds et les partenaires, organisons le roadshow et menons les négociations jusqu’aux conventions.')],
};

/** Fiches sans déroulé (jury final2, F1) : ce que vous recevez et un exemple, repris des listes du résumé de donnees.json. */
export const LIVRABLES: Record<string, { faits: string[]; exemple: string }> = Object.fromEntries(Object.entries({
  'conseil-financier-strategique': {
    faits: ['Un appui au conseil d’administration, au CEO et au CFO pour la gestion financière courante : reporting périodique, diagnostic ciblé.', 'Le même appui pour les opérations de haut de bilan : partenariat, scission, acquisition, investissement, ouverture du capital, refinancement.'],
    exemple: 'Votre banque demande un refinancement et votre direction financière manque de temps : le cabinet prépare l’analyse avec elle et l’épaule face aux prêteurs.',
  },
  'montage-financier': {
    faits: ['Un business plan et la modélisation de vos projets d’investissement.', 'Une analyse d’opportunité ou de faisabilité, puis le dossier de financement ou de refinancement, de levée de fonds ou de rachat d’entreprise.'],
    exemple: 'Vous voulez racheter un concurrent : le modèle chiffre le projet et devient le dossier présenté aux banques.',
  },
  evaluation: {
    faits: ['Une valorisation de votre entreprise ou d’une branche d’activités, par les méthodes les plus appropriées à son cas.', 'Une fourchette argumentée, qui croise rentabilité, perspectives, actifs et intérêt d’un acquéreur : la base d’une négociation.'],
    exemple: 'Un repreneur vous fait une offre : la valorisation vous dit sur quelle base la discuter, et jusqu’où.',
  },
  reporting: {
    faits: ['La conception et la mise en place d’un système de reporting financier adapté à votre société.', 'Des tableaux de bord de gestion, puis la préparation des reportings périodiques.'],
    exemple: 'Vos chiffres arrivent tard et sous dix formes : un tableau de bord unique les réunit à chaque période, lisible par la direction.',
  },
}).map(([k, v]) => [k, { faits: v.faits.map((t) => fr(t)), exemple: fr(v.exemple) }]));

/** Résumé autonome par besoin (réponse de la phrase, page Expertises) : le déroulé de donnees.json dit d'une traite,
 *  sans « D'abord » répété. Les besoins dont le résumé n'est pas une question gardent leur résumé. */
export const RESUMES: Record<string, string> = Object.fromEntries(Object.entries({
  cession: 'Une vente préparée avec vous (diagnostic pré-cession, valorisation, documents de présentation), puis menée jusqu’aux conventions : recherche d’acquéreurs, coordination, négociations.',
  acquisition: 'Le profil de l’entreprise recherchée, des cibles identifiées et pré-évaluées, puis les contacts, la valorisation, le financement et les négociations jusqu’aux conventions.',
  'transmission-familiale': 'Trois plannings accordés, le vôtre, celui du successeur et celui de l’entreprise, puis la médiation familiale et le montage fiscal et financier : vente, donation ou succession.',
  'levee-de-fonds': 'Un business plan, une évaluation et un dossier de présentation, puis la recherche de fonds et de partenaires, le roadshow et les négociations jusqu’aux conventions.',
}).map(([k, v]) => [k, fr(v)]));

/** Récit d'un cas resserré (2 ou 3 lignes par rubrique) : première phrase, formule de communiqué retirée. */
export const premiere = (t: string | null | undefined) => {
  if (!t) return null;
  const m = t.match(/^(.{40,}?[.!?])\s+(?=[A-ZÀ-ÖØ-Þ])/u);
  return (m ? m[1] : t).trim();
};
export const sansCommunique = (t: string | null | undefined) => t
  ? t.replace(/(?:a eu le plaisir d[’']accompagner|est (?:ravi|fier) d[’']avoir accompagné|a accompagné)(?: avec succès)?/u, 'a accompagné')
      .replace(/ et de mettre en œuvre /u, ' et mis en œuvre ').replace(/\b(?:Monsieur|Madame) /gu, '')
  : null;

/** Accueil « Ce que contient une demande » : les champs obligatoires de la demande V2 (fiche.json), dits dans la phrase. */
export const DEMANDE: { trou: string; texte: string }[] = [
  { trou: 'prénom et nom', texte: 'À qui répondre : un associé vous écrit en vous nommant.' },
  { trou: 'ma société, de quelle taille ?', texte: 'Le nom de l’entreprise et son effectif, d’indépendant seul à 250 personnes et plus.' },
  { trou: 'choisir mon besoin', texte: 'Un des huit besoins du cabinet, ou un autre sujet si aucun ne vous ressemble.' },
  { trou: 'où j’en suis', texte: 'Quelques mots sur votre projet, sans chiffre ni document confidentiel à ce stade.' },
  { trou: 'mon adresse e-mail', texte: 'Où recevoir la réponse ; le téléphone reste facultatif.' },
].map((d) => ({ trou: fr(d.trou), texte: fr(d.texte) }));
