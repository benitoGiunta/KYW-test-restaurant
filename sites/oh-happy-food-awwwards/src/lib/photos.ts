// Photos du client (data/restaurants/oh-happy-food/photos/), converties en webp 1600 px. Credit : « photos : Oh Happy Food ».
// Alt d'apres le champ `sujet` de photos/index.json. Non utilisees : 00 (logo), 07 (illustration), 17 a 19 (logos de tiers), 20 (portrait non confirme), 21 (enfant identifiable).
import tartinesBanane from '../assets/photos/01-bandeau-tartines-banane.webp';
import ustensiles from '../assets/photos/02-ustensiles-atelier.webp';
import tajine from '../assets/photos/03-tajine-vegetarien.webp';
import samoussas from '../assets/photos/04-samoussas.webp';
import soupe from '../assets/photos/05-soupe-coco.webp';
import rouleaux from '../assets/photos/06-rouleaux-printemps.webp';
import cakePop from '../assets/photos/08-cake-pop.webp';
import enfants from '../assets/photos/09-atelier-enfants-cake-pops.webp';
import galette from '../assets/photos/10-galette-coeur.webp';
import muffins from '../assets/photos/11-mini-muffins.webp';
import croissants from '../assets/photos/12-croissants-apero.webp';
import cakePopsChoco from '../assets/photos/13-cake-pops-chocolat.webp';
import saladeComposee from '../assets/photos/14-salade-composee.webp';
import muesli from '../assets/photos/15-bol-muesli-kiwi.webp';
import saladePenne from '../assets/photos/16-salade-penne.webp';
import pancakes from '../assets/photos/22-pancakes-bocal.webp';
import muffinsChoco from '../assets/photos/23-muffins-chocolat-bocal.webp';
import tartinesEtoile from '../assets/photos/24-tartines-etoile.webp';
import toastsAnimaux from '../assets/photos/25-toasts-animaux.webp';
import biscuits from '../assets/photos/26-biscuits.webp';
import rochers from '../assets/photos/27-rochers-chocolat.webp';
import biscuitsCoeur from '../assets/photos/28-biscuits-coeur.webp';
import assiette from '../assets/photos/30-assiette-legumes-varies.webp';

export const credit = 'Photos : Oh Happy Food';
export const photos = {
  assiette: { src: assiette, alt: 'Une assiette ronde de légumes, de fruits et de graines disposés en cercle, entourée de petits bols, sur un fond brun.' },
  tartinesBanane: { src: tartinesBanane, alt: 'Des tartines à la banane sur une assiette fleurie.' },
  ustensiles: { src: ustensiles, alt: 'Fouets, verres et couverts sur une table d’atelier.' },
  tajine: { src: tajine, alt: 'Un tajine végétarien aux boulettes, dans son plat de cuisson.' },
  samoussas: { src: samoussas, alt: 'Des samoussas dorés sur une assiette.' },
  soupe: { src: soupe, alt: 'Des verrines de soupe au lait de coco.' },
  rouleaux: { src: rouleaux, alt: 'Des rouleaux de printemps alignés sur une ardoise.' },
  cakePop: { src: cakePop, alt: 'Un cake pop au chocolat tenu à la main au-dessus d’une assiette bleue.' },
  enfants: { src: enfants, alt: 'Les mains d’enfants préparant des cake pops autour d’une table.' },
  galette: { src: galette, alt: 'Une galette en forme de cœur.' },
  muffins: { src: muffins, alt: 'Des mini-muffins aux pépites sur une grille.' },
  croissants: { src: croissants, alt: 'Des croissants apéritifs à côté d’une fiche recette dessinée à la main.' },
  cakePopsChoco: { src: cakePopsChoco, alt: 'Des cake pops au chocolat plantés dans un support.' },
  saladeComposee: { src: saladeComposee, alt: 'Une salade composée sur une table dressée.' },
  muesli: { src: muesli, alt: 'Un bol de muesli avec kiwi et pomme.' },
  saladePenne: { src: saladePenne, alt: 'Une salade de pennes aux épinards et aux artichauts.' },
  pancakes: { src: pancakes, alt: 'Des pancakes empilés dans un bocal, sur une nappe vichy.' },
  muffinsChoco: { src: muffinsChoco, alt: 'Des muffins au chocolat dans un bocal en verre.' },
  tartinesEtoile: { src: tartinesEtoile, alt: 'Des tartines à la banane, l’une découpée en étoile.' },
  toastsAnimaux: { src: toastsAnimaux, alt: 'Des toasts découpés en forme d’animaux sur une assiette fleurie.' },
  biscuits: { src: biscuits, alt: 'Des cookies et des biscuits en forme d’animaux sur deux assiettes.' },
  rochers: { src: rochers, alt: 'Des rochers au chocolat dans un bocal.' },
  biscuitsCoeur: { src: biscuitsCoeur, alt: 'Des biscuits complets en forme de cœur sur une assiette bleue.' },
} as const;
export type CleePhoto = keyof typeof photos;
