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
};

// Titres qui annoncent un nombre : constantes du dossier (à revoir si la liste change).
export const titres = {
  cas: fr('Cinq entreprises qui ont changé de mains'),
  temps: fr('Cinq temps, dans cet ordre'),
  associes: fr('Les trois associés'),
  familles: fr('Deux métiers, une même table'),
};
