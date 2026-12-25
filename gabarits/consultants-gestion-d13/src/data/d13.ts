// Textes et champs propres à d13 (voix C3). Aucune donnée factuelle ici : elles viennent de site.ts / metier.ts.
import { fr } from '../lib/fr';
import { e } from './site';
import type { Champ } from './types';

export const champsInscription: Champ[] = [
  { nom: 'nom', libelle: 'Votre nom', type: 'texte', obligatoire: false, autocomplete: 'name' },
  { nom: 'email', libelle: 'Votre e-mail', type: 'email', obligatoire: true, autocomplete: 'email' },
];

export const champProjet: Champ = {
  nom: 'projet', libelle: fr('Vous êtes plutôt…'), type: 'radio', obligatoire: false,
  options: ['Je vends', 'Je reprends', 'Je finance'],
};

export const mentionInscription = fr(`Votre e-mail et votre nom servent à vous adresser des profils d’entreprises. ${e.nom} en est responsable ; vous pouvez demander à les consulter, les corriger ou les supprimer.`);

export const mentionInscriptionPage = mentionInscription;

export const relanceInscription = { question: fr('Pas encore au carnet ?'), texte: fr('Laissez votre e-mail : vous recevez les profils d’entreprises susceptibles de vous intéresser.') };

export const inscrit = fr('Merci, c’est noté : vous êtes inscrit au carnet des repreneurs.');

/** « Préparation : a, b » du dossier → un temps et ses points, pour une lecture en liste. */
export function temps(deroule: string[]) {
  return deroule.map((d) => {
    const [titre, ...reste] = d.split(':');
    const points = reste.join(':').trim().split(/,\s*/).map((p) => p.charAt(0).toUpperCase() + p.slice(1));
    return { titre: titre.trim(), points };
  });
}

export const dateFr = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('fr-BE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const articlesRepreneurs = ['Comment sourcer un bon dossier de reprise', 'Le financement par les invests régionaux'];

// Question posée en tête de fiche quand le résumé du dossier n'en est pas une, et bloc utile par expertise.
export const texteFaq: Record<string, { titre: string; texte: string }> = {
  cession: { titre: fr('Quand commencer à préparer ?'), texte: fr('Une cession se prépare bien avant la vente. L’organisation, votre place de dirigeant et des comptes lisibles pèsent sur l’intérêt des repreneurs : plus vous y pensez tôt, plus il reste de marge pour corriger.') },
  acquisition: { titre: fr('Par où commencer ?'), texte: fr('Commencez par dire ce que vous cherchez : secteur, taille, région, rôle que vous voulez jouer. Les cibles viennent ensuite, puis leur analyse, avant toute offre.') },
  'transmission-familiale': { titre: fr('Et la famille dans tout ça ?'), texte: fr('Transmettre à un enfant mêle l’entreprise, le patrimoine et la famille. On prépare le successeur, on organise votre retrait et on choisit un montage : vente, donation ou les deux.') },
  'levee-de-fonds': { titre: fr('Que regarde un investisseur ?'), texte: fr('Il se forge une opinion sur votre analyse, votre valorisation et vos documents de présentation. Un dossier préparé limite les surprises pendant la négociation.') },
  evaluation: { titre: fr('Combien vaut une entreprise ?'), texte: fr('Aucune formule unique ne le dit. La valeur dépend de la rentabilité, des perspectives, des actifs et de ce qu’un acquéreur est prêt à payer. On croise plusieurs méthodes pour obtenir une fourchette argumentée, qui sert de base à la négociation.') },
  'conseil-financier-strategique': { titre: fr('Avant de décider'), texte: fr('Mettez d’abord les choses à plat : ce que vous voulez pour vous, pour l’entreprise, et à quel moment. Ce cap guide ensuite chaque décision de haut de bilan.') },
  'montage-financier': { titre: fr('Un dossier qui tient'), texte: fr('Celui qui finance ou qui rachète doit pouvoir se faire une opinion : analyse de l’entreprise, valorisation et documents de présentation. Mieux il est préparé, moins la négociation réserve de surprises.') },
  reporting: { titre: fr('Pourquoi s’y mettre tôt'), texte: fr('Des chiffres lisibles aident à piloter aujourd’hui et pèsent demain sur l’intérêt d’un repreneur ou d’un investisseur. Plus la réflexion commence tôt, plus il reste de marge.') },
};

// Une phrase par temps de la méthode (titres : donnees.json ; matière : exemples.json, sans durée ni livrable).
export const methodeTextes: (string | null)[] = [
  fr('On écoute d’abord où vous en êtes.'),
  fr('On clarifie ce que vous voulez, pour vous et pour l’entreprise.'),
  fr('On rassemble l’analyse, la valorisation et les documents.'),
  fr('On mène les contacts et les négociations, avec vos avocats, comptables et banques.'),
  fr('Les conventions sont signées : le projet est bouclé.'),
];

// Une phrase par temps du déroulé d'acquisition (accueil). Matière : exemples.json (methode-preparation,
// methode-mise-en-oeuvre), sans durée, livrable ni prix.
export const tempsTextes: Record<string, string> = {
  'Préparation': fr('Avant tout contact, on fixe ce que vous cherchez et on repère les entreprises qui y répondent : une première valeur situe chaque cible.'),
  'Action': fr('Viennent les contacts, la valorisation de la cible choisie, le financement et les négociations, jusqu’aux conventions ; nous coordonnons avocats, comptables et banques.'),
};

// Lecture liée à une expertise (titre de ressources[] du dossier, date réelle).
export const lectureDe: Record<string, string> = {
  cession: 'Le Management Buy Out (MBO)',
  'transmission-familiale': 'Le Management Buy Out (MBO)',
  evaluation: 'Valorisation des PME',
  'levee-de-fonds': 'Le financement par les invests régionaux',
  'montage-financier': 'Le financement par les invests régionaux',
};

// Second paragraphe propre à chaque expertise peu documentée (révision jury 1) : reformulation du résumé et du
// déroulé du dossier, sans durée, livrable, prix ni chiffre (interdits d'exemples.json).
export const suiteFaq: Record<string, string> = {
  evaluation: fr('On fait évaluer une entreprise à plusieurs moments : avant de la vendre, pour savoir d’où partir ; avant d’en racheter une, pour situer une offre ; à l’entrée d’un associé ou d’un investisseur ; lors d’une transmission familiale, quand il faut répartir les parts.'),
  'conseil-financier-strategique': fr('Concrètement, le cabinet se place à côté du conseil d’administration, du CEO ou du CFO : dans le suivi financier courant, comme lors d’un partenariat, d’une scission, d’un refinancement ou d’une ouverture du capital. Un regard extérieur aide à trancher quand l’opération sort du quotidien.'),
  'montage-financier': fr('Un business plan et un modèle financier servent à décider d’un investissement, à vérifier la faisabilité d’un projet, puis à convaincre une banque, un investisseur ou le vendeur d’une entreprise à racheter. Le même modèle, tenu à jour, accompagne ensuite la négociation.'),
  reporting: fr('Le même tableau de bord sert le dirigeant, son conseil d’administration et, le jour venu, celui qui reprend ou qui finance : un reporting périodique tenu à jour évite de reconstruire les chiffres dans l’urgence d’une opération.'),
  'transmission-familiale': fr('Le successeur n’est pas toujours prêt quand le cédant veut se retirer, et l’entreprise a son propre calendrier : on aligne ces trois plannings avant de choisir entre vente, donation et succession. La médiation familiale aide quand les attentes divergent.'),
};

// Périmètre de mission écrit à la main (révision jury 2) : énumérations du résumé du dossier, sans découpe aux
// virgules ; rien d'ajouté au dossier.
export const perimetres: Record<string, string[]> = {
  'montage-financier': [fr('Business plan'), fr('Modélisation de projets d’investissement'), fr('Analyse d’opportunité et de faisabilité'), fr('Dossier de financement ou de refinancement'), fr('Dossier de levée de fonds'), fr('Dossier de rachat d’entreprise')],
  'conseil-financier-strategique': [fr('Support du conseil d’administration, du CEO et du CFO'), fr('Gestion financière courante : reporting périodique'), fr('Diagnostic financier spécifique'), fr('Opérations de haut de bilan : partenariat, scission, acquisition, investissement'), fr('Ouverture du capital et refinancement')],
  reporting: [fr('Conception de systèmes de reporting financier'), fr('Mise en place de tableaux de bord de gestion'), fr('Préparation de reportings périodiques')],
};

// Méthode du cabinet (/cabinet) : ce qui se passe à chaque temps. Matière : donnees.json (premier contact) et
// exemples.json (methode-*), sans durée, livrable nommé ni prix (interdits d'exemples.json).
export const methodeDetails: string[] = [
  fr('Que vous soyez déjà bien avancé ou au début de votre réflexion, on se parle d’abord, sans engagement : où en est l’entreprise, où en êtes-vous.'),
  fr('On clarifie ce que vous voulez : céder tout ou partie, reprendre, à qui, à quel moment, et ce que vous attendez pour vous et pour l’entreprise. Ce cap guide la suite.'),
  fr('On rassemble ce dont un acquéreur ou un investisseur aura besoin pour se forger une opinion : l’analyse de l’entreprise, sa valorisation et les documents de présentation.'),
  fr('Viennent les contacts, les échanges et les négociations. Le cabinet coordonne vos avocats, comptables et banques pour que chacun avance au même rythme.'),
  fr('Les conditions convenues sont vérifiées, les documents définitifs signés, le prix réglé : la propriété change de mains.'),
];

// Onglet « Vous cédez » de l'outil d'accueil (révision finale) : la question, la promesse, la mention et le succès
// suivent l'onglet. Aucune offre inventée : le cabinet propose un premier entretien sans engagement (dossier).
export const cederOutil = {
  question: fr('Vous souhaitez céder votre entreprise ?'),
  promesse: fr('Laissez votre e-mail : nous revenons vers vous pour un premier entretien, sans engagement.'),
  envoyer: fr('Être recontacté'),
  mention: fr(`Votre e-mail et votre nom servent seulement à vous recontacter au sujet de votre cession. ${e.nom} en est responsable ; vous pouvez demander à les consulter, les corriger ou les supprimer.`),
  inscrit: fr('Merci, c’est noté : nous vous écrivons pour fixer un premier entretien, sans engagement.'),
};
