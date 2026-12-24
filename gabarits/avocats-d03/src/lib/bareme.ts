// Barème proportionnel : les bornes sont lues dans les libellés publiés (« 6.501 à 50.000 € »), jamais recopiées.
// Aucun total, aucune méthode de calcul : on repère seulement la tranche où tombe un montant.
import { site } from '../data/site';

export interface Tranche { libelle: string; texte: string; taux: string; max: number | null; poids: number; couleur: string }

const couleurs = ['minium', 'rose', 'vert', 'ink', 'blanc'];
const nombres = (t: string) => (t.match(/\d[\d.]*/g) ?? []).map((n) => Number(n.replace(/\./g, '')));
const brut = site.honoraires.proportionnel.map(([libelle, taux]) => {
  const n = nombres(libelle);
  const ouvert = libelle.startsWith('plus');
  return { libelle, taux, max: ouvert ? null : n[n.length - 1], min: ouvert ? n[0] : n.length > 1 ? n[0] - 1 : 0 };
});
// Largeur de tranche ; la dernière, sans borne, prend par convention celle de la précédente.
const largeurs = brut.map((t) => (t.max === null ? 0 : t.max - t.min));
largeurs.forEach((l, i) => { if (!l) largeurs[i] = largeurs[i - 1]; });
const plus = Math.max(...largeurs);

export const tranches: Tranche[] = brut.map((t, i) => ({
  libelle: t.libelle,
  texte: t.libelle.replace(/(\d)\.(\d{3})/g, '$1\u00a0$2').replace(/ €/g, '\u00a0€'),
  taux: t.taux.replace(' %', '\u00a0%'),
  max: t.max,
  poids: Math.sqrt(largeurs[i] / plus),
  couleur: couleurs[i % couleurs.length],
}));

export const noteConventions =
  'Taille des disques : racine de la largeur de tranche. La première a une taille minimale, la dernière, sans borne, prend celle de la précédente.';
const h = site.honoraires;
const tauxBase = h.taux_horaire_indicatif?.split(' (')[0];
// Honoraire de résultat (C. jud. art. 446ter) : jamais seul ; conditions reprises du site du cabinet, page Honoraires.
export const noteCalcul =
  `Pour certaines affaires dont l’enjeu financier est évaluable en argent : un pourcentage dégressif des sommes récupérées ou dont le décaissement a été évité. La loi interdisant de lier les honoraires exclusivement au résultat, ce barème s’applique en complément, avec un minimum égal au montant calculé au taux horaire convenu${tauxBase ? ` (taux de base : ${tauxBase} de l’heure)` : ''}. TVA${h.tva ? ` de ${h.tva}` : ''} et frais administratifs en sus, selon la convention d’honoraires.`;
export const noteCourte =
  'Barème appliqué en complément d’honoraires dus quel que soit le résultat (minimum : le taux horaire convenu), pour les affaires dont l’enjeu est évaluable en argent.';
