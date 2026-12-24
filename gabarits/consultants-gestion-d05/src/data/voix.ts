// Voix de la direction d05 (C2, éditorial narratif, vouvoiement). Textes adaptables ; aucun fait qui ne soit au dossier.
import { fr } from '../lib/fr';
import { e } from './site';
import { cabinet, consultants, ressources } from './metier';

// Nombres annoncés par le dossier (équipe de onze, trois associés).
export const NB_ASSOCIES_EN_LETTRES = 'Trois';
export const NB_EQUIPE_EN_LETTRES = 'onze';

// Ordre de la signature : Rémy Templier ouvre le premier écran (matrice : photo_ouverture photos/remy-templier.jpg,
// chantier portrait-remy-templier ; planche des heros tour 1 : David Franeau reste l'ouverture de d15).
const ORDRE_ASSOCIES = ['remy-templier', 'david-franeau', 'maxime-claes'];
const rangAssocie = (id: string) => { const i = ORDRE_ASSOCIES.indexOf(id); return i < 0 ? ORDRE_ASSOCIES.length : i; };
export const associes = consultants.filter((c) => c.role === 'Associé')
  .sort((a, b) => rangAssocie(a.id) - rangAssocie(b.id));
export const equipe = consultants.filter((c) => c.role !== 'Associé');
/** Seules les personnes dont le parcours est connu ont une page. */
export const aUnePage = (c: { parcours: string | null }) => Boolean(c.parcours);
export const prenom = (nom: string) => nom.split(' ')[0];
export const nomFamille = (nom: string) => nom.split(' ').slice(1).join(' ');
export const paragraphes = (t: string | null) => (t ? t.split(/\n+/) : []);
export const debut = (t: string | null, n = 2) => (paragraphes(t)[0] ?? '').split(/(?<=[.!?]) +(?=[A-ZÉ])/).slice(0, n).join(' ');

const commune = e.adresse?.commune;
export const voix = {
  h1: fr(`Conseil en cession et finance d’entreprise${commune ? ` à ${commune}` : ''}`),
  sousTitre: fr(`${NB_ASSOCIES_EN_LETTRES} associés, une équipe de ${NB_EQUIPE_EN_LETTRES} : ${e.nom} accompagne les dirigeants de PME${cabinet.fondation ? ` depuis ${cabinet.fondation}` : ''}.`),
  action: fr('Demander un entretien'),
  metiers: fr('Vendre, reprendre, transmettre, financer'),
  parcours: fr('Qui vous allez rencontrer en lisant ces lignes'),
  equipe: fr('Le reste de l’équipe'),
  cas: fr('Neuf histoires d’entreprises, racontées une à une'),
};

// Réécriture des textes génériques du métier (exemples.json), sans durée, prix ni promesse.
export const recit = {
  premierEchange: fr('La première conversation part de votre histoire : où en est l’entreprise, ce que vous voulez pour vous et pour elle, le calendrier que vous avez en tête. Vous repartez en voyant plus clairement les étapes qui s’ouvrent.'),
  quandPreparer: fr('Une vente se joue bien avant la signature. La place que vous occupez dans l’entreprise, son organisation et la clarté de ses comptes pèsent sur l’envie d’un repreneur. Commencer tôt laisse le temps de corriger ce qui peut l’être.'),
  valeur: fr('Aucune formule ne donne à elle seule la valeur d’une entreprise. Rentabilité, perspectives, actifs et ce qu’un acquéreur accepte de payer se croisent jusqu’à une fourchette que l’on peut défendre à la table des négociations.'),
  reprendre: fr('Reprendre, c’est d’abord dire ce que vous cherchez : un secteur, une taille, une région, la place que vous voulez y tenir. Les cibles viennent ensuite, puis l’examen de celles qui vous ressemblent, avant toute offre.'),
  famille: fr('Passer la main à un enfant touche à l’entreprise, au patrimoine et aux liens de famille. Il faut préparer celui ou celle qui reprend, organiser le retrait du cédant et choisir la voie qui convient : vente, donation ou un mélange des deux.'),
  reflexion: fr('Avant la première démarche, on met des mots sur vos intentions : céder tout ou une partie, à qui, quand, et ce que vous attendez pour la suite. Tout le reste du projet suit ce cap.'),
  preparation: fr('On réunit ce qu’un acquéreur ou un investisseur voudra lire pour se faire une idée : analyse de l’entreprise, valorisation, documents de présentation. Un dossier solide évite bien des surprises ensuite.'),
  miseEnOeuvre: fr('Viennent les contacts, les échanges, les négociations et les conventions. Le conseil tient le fil entre avocats, comptables et banques pour que chacun avance au même pas.'),
};

export const recitExpertise: Record<string, { titre: string; texte: string }[]> = {
  cession: [{ titre: fr('Quand s’y préparer ?'), texte: recit.quandPreparer }, { titre: fr('Comment se forme un prix ?'), texte: recit.valeur }],
  acquisition: [{ titre: fr('Par où commence une reprise ?'), texte: recit.reprendre }],
  'transmission-familiale': [{ titre: fr('Et quand l’entreprise reste dans la famille ?'), texte: recit.famille }],
  evaluation: [{ titre: fr('Ce que vaut une entreprise'), texte: recit.valeur }],
};

// Publication du cabinet rattachée à une expertise par son sujet (titre), sans auteur attribué.
const SUJETS: Record<string, RegExp> = {
  cession: /\bMBO\b|cédant/i,
  acquisition: /reprise/i,
  evaluation: /valoris/i,
  'levee-de-fonds': /financement/i,
  'montage-financier': /financement|MBO/i,
};
export const lectureDe = (id: string) => (SUJETS[id] ? ressources.find((r) => SUJETS[id].test(r.titre)) ?? null : null);
export const moisAnnee = (d: string) => new Date(`${d.replace(/[^\d-]/g, '')}T12:00:00Z`).toLocaleDateString('fr-BE', { month: 'long', year: 'numeric' });

// Textes des temps de la méthode (exemples.json réécrits), dans l'ordre de methode[] ; null quand rien n'est au dossier.
export const texteDesTemps = [null, recit.reflexion, recit.preparation, recit.miseEnOeuvre, fr('Les conditions convenues sont vérifiées, les documents définitifs signés, le prix réglé : la propriété change de mains.')];
