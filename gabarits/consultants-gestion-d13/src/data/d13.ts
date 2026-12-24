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

export const mentionInscriptionPage = fr(`Responsable du traitement : ${e.nom}. Vos données ne servent qu’à l’envoi de profils ; consultation, correction ou suppression sur simple demande.`);

export const relanceInscription = { question: fr('Pas encore au carnet ?'), texte: fr('Laissez votre e-mail : les dossiers à reprendre vous arrivent directement.') };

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
