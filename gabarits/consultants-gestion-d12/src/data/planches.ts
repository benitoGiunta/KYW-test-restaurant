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

/** Révision 1 · une ligne par étape des déroulés sans description (rang dans etapesDe, texte descriptif, sans fait). */
export const LIGNES_DEROULE: Record<string, string[]> = Object.fromEntries(Object.entries({
  'cession': [
    'Pourquoi vendre, à qui, quand : la décision se pose avant le dossier.',
    'Repérer ce qu’un acquéreur regardera en premier et ce qui peut encore se corriger.',
    'Une fourchette de valeur argumentée, à défendre face aux offres.',
    'Le dossier qui présente la société à un repreneur qui ne la connaît pas.',
    'Dresser la liste des repreneurs possibles, industriels ou financiers.',
    'Approcher les candidats retenus, dans la discrétion.',
    'Tenir le calendrier et coordonner tous les intervenants jusqu’au bout.',
    'Prix, garanties, calendrier de sortie du cédant : tout se discute avant de signer.',
    'Les actes fixent ce qui a été convenu, jusqu’au transfert des parts.',
  ],
  'acquisition': [
    'Écrire ce que vous cherchez : secteur, taille, région, rôle que vous voulez tenir.',
    'Lister les sociétés qui correspondent au profil.',
    'Une première idée de valeur, pour ne pas viser hors de portée.',
    'Approcher les dirigeants des cibles retenues.',
    'Une valeur argumentée de la cible, base de l’offre.',
    'Organiser l’achat de bout en bout : calendrier, conseils, banques.',
    'Réunir les fonds de l’achat : apport, crédit, partenaires.',
    'Prix, garanties, accompagnement du cédant : tout se discute avant de signer.',
    'Les actes de l’achat signés, la reprise peut commencer.',
  ],
  'transmission-familiale': [
    'Le calendrier du dirigeant qui se retire : quand, à quel rythme, avec quel rôle ensuite.',
    'Préparer celui ou celle qui reprend : formation, responsabilités, autorité.',
    'Ce que l’entreprise doit tenir pendant le passage de témoin.',
    'Faire parler la famille de l’entreprise, enfants repreneurs ou non.',
    'Choisir le montage : ce qu’il coûte, ce qu’il transmet, à qui.',
    'La transmission elle-même : vente, donation ou les deux combinées.',
  ],
}).map(([k, v]) => [k, v.map(fr)]));

/** Fiches sans déroulé : ce que couvre la mission, repris des sujets cités par le cabinet (résumé de la fiche). */
export const COUVRE: Record<string, { titre: string; texte: string }[]> = Object.fromEntries(Object.entries({
  'conseil-financier-strategique': [
    { titre: 'Reporting périodique', texte: 'Les chiffres de la gestion courante, présentés à la même date et de la même façon à chaque période.' },
    { titre: 'Diagnostic spécifique', texte: 'Un point précis de la situation financière examiné à part, quand une question se pose.' },
    { titre: 'Opérations de haut de bilan', texte: 'Partenariat, scission, acquisition, investissement, ouverture du capital, refinancement.' },
    { titre: 'Support du Board, du CEO et du CFO', texte: 'Les options chiffrées mises sur la table avant la décision.' },
  ],
  'evaluation': [
    { titre: 'Choisir les méthodes', texte: 'Celles qui conviennent à l’entreprise ou à la branche d’activités à valoriser.' },
    { titre: 'Rentabilité et perspectives', texte: 'Ce que l’entreprise gagne aujourd’hui et ce qu’elle peut gagner demain.' },
    { titre: 'Actifs', texte: 'Ce que l’entreprise possède, et ce que cela pèse dans la valeur.' },
    { titre: 'Une fourchette argumentée', texte: 'Plusieurs méthodes croisées, pour une valeur que l’on peut défendre.' },
  ],
  'montage-financier': [
    { titre: 'Business plan', texte: 'Le projet écrit en chiffres : marché, moyens, besoin de financement.' },
    { titre: 'Modélisation de projets d’investissement', texte: 'Le modèle montre ce qui change quand une hypothèse bouge.' },
    { titre: 'Analyse d’opportunité et de faisabilité', texte: 'Le projet tient-il, et à quelles conditions ?' },
    { titre: 'Dossier de financement', texte: '(Re)financement, levée de fonds ou rachat d’entreprise : le dossier présenté au financeur.' },
  ],
  'reporting': [
    { titre: 'Design du système de reporting', texte: 'Choisir peu d’indicateurs et la façon de les calculer, toujours la même.' },
    { titre: 'Implémentation', texte: 'Mettre le système en place dans les outils de la société.' },
    { titre: 'Tableaux de bord de gestion', texte: 'Des chiffres lisibles par ceux qui dirigent, pour décider.' },
    { titre: 'Reportings périodiques', texte: 'Préparer les rapports de chaque période, à la même date.' },
  ],
}).map(([k, v]) => [k, v.map((c) => ({ titre: fr(c.titre), texte: fr(c.texte) }))]));

/** Fiches sans déroulé : où la même compétence intervient dans les autres missions (étapes lues dans les déroulés). */
export const AILLEURS: Record<string, { id: string; etape: string }[]> = {
  'evaluation': [{ id: 'cession', etape: 'Valorisation' }, { id: 'acquisition', etape: 'Pré-évaluation, valorisation de la cible' }, { id: 'levee-de-fonds', etape: 'Évaluation' }],
  'montage-financier': [{ id: 'levee-de-fonds', etape: 'Business plan' }, { id: 'acquisition', etape: 'Financement' }, { id: 'transmission-familiale', etape: 'Montage fiscal et financier' }],
  'reporting': [{ id: 'conseil-financier-strategique', etape: 'Reporting périodique' }],
  'conseil-financier-strategique': [{ id: 'acquisition', etape: 'Acquisition' }, { id: 'levee-de-fonds', etape: 'Ouverture du capital' }, { id: 'reporting', etape: 'Reporting financier' }],
};

/** Légende lisible de la frise d'étapes : acte (phase) et rang dans l'acte, sinon rang dans le déroulé. */
export const legendeEtape = (etapes: EtapeDeroule[], i: number): string => {
  const s = etapes[i];
  if (!s.phase) return fr(`Étape ${i + 1} sur ${etapes.length}`);
  const acte = etapes.filter((y) => y.phase === s.phase);
  return fr(`${s.phase}, étape ${acte.indexOf(s) + 1} sur ${acte.length}`);
};
