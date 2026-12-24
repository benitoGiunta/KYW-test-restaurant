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

export const conditionBareme =
  `Lorsque l’enjeu est évaluable en argent : pourcentage dégressif qui peut s’appliquer aux sommes récupérées ou dont le paiement a été évité, avec un minimum au taux horaire convenu. Le taux horaire de base est de ${site.honoraires.taux_court}, majorable de 50 % au plus pour des prestations exceptionnelles. Frais, débours et TVA (21 %) en sus, selon la convention d’honoraires.`;
