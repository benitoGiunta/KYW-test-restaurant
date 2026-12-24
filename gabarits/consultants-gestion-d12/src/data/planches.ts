// Textes de la direction (ton concret, sans fait) et découpage des déroulés en planches.
import { fr } from '../lib/fr';
import type { Expertise } from './metier';

export interface EtapeDeroule { phase: string | null; nom: string }
const majuscule = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const etapesDe = (x: Expertise): EtapeDeroule[] =>
  (x.deroule ?? []).flatMap((ligne) => {
    const [tete, ...reste] = ligne.split(/\s*:\s*/);
    const phase = reste.length ? tete : null;
    return (reste.length ? reste.join(' : ') : tete).split(', ').map((n) => ({ phase, nom: majuscule(n) }));
  });

const t = (o: Record<string, string>) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, fr(v)]));

/** Une phrase par planche de la levée de fonds, clé = nom de l'étape. */
export const ETAPES_LEVEE: Record<string, string> = t({
  'Business plan': 'Écrire où va l’entreprise et ce que l’argent levé doit financer.',
  'Évaluation': 'Poser une valeur argumentée avant de parler de parts.',
  'Dossier de présentation': 'Rassembler dans un document ce qu’un investisseur a besoin de lire.',
  'Recherche de fonds et de partenaires': 'Chercher qui peut entrer au capital, et ce qu’il apporte au-delà des fonds.',
  'Roadshow': 'Le dossier prend la route : il se présente et se défend devant les investisseurs.',
  'Négociations': 'Discuter les conditions d’entrée, point par point.',
  'Conventions': 'Mettre les accords par écrit, jusqu’au bouclage.',
});

/** Repère propre à chaque fiche d'expertise (matière d'exemples.json, sans fait). */
export const REPERES: Record<string, string> = t({
  'cession': 'Vendre se prépare avant de chercher un repreneur. L’organisation, la place du dirigeant et des comptes lisibles pèsent sur l’intérêt d’un acquéreur : plus la réflexion commence tôt, plus il reste de marge pour corriger.',
  'acquisition': 'Reprendre commence par dire ce que vous cherchez : secteur, taille, région, rôle que vous voulez tenir. Viennent ensuite les cibles, puis l’analyse de celles qui correspondent, avant toute offre.',
  'transmission-familiale': 'Passer la main à un enfant mêle l’entreprise, le patrimoine et la famille. Il faut préparer le successeur, organiser le retrait du cédant et choisir un montage : vente, donation ou les deux combinées.',
  'levee-de-fonds': 'Ouvrir son capital, c’est faire entrer quelqu’un autour de la table. La préparation met le projet sur papier ; l’action met ce papier devant les bonnes personnes et va jusqu’aux signatures.',
  'conseil-financier-strategique': 'Quand une décision touche au capital ou à la structure, les chiffres doivent être prêts avant la réunion. Le conseil financier met à plat les options et ce que chacune engage.',
  'evaluation': 'La valeur d’une entreprise ne sort pas d’une formule unique. Elle dépend de la rentabilité, des perspectives, des actifs et de ce qu’un acquéreur est prêt à payer ; plusieurs méthodes se croisent pour donner une fourchette argumentée.',
  'montage-financier': 'Un projet se discute mieux quand ses hypothèses sont écrites. Le modèle montre ce qui change quand une hypothèse bouge, avant de le présenter à un financeur.',
  'reporting': 'Un tableau de bord sert à décider. Il choisit peu d’indicateurs, les calcule toujours de la même façon et les rend lisibles par ceux qui dirigent.',
});

/** Une phrase par titre de la méthode, dans l'ordre (cinq titres). */
export const METHODE_TEXTES: string[] = [
  'Une conversation sur l’entreprise, vos objectifs et le calendrier que vous imaginez.',
  'Clarifier ce que vous voulez : céder, acheter ou ouvrir, à qui, à quel moment, et avec quelle suite pour l’entreprise.',
  'Réunir l’analyse, la valorisation et les documents dont un interlocuteur aura besoin pour se faire un avis.',
  'Aller chercher les bonnes personnes, les rencontrer et mener les discussions.',
  'Écrire ce qui a été convenu et aller jusqu’à la signature.',
].map(fr);

/** Accueil, « À côté de la levée » : une ligne par transaction voisine. */
export const VOISINES: Record<string, string> = t({
  'cession': 'Passer la main à un repreneur : préparer le dossier, le trouver, conclure.',
  'acquisition': 'Grandir en rachetant : viser juste, approcher la cible, financer.',
  'transmission-familiale': 'La génération suivante prend la suite : entreprise et famille avancent ensemble.',
});

/** Fiche levée de fonds : le même déroulé, dit du côté de la société. */
export const ETAPES_FICHE: Record<string, string> = t({
  'Business plan': 'Votre projet en chiffres : marché, moyens, besoin de financement.',
  'Évaluation': 'Une fourchette de valeur que vous pouvez défendre à la table.',
  'Dossier de présentation': 'La société racontée à quelqu’un qui ne la connaît pas encore.',
  'Recherche de fonds et de partenaires': 'Dresser la liste des interlocuteurs et choisir qui approcher.',
  'Roadshow': 'Les rencontres s’enchaînent, les questions aussi : le dossier y répond.',
  'Négociations': 'Montant, place de chacun, gouvernance : tout se discute avant de signer.',
  'Conventions': 'Les textes fixent les droits et les devoirs de chaque actionnaire.',
});
