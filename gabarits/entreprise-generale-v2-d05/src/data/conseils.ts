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
  // Jury final 3 : plus aucun engagement de visite, de démarches ni de réception (absents des données).
  renovation: {
    titre: fr('Ce qu’on trouve en ouvrant'),
    texte: fr('Sur une maison ancienne, ouvrir un mur, un plancher ou un doublage montre parfois autre chose que prévu : un linteau fatigué, une poutre à reprendre, un ancien conduit.'),
  },
};
const PAR_SERVICE: Record<string, string> = {
  'construction-neuve': 'neuf', renovation: 'renovation', extensions: 'extension',
  'toiture-facade': 'renovation', interieur: 'interieur', exterieur: 'demande',
};
const DEMANDE: Conseil = {
  titre: fr('Préparer votre demande'),
  texte: fr('Une demande de devis utile tient en peu de choses : les plans s’il y en a, quelques photos de l’existant et vos priorités. Plus elle est précise, plus le devis peut être clair et détaillé.'),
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
  bloc: fr('Un mur en blocs ne se voit plus une fois enduit ou parementé : tout se joue dans les fondations, le niveau de la dalle et l’aplomb des premiers rangs.'),
  carrelage: fr('Un carrelage se juge à ses joints, à ses coupes et à ses seuils : c’est aux angles et autour des évacuations que se lit la pose.'),
};

/** Jury final 3 : un gros plan et un texte propres à chaque service (plus de photo ni de note de matière partagées). */
export interface BlocService { photo: string; titre: string; texte: string; suite?: Conseil | null }
export const BLOC_SERVICE: Record<string, BlocService> = {
  'construction-neuve': { photo: 'photos/neuf-04.webp', titre: fr('La matière : brique'), texte: NOTE_MATIERE.brique },
  extensions: { photo: 'photos/annexe-06.webp', titre: fr('Le raccord à la maison'),
    texte: fr('Une annexe ou un garage s’appuie sur la maison existante : fondations au même niveau, ossature en blocs ou en bois, toit plat raccordé à la façade. C’est la jonction avec l’existant qui demande le plus de soin.'),
    suite: PAR_TYPE.extension },
  'toiture-facade': { photo: 'photos/recadrages/transformation-02.webp', titre: fr('Isoler, puis habiller'),
    texte: fr('Sur une façade, l’isolant se pose d’abord, puis le bardage bois ou Eternit vient le protéger ; sur une toiture plate, la membrane EPDM se joue aux relevés, aux rives et aux évacuations.') },
  renovation: { photo: 'photos/recadrages/transformation-04.webp', titre: fr('Ouvrir une baie'),
    texte: fr('Ouvrir un mur porteur demande de reprendre la charge avant de découper : étais, puis poutre ou linteau posé au-dessus de la future baie.'),
    suite: PAR_TYPE.renovation },
  interieur: { photo: 'photos/recadrages/transformation-05.webp', titre: fr('La matière : carrelage'), texte: NOTE_MATIERE.carrelage },
  exterieur: { photo: 'photos/exterieur-05.webp', titre: fr('La matière : pierre bleue'), texte: NOTE_MATIERE.pierre, suite: DEMANDE },
};
