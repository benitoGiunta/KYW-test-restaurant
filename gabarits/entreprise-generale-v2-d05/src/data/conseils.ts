// Textes génériques du métier pour les pages intérieures : réécriture d'exemples.json dans la voix « Ton sur ton »
// (aucun fait sur l'entreprise : pas de délai, de gratuité, de garantie ni de chiffre). Les notes de matière décrivent la
// matière elle-même, pas un chantier.
import type { Teinte } from './matieres';
import { fr } from '../lib/fr';

export interface Conseil { titre: string; texte: string }

/** Par type de réalisation (fiches) et par service (pages de service). */
const PAR_TYPE: Record<string, Conseil> = {
  extension: {
    titre: fr('Habiter pendant le chantier'),
    texte: fr('Peut-on rester chez soi pendant les travaux ? Cela dépend du chantier. Pour une annexe, la question se tranche en préparant le chantier, au moment de décider quand le mur existant sera ouvert.'),
  },
  renovation: {
    titre: fr('La TVA sur une rénovation'),
    texte: fr('Certains travaux de rénovation d’une habitation peuvent bénéficier d’un taux de TVA réduit. Les conditions se vérifient sur le site du SPF Finances, avant de signer le devis.'),
  },
  neuf: {
    titre: fr('Avant d’ouvrir le chantier'),
    texte: fr('Pour une construction, on passe en revue avec vous les démarches nécessaires, comme le permis quand il est requis. Chacun sait ce qui arrive, dans quel ordre et qui intervient.'),
  },
  interieur: {
    titre: fr('Le tour des pièces'),
    texte: fr('En fin de chantier, on fait avec vous le tour des pièces, une par une. Ce qui reste à reprendre est noté, puis traité avant que les travaux soient considérés comme terminés.'),
  },
};
const PAR_SERVICE: Record<string, string> = {
  'construction-neuve': 'neuf', renovation: 'renovation', extensions: 'extension',
  'toiture-facade': 'renovation', interieur: 'interieur', exterieur: 'demande',
};
const DEMANDE: Conseil = {
  titre: fr('Préparer votre demande'),
  texte: fr('Une demande de devis utile tient en peu de choses : les plans s’il y en a, quelques photos de l’existant et vos priorités. Plus elle est précise, plus le chiffrage poste par poste peut l’être.'),
};
export const conseilType = (type: string | null): Conseil | null => (type ? PAR_TYPE[type] ?? null : null);
export const conseilService = (id: string): Conseil | null => {
  const t = PAR_SERVICE[id];
  return t === 'demande' ? DEMANDE : t ? PAR_TYPE[t] ?? null : null;
};
export const conseilDemande = DEMANDE;

/** Ce que la matière demande, en une phrase (connaissance du métier, sans fait sur l'entreprise). */
export const NOTE_MATIERE: Record<Teinte, string> = {
  brique: fr('Une brique se choisit à côté des façades voisines : la teinte, le format et la couleur du joint changent tout l’aspect d’un mur.'),
  pierre: fr('La pierre bleue se pose en dalles, en marches, en appuis ou en bordures ; elle fonce sous la pluie et s’éclaircit en séchant.'),
  bois: fr('Un bois de façade grise avec le temps ; le sens des lames et la lame d’air derrière le bardage comptent autant que l’essence.'),
  carrelage: fr('Un carrelage se juge à ses joints, à ses coupes et à ses seuils : c’est aux angles et autour des évacuations que se lit la pose.'),
};

/** Pour la page de zone : ce que veut dire venir voir la maison. */
export const visiteSurPlace = fr('Pour chiffrer, on vient voir la maison : l’état des murs, l’accès pour les machines, ce qui se cache derrière un doublage. On écoute surtout ce que vous voulez changer.');
/** Pour la page Entreprise : la fin de chantier. */
export const finDeChantier = fr('Un chantier se termine par un tour des travaux avec vous. Ce qui reste à reprendre est noté et traité avant de tourner la page.');
