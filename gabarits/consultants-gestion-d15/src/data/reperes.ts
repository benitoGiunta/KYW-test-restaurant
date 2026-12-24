// d15 : un repère rédigé par fiche, d'après exemples.json (texte générique du métier, sans fait ni chiffre).
import { fr } from '../lib/fr';

const r = (titre: string, texte: string) => ({ titre: fr(titre), texte: fr(texte) });

export const reperes: Record<string, { titre: string; texte: string }> = {
  cession: r('Quand s’y prendre', 'Une vente se prépare longtemps avant la signature. L’organisation, la place que tient le dirigeant et la clarté des comptes pèsent sur l’intérêt des repreneurs : plus la réflexion démarre tôt, plus il reste de marge pour corriger ce qui peut l’être.'),
  acquisition: r('Savoir ce que l’on cherche', 'Reprendre commence par une définition : le secteur, la taille, la région, le rôle que vous voulez tenir. Les cibles viennent ensuite, puis l’examen de celles qui correspondent, avant toute offre.'),
  'transmission-familiale': r('L’entreprise et la famille', 'Transmettre à un enfant touche à la fois l’entreprise, le patrimoine et les liens. Il faut préparer le successeur, organiser le retrait du cédant et choisir un montage adapté : vente, donation ou les deux combinées.'),
  'levee-de-fonds': r('Avant de frapper aux portes', 'Un investisseur veut comprendre le projet, l’équipe et les chiffres. Un dossier préparé limite les surprises en cours de négociation et laisse au dirigeant le temps de continuer à diriger.'),
  'conseil-financier-strategique': r('Ce qu’il y a sur la table', 'Un partenariat, une scission, un refinancement se décident avec des chiffres qui tiennent. Clarifiez d’abord ce que vous voulez, à quel moment, et ce que vous en attendez pour vous et pour l’entreprise.'),
  evaluation: r('Ce que vaut une entreprise', 'Aucune formule unique ne donne la réponse : la valeur dépend de la rentabilité, des perspectives, des actifs et de ce qu’un acquéreur accepte de payer. Plusieurs méthodes se croisent pour aboutir à une fourchette argumentée, base de la négociation.'),
  'montage-financier': r('Le projet mis en chiffres', 'Un modèle sert à discuter : il montre ce qui change quand une hypothèse bouge, et aide à présenter le projet à ceux qui le financeront.'),
  reporting: r('Lire ses propres chiffres', 'Un bon tableau de bord répond à la question que la direction se pose ce mois-ci, sans obliger à tout recalculer. Il se construit à partir des décisions à prendre, puis des données disponibles.'),
};
