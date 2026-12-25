// d15 : textes dans la voix du gabarit. Les « issues » résument references[].resultat / intervention (noms repris tels
// quels, rien d'ajouté) ; un identifiant absent ici n'affiche aucune issue.
import { fr } from '../lib/fr';

export const lignes: Record<string, string> = {
  cession: fr('Trouver le repreneur et conduire la négociation.'),
  acquisition: fr('Cibler, valoriser, puis financer la reprise.'),
  'transmission-familiale': fr('Préparer la génération qui reprend.'),
  'levee-de-fonds': fr('Réunir des fonds et des partenaires.'),
  'conseil-financier-strategique': fr('Épauler la direction sur ses chiffres.'),
  evaluation: fr('Poser une valeur que l’on peut défendre.'),
  'montage-financier': fr('Mettre un projet en chiffres.'),
  reporting: fr('Voir clair, de période en période.'),
};

export const issues: Record<string, string> = {
  fidusud: fr('Thomas Decamps en prend la direction.'),
  yvelec: fr('Reprise par Benoît Fabry et Jan Van der Beke.'),
  synaco: fr('Reprise par Geoffroy Dieu et Raphaël Mirgaux.'),
  'entreprises-denis': fr('Jérémy Monciaux prend la suite.'),
  solidfog: fr('Unie au français Devea.'),
  'omega-group': fr('Petros Ioannou passe les rênes à Jérémy Busiau.'),
};

// Titres qui annoncent un nombre : constantes du dossier (à revoir si la liste change).
export const titres = {
  cas: fr('Cinq entreprises qui ont changé de mains'),
  temps: fr('Cinq temps, dans cet ordre'),
  associes: fr('Les trois associés'),
  familles: fr('Deux métiers, une même table'),
  // Révision 2 : à la place des formules du site (« Une équipe de professionnels expérimentés… », « nous verrons
  // ensemble… »), des phrases de fait.
  equipe: fr('Les associés du cabinet'),
  invitation: fr('Céder, reprendre ou ouvrir le capital : chaque dossier commence par un premier entretien.'),
  operations: fr('Ce qui s’est signé'),
};

// Passages des opérations (d15, révision 1) : qui passe la main, à qui, sous quelle forme. Noms et formes repris des
// textes de references[] (intervention, résultat, contexte), rien d'ajouté ; un identifiant absent n'a pas de passage.
export interface Passage { nature: string; de: string; lien: string; vers: string }
const p = (nature: string, de: string, lien: string, vers: string): Passage => ({ nature: fr(nature), de: fr(de), lien: fr(lien), vers: fr(vers) });
export const passages: Record<string, Passage> = {
  fidusud: p('Cession', 'La famille Legrain', 'cède Fidusud à', 'Thomas Decamps'),
  yvelec: p('Transmission', 'Yvelec', 'est reprise par', 'Benoît Fabry et Jan Van der Beke'),
  synaco: p('Cession', 'Pascale Azzam', 'cède Synaco à', 'Geoffroy Dieu et Raphaël Mirgaux'),
  'omega-group': p('Management buy-out', 'Petros Ioannou', 'transmet les rênes à', 'Jérémy Busiau'),
  'entreprises-denis': p('Cession', 'Fabrice Nibus', 'passe la main à', 'Jérémy Monciaux'),
  'r-medic': p('Ouverture du capital', 'Stéphane Richter et Éric Romain', 'accueillent', 'Stéphane Masson'),
  'si-hbel-stassart': p('Acquisition', 'Travaux Publics JM Stassart', 'rejoint', 'le Groupe SI-HBEL'),
  houppe: p('Augmentation de capital', 'La Brasserie Houppe', 'accueille', 'une dizaine d’investisseurs namurois'),
  solidfog: p('Rapprochement', 'Solidfog Technologies', 's’unit à', 'Devea, en France'),
};

// Fiches sans déroulé publié : ce que couvre la mission, découpé du résumé des données (aucun livrable ni durée
// ajoutés). L'évaluation se lit dans les déroulés des autres fiches (voir pages/expertises/[id].astro).
export const missions: Record<string, string[]> = {
  reporting: ['Concevoir et mettre en place un système de reporting financier', 'Construire les tableaux de bord de gestion', 'Préparer les reportings périodiques'].map(fr),
  'montage-financier': ['Le business plan', 'La modélisation de projets d’investissement', 'L’analyse d’opportunité et de faisabilité', 'Le dossier de financement ou de refinancement', 'Le dossier de levée de fonds ou de rachat d’entreprise'].map(fr),
  'conseil-financier-strategique': ['Aux côtés du conseil d’administration, du CEO et du CFO', 'Dans la gestion financière courante : reporting périodique, diagnostic spécifique', 'Dans les opérations de « haut de bilan » : partenariat, scission, acquisition, investissement, ouverture du capital, refinancement'].map(fr),
};
