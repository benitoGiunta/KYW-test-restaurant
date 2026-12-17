// Photos du client (data/restaurants/bord-o-wepion/photos/), crédit « photos : Bord’O ».
// Alt d’après le champ `sujet` de photos/index.json : aucun plat ni personne nommé sans preuve.
import facade from '../assets/photos/01-facade-terrasse.jpg';
import parasols from '../assets/photos/02-terrasse-parasols.jpg';
import vue from '../assets/photos/03-terrasse-vue-meuse.jpg';
import chateau from '../assets/photos/04-terrasse-chateau.jpg';
import olivier from '../assets/photos/05-salle-olivier.jpg';
import banquettes from '../assets/photos/07-salle-banquettes.jpg';
import ronde from '../assets/photos/08-table-ronde.jpg';
import soir from '../assets/photos/09-table-ambiance-soir.jpg';
import vitre from '../assets/photos/10-entree-vitre-bordo.jpg';
import eau from '../assets/photos/11-service-eau-verres.jpg';
import vin from '../assets/photos/12-verre-vin-blanc-meuse.jpg';
import service from '../assets/photos/13-plats-service-assiettes-bordo.jpg';
import riz from '../assets/photos/14-riz-crevettes.jpg';
import tartine from '../assets/photos/15-tartine-assiette.jpg';
import galettes from '../assets/photos/16-assiettes-service.jpg';
import apero from '../assets/photos/17-plateau-apero.jpg';
import sombre from '../assets/photos/18-plat-creme-sombre.jpg';
import fourchette from '../assets/photos/19-plat-fourchette.jpg';
import salade from '../assets/photos/20-salade-avocat.jpg';
import siphon from '../assets/photos/21-cuisine-siphon.jpg';
import rochers from '../assets/photos/24-paysage-meuse-rochers.jpg';

export const photos = {
  facade: { src: facade, alt: 'La façade vitrée de la brasserie et sa terrasse, côté quai.' },
  parasols: { src: parasols, alt: 'La terrasse couverte au bord de la Meuse, tables dressées sous un parasol.' },
  vue: { src: vue, alt: 'La terrasse vitrée, tables et chaises, avec la Meuse et les berges boisées derrière.' },
  chateau: { src: chateau, alt: 'La terrasse face à la Meuse et à une bâtisse sur l’autre rive.' },
  olivier: { src: olivier, alt: 'La salle lumineuse, un grand olivier en pot et des tables rondes.' },
  banquettes: { src: banquettes, alt: 'La salle, banquettes et tables dressées sous un éclairage tamisé.' },
  ronde: { src: ronde, alt: 'Une table ronde dressée devant les baies vitrées.' },
  soir: { src: soir, alt: 'Une table dressée en lumière chaude du soir, verres à pied.' },
  vitre: { src: vitre, alt: 'La porte vitrée à l’enseigne BORD’O gravée, entourée de plantes.' },
  eau: { src: eau, alt: 'De l’eau versée dans des verres, la verdure des berges en fond.' },
  vin: { src: vin, alt: 'Un verre de vin blanc tenu à la main, la Meuse floue derrière.' },
  service: { src: service, alt: 'Deux assiettes au liseré bordeaux portées au service, viande en sauce et légumes verts.' },
  riz: { src: riz, alt: 'Une assiette au liseré bordeaux : riz jaune, crevettes et herbes.' },
  tartine: { src: tartine, alt: 'Une assiette portée à la main : tartine garnie de viande crue et de micro-pousses.' },
  galettes: { src: galettes, alt: 'Deux assiettes : des galettes dorées au citron et un plat en sauce au fromage frais.' },
  apero: { src: apero, alt: 'Un plateau d’apéritif : œufs garnis, tartine de viande crue sur brioche, toasts de thon.' },
  sombre: { src: sombre, alt: 'Un plat allongé, viande sombre sur crème blanche et herbes, sur une table dressée.' },
  fourchette: { src: fourchette, alt: 'Le même plat, fourchette en main, la Meuse floue en arrière-plan.' },
  salade: { src: salade, alt: 'Une grande assiette de salade, avocat et poulet pané.' },
  siphon: { src: siphon, alt: 'En cuisine, un cuisinier dresse une assiette au siphon.' },
  rochers: { src: rochers, alt: 'La Meuse et ses rochers sous un ciel d’éclaircies.' },
} as const;
export type CleePhoto = keyof typeof photos;
