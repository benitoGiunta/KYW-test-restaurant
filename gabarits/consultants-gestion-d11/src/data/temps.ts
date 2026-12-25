// Révision final2 : où chaque expertise s'inscrit dans les cinq temps de la méthode (0 Premier contact, 1 Réflexion,
// 2 Préparation, 3 Mise en œuvre, 4 Bouclage). Table vérifiée à la main : chaque phrase reprend les mots du `deroule`
// ou du `resume` des données (le sien ou celui d'une autre expertise qui le cite), rien d'autre.
import { fr } from '../lib/fr';
// Révision final3 : le premier contact (description de `methode[0]`) et le bouclage (`cabinet.approche` : « à vos côtés
// […] jusqu'à son bouclage (le « closing ») ») s'allument pour les quatre opérations ; les conventions restent dans la mise en œuvre.
const CONTACT = { k: 0, texte: 'un premier contact sans engagement, que le projet soit déjà bien avancé ou au début de la réflexion.' };
const BOUCLAGE = (op: string) => ({ k: 4, texte: `le cabinet reste à vos côtés jusqu’au bouclage (le « closing ») de ${op}.` });

export type Place = { k: number; texte: string };
export const PLACES: Record<string, Place[]> = {
  cession: [
    CONTACT,
    { k: 1, texte: 'réflexion stratégique sur la vente.' },
    { k: 2, texte: 'diagnostic pré-cession, valorisation, documents de présentation.' },
    { k: 3, texte: 'recherche d’acquéreurs, prise de contact, coordination du processus, négociations, conventions.' },
    BOUCLAGE('la cession'),
  ],
  acquisition: [
    CONTACT,
    { k: 2, texte: 'ciblage et profilage, identification de cibles, pré-évaluation.' },
    { k: 3, texte: 'prises de contacts, valorisation de la cible, financement, négociations, conventions.' },
    BOUCLAGE('l’acquisition'),
  ],
  'transmission-familiale': [
    CONTACT,
    { k: 2, texte: 'planning du cédant, planning du successeur, planning de l’entreprise.' },
    { k: 3, texte: 'médiation familiale, montage fiscal et financier, vente, donation ou succession.' },
    BOUCLAGE('la transmission'),
  ],
  'levee-de-fonds': [
    CONTACT,
    { k: 2, texte: 'business plan, évaluation, dossier de présentation.' },
    { k: 3, texte: 'recherche de fonds et de partenaires, roadshow, négociations, conventions.' },
    BOUCLAGE('la levée de fonds'),
  ],
  evaluation: [
    { k: 2, texte: 'la valorisation prépare une cession, l’évaluation une levée de fonds, la pré-évaluation une acquisition.' },
    { k: 3, texte: 'dans une acquisition, la cible est valorisée pendant les contacts et avant les négociations.' },
  ],
  'montage-financier': [
    { k: 2, texte: 'le business plan et le dossier de présentation d’une levée de fonds.' },
    { k: 3, texte: 'le financement d’une acquisition, le montage fiscal et financier d’une transmission familiale.' },
  ],
  'conseil-financier-strategique': [
    { k: 1, texte: 'support du Board, du CEO et du CFO avant une opération de haut de bilan : partenariat, scission, acquisition, investissement, ouverture du capital, refinancement.' },
  ],
  reporting: [],
};
/** Phrase quand aucun temps n'est concerné (le métier sert la gestion courante, hors opération). */
export const HORS: Record<string, string> = {
  reporting: fr('Le reporting financier sert la gestion courante, en dehors d’une opération : aucun des cinq temps ne le porte. C’est l’outil du conseil financier stratégique, qui assure aussi le « reporting périodique ».'),
};
export const places = (id: string | null): Place[] => (id && PLACES[id]) || [];
