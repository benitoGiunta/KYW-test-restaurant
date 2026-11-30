// Photos du client (data/restaurants/kolanta/photos). Alt tirés du champ `sujet` de photos/index.json, sans nom de plat non prouvé.
import salle1 from '../assets/photos/01-salle-tables-statue.jpg';
import salle2 from '../assets/photos/02-salle-banquette.jpg';
import salle3 from '../assets/photos/03-salle-baie-vitree.jpg';
import salle4 from '../assets/photos/04-salle-table-ronde.jpg';
import facade from '../assets/photos/05-facade-entree.jpg';
import panneaux from '../assets/photos/06-enseigne-centre-paramedical.jpg';
import enseigne from '../assets/photos/07-enseigne-ko-lanta.jpg';
import rouleaux from '../assets/photos/08-plat-rouleaux.jpg';
import curry from '../assets/photos/09-plat-curry-jaune.jpg';
import padthai from '../assets/photos/10-plat-pad-thai.jpg';
import riz from '../assets/photos/11-plat-riz-dessert.jpg';
import scampis from '../assets/photos/12-plat-scampis-legumes.jpg';
import potage from '../assets/photos/13-plat-potage.jpg';
import boeuf from '../assets/photos/14-plat-saute-boeuf.jpg';
import canard from '../assets/photos/15-plat-canard-orange.jpg';
import soupe from '../assets/photos/16-plat-soupe-rouge.jpg';

export const credit = 'Photos : Ko Lanta';
export const photos = {
  salle1: { src: salle1, alt: 'Salle du restaurant : tables en bois, fauteuils de cuir et statue thaïlandaise au fond' },
  salle2: { src: salle2, alt: 'Salle : rangée de tables le long de la banquette' },
  salle3: { src: salle3, alt: 'Salle et grande baie vitrée ouverte sur la verdure' },
  salle4: { src: salle4, alt: 'Table ronde près de la baie vitrée' },
  facade: { src: facade, alt: 'Entrée en pierre surmontée de l’enseigne Ko Lanta' },
  panneaux: { src: panneaux, alt: 'Panneaux de la rue : centre paramédical de Wépion, enseigne Ko Lanta et panneau de parking réservé aux membres du club nautique' },
  enseigne: { src: enseigne, alt: 'Enseigne Ko Lanta, restaurant thaïlandais Asian fusion, au-dessus du panneau du centre paramédical' },
  rouleaux: { src: rouleaux, alt: 'Rouleaux croustillants sur une assiette sombre' },
  curry: { src: curry, alt: 'Curry servi dans une assiette creuse' },
  padthai: { src: padthai, alt: 'Nouilles sautées aux crevettes, coriandre fraîche' },
  riz: { src: riz, alt: 'Plateau de riz et de fruits taillés en fleur' },
  scampis: { src: scampis, alt: 'Scampis sautés aux légumes et basilic' },
  potage: { src: potage, alt: 'Potage dans un bol sombre, coriandre' },
  boeuf: { src: boeuf, alt: 'Sauté de viande et de légumes sur une assiette bleue' },
  canard: { src: canard, alt: 'Canard et sauce à l’orange sur une assiette sombre' },
  soupe: { src: soupe, alt: 'Soupe rouge aux crevettes dans un bol, rondelle de citron vert' },
} as const;
export type CleePhoto = keyof typeof photos;
