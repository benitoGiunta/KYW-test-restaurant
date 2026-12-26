// Voix de la direction (textes sans fait) : pour quels projets, par service.
import { fr } from '../lib/fr';
import exemples from './client/exemples.json';

/** Matière d'un exemple (exemples.json), passée par fr(). */
export const exemple = (id: string): string | null => {
  const x = (exemples as { id: string; matiere: string }[]).find((e) => e.id === id);
  return x ? fr(x.matiere) : null;
};

export const projets: Record<string, { titre: string; texte: string[] }> = {
  'construction-neuve': { titre: fr('Partir d’un terrain'), texte: [
    fr('Vous partez d’un terrain ou d’une dalle à couler : le chantier commence sous le niveau du sol, avec les évacuations et les fondations, avant le premier bloc.'),
    fr('Pour préparer l’échange, rassemblez vos plans s’ils existent, des photos du terrain et la liste de ce que vous voulez confier à l’entreprise.')] },
  extensions: { titre: fr('Une pièce ou un garage en plus'), texte: [
    fr('La cuisine est trop petite, la voiture dort dehors, il manque un bureau : une annexe répond à ce genre de manque sans quitter la maison.'),
    fr('Dites-nous à quoi servira le nouveau volume et par quel côté de la maison il doit s’ouvrir. Quelques photos de la façade concernée suffisent pour commencer.')] },
  renovation: { titre: fr('Redonner vie à l’existant'), texte: [
    fr('Une grange à habiter, un mur à ouvrir entre deux pièces, une maison ancienne à reprendre : les travaux partent de ce qui tient déjà debout, et le gardent quand il le mérite.'),
    fr('Indiquez les pièces concernées, ce que vous souhaitez garder et ce qui doit changer. Des photos des murs et des planchers aident à préparer l’échange.')] },
  'toiture-facade': { titre: fr('Au-dessus et autour de la maison'), texte: [
    fr('Un toit plat à refaire, une façade qui laisse passer le froid, un bardage à poser : ces travaux protègent tout le reste.'),
    fr('Précisez la partie concernée, sa surface approximative et les signes qui vous ont alerté : traces d’humidité, courant d’air, bardage abîmé. Une photo prise depuis le jardin et une depuis la rue sont utiles.')] },
  interieur: { titre: fr('Les pièces où l’on vit'), texte: [
    fr('Une salle de bain à refaire, des combles à rendre habitables, un sol à remplacer : l’aménagement intérieur transforme la maison de l’intérieur.'),
    fr('Décrivez la pièce telle qu’elle est et l’usage que vous voulez en faire. La hauteur sous le toit et l’emplacement des arrivées d’eau comptent beaucoup.')] },
  exterieur: { titre: fr('Du seuil au fond du jardin'), texte: [
    fr('Une terrasse pour la table, une allée qui reste propre, des marches à l’entrée : les abords finissent la maison et se voient chaque jour.'),
    fr('Indiquez la surface à couvrir, la pente du terrain et la matière qui vous plaît. Une photo large du jardin permet de situer les niveaux.')] },
};

// Fiches de réalisation : contexte (2 ou 3 phrases) et travaux réalisés, tirés seulement de realisations[].texte et des
// sujets d'actifs.json (aucune commune, année, surface ni durée : null dans les données).
export const fiches: Record<string, { contexte: string[]; travaux: string[] }> = {
  'annexe-bois-terrasse': { contexte: [
    fr('Une annexe à toit plat prolonge la maison vers le jardin.'),
    fr('Le volume est habillé de bardage bois et de panneaux gris ; ses baies coulissantes s’ouvrent sur une terrasse en grands carreaux clairs.')],
    travaux: [fr('Volume à toit plat ajouté à la maison'), fr('Bardage en bois et panneaux gris sur les façades'), fr('Baies coulissantes posées côté jardin'), fr('Terrasse dallée au pied des baies')] },
  'annexe-brique-foncee': { contexte: [
    fr('Une annexe en U s’accroche à la maison.'),
    fr('Les murs montent en blocs, un portique métallique reprend la grande ouverture, puis un parement en brique foncée referme le volume.'),
    fr('Le gros œuvre est terminé, les menuiseries restent à poser.')],
    travaux: [fr('Élévation des murs en blocs contre la maison'), fr('Portique métallique et étais pour la grande ouverture'), fr('Baie courbe réservée dans la maçonnerie'), fr('Parement en brique foncée sur tout le volume')] },
  'maison-brique-baie-cintree': { contexte: [
    fr('Une maison neuve en brique rouge-brun, dont la façade s’ouvre par une grande baie cintrée.'),
    fr('L’arche a été coffrée et armée sur place avant d’être maçonnée.'),
    fr('Les menuiseries sont posées, les abords restent à faire.')],
    travaux: [fr('Pignons montés en blocs, façades parementées en brique'), fr('Arche coffrée et armée pour la baie cintrée'), fr('Porte d’entrée double encadrée de pierre bleue'), fr('Baies en retrait sous un porte-à-faux, à l’arrière'), fr('Pignon percé d’une porte de garage sectionnelle')] },
  'batiment-en-pierre': { contexte: [
    fr('Une ancienne grange en pierre et en brique, reprise pour être habitée.'),
    fr('La façade reçoit son isolant avant d’être refermée par un parement en pierre ; le pignon s’ouvre sur un grand vitrage et un oculus.')],
    travaux: [fr('Isolation de la façade'), fr('Parement en pierre posé sur l’isolant'), fr('Pignon ouvert et vitré, oculus'), fr('Porte en bois à l’entrée')] },
  'abords-pierre-bleue': { contexte: [
    fr('Les abords d’une maison en moellons, repris de la rue jusqu’à la porte.'),
    fr('Pavage, marches et murets dessinent l’accès à l’entrée comme au garage.'),
    fr('Devant la porte en bois, le perron et le palier sont en pierre bleue ; le pavage du garage reprend la même pierre, côté rue un muret en blocs noirs tient les jardinières.')],
    travaux: [fr('Allée pavée côté rue, caniveau à grille'), fr('Muret en blocs noirs et jardinières'), fr('Perron, marches et palier en pierre bleue'), fr('Pavage en pierre bleue devant le garage')] },
  'salle-de-bain-sous-toiture': { contexte: [
    fr('Une salle de bain glissée sous la pente du toit, entre fenêtre de toit et poutres.'),
    fr('Le carrelage noir et une bande de mosaïque relient la douche à la baignoire ; un meuble vasque en chêne, suspendu, réchauffe la pièce.')],
    travaux: [fr('Douche carrelée de noir sur receveur blanc'), fr('Bande de mosaïque de la douche à la baignoire'), fr('Baignoire sous la pente, tablier carrelé'), fr('Meuble vasque suspendu et miroir'), fr('Fenêtre de toit et poutres gardées dans la pièce')] },
  'garage-et-piscine': { contexte: [
    fr('Un garage monté contre la maison, puis une piscine enterrée.'),
    fr('Le chantier part des fouilles et de la dalle, s’élève en blocs et en brique, et se termine par une plage en grands carreaux clairs.')],
    travaux: [fr('Terrassement et fouilles, implantation piquetée'), fr('Poutre de fondation coffrée et ferraillée'), fr('Dalle en béton avec attentes d’évacuation'), fr('Élévation du garage en blocs et brique'), fr('Plage de piscine et muret en pierre')] },
  'terrasses-et-allees': { contexte: [
    fr('Des terrasses et des allées pour vivre dehors, d’un jardin à l’autre.'),
    fr('Selon le terrain, la terrasse est en bois composite ou en grandes dalles ; un mur en gabions tient le niveau, les allées et les marches sont en pierre bleue.')],
    travaux: [fr('Terrasse en bois composite sur deux niveaux'), fr('Terrasse en grandes dalles grises, mur en gabions'), fr('Murets en pierre bleue dans un jardin en pente'), fr('Allées et marches en pierre bleue, caniveau à grille')] },
  'combles-amenages': { contexte: [
    fr('Un grenier devenu étage habitable.'),
    fr('Sous les fenêtres de toit, la poutre ancienne reste apparente ; les sous-pentes sont doublées puis enduites, le parquet est posé et le palier ouvre sur une salle de bain.'),
    fr('Une partie du chantier en est encore aux plaques non jointoyées et à la chape brute, avant les finitions.')],
    travaux: [fr('Sous-pentes en plaques de plâtre, puis enduites'), fr('Chape, puis parquet stratifié'), fr('Poutre ancienne laissée apparente'), fr('Palier ouvert sur une salle de bain à double vasque')] },
};

// « Bon à savoir » par service : matière d'exemples.json (jamais la visite, que le cahier exclut).
export const conseils: Record<string, string[]> = {
  // Révision 1 : chaque conseil n'apparaît que sur une page (le jury lisait les mêmes blocs d'une page à l'autre).
  'construction-neuve': ['preparation-chantier'],
  extensions: ['vivre-pendant-les-travaux'],
  renovation: ['tva-renovation'],
  'toiture-facade': ['fin-de-chantier'],
  interieur: ['preparer-sa-demande'],
  exterieur: [],
};
export const titresConseils: Record<string, string> = {
  'preparation-chantier': fr('Avant l’ouverture du chantier'),
  'fin-de-chantier': fr('À la fin des travaux'),
  'vivre-pendant-les-travaux': fr('Rester chez soi pendant les travaux ?'),
  'tva-renovation': fr('Avant de rénover'),
  'preparer-sa-demande': fr('Une demande utile'),
};
