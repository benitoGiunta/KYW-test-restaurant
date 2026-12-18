// Photos de la carte en ligne de l'enseigne (data/restaurants/sabai-sabai/photos/, fond ardoise, studio).
// Crédit : « Photos : Thaï Café ». Alt d'après le champ `sujet` de photos/index.json ; aucune photo de la salle ni de la façade.
import padthai from '../assets/photos/01-pad-thai.webp';
import tomkha from '../assets/photos/02-tom-kha-kai-l.webp';
import satay from '../assets/photos/03-kai-satay.webp';
import jasmin from '../assets/photos/04-kanom-jasmin.webp';
import mango from '../assets/photos/05-mango-spring-rolls.webp';
import panang from '../assets/photos/06-panang.webp';
import basil from '../assets/photos/07-thai-basil-smash.webp';
import quatuor from '../assets/photos/08-quatuor-du-chef.webp';
import masaman from '../assets/photos/09-masaman.webp';
import seeyu from '../assets/photos/10-pad-see-yu.webp';
import dimsum from '../assets/photos/11-assortiment-dim-sum.webp';
import luammit from '../assets/photos/12-luam-mit.webp';
import kiowan from '../assets/photos/13-kio-wan.webp';
import souffle from '../assets/photos/14-souffl-mango-coco.webp';
import popia from '../assets/photos/15-popia-koong.webp';
import tomyam from '../assets/photos/16-tom-yam-koong-l.webp';
import kangkaree from '../assets/photos/17-kang-karee.webp';
import maithai from '../assets/photos/18-mai-thai.webp';

export const photos = {
  'pad-thai': { src: padthai, alt: 'Pad Thai : nouilles sautées sur une assiette noire, quartier de citron vert et cacahuètes concassées.' },
  'tom-kha': { src: tomkha, alt: 'Tom Kha Kai : soupe crémeuse à la noix de coco dans un bol noir, avec un bol de riz.' },
  satay: { src: satay, alt: 'Kai Satay : brochettes de poulet grillé, sauce cacahuète et salade.' },
  jasmin: { src: jasmin, alt: 'Kanom Jasmin : part de tarte tiède au jasmin et boule de glace coco.' },
  mango: { src: mango, alt: 'Mango Spring Rolls : rouleaux dorés et croustillants sur une assiette ardoise.' },
  panang: { src: panang, alt: 'Panang : curry orange dans un bol noir, avec un bol de riz.' },
  basil: { src: basil, alt: 'Thai Basil Smash : cocktail vert dans un verre, une feuille de basilic sur le bord.' },
  quatuor: { src: quatuor, alt: 'Quatuor du Chef : quatre dim sum alignés sur une assiette longue noire.' },
  masaman: { src: masaman, alt: 'Masaman : curry jaune aux légumes et cacahuètes, avec un bol de riz.' },
  seeyu: { src: seeyu, alt: 'Pad See Yu : nouilles larges sautées, salade de carottes et feuilles de laitue.' },
  dimsum: { src: dimsum, alt: 'Assortiment de dim sum dans un panier vapeur en bambou, trois sauces à côté.' },
  luammit: { src: luammit, alt: 'Luam Mit : grand plateau d’entrées croustillantes, nems, brochettes et feuilles de bananier.' },
  kiowan: { src: kiowan, alt: 'Kio Wan : curry vert aux légumes dans un bol noir, avec un bol de riz.' },
  souffle: { src: souffle, alt: 'Soufflé Mango Coco : dessert rond nappé de coulis de mangue, une feuille de menthe au sommet.' },
  popia: { src: popia, alt: 'Popia Koong : croustillants de crevettes et sauce jaune sur une assiette noire.' },
  tomyam: { src: tomyam, alt: 'Tom Yam Koong : soupe rouge aux crevettes et champignons, avec un bol de riz.' },
  kangkaree: { src: kangkaree, alt: 'Kang Karee : curry jaune aux légumes et brocoli, avec un bol de riz.' },
  maithai: { src: maithai, alt: 'Mai Thai : cocktail rouge givré dans un verre.' },
} as const;
export type CleePhoto = keyof typeof photos;
