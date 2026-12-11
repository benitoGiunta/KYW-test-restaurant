// Photos du client (data/restaurants/atelier-terroirs/photos/). Alt : ce que montre l'image (champ « sujet » de index.json).
import bar from '../assets/photos/01-bar-salle.jpg';
import terrasse from '../assets/photos/02-terrasse.jpg';
import table from '../assets/photos/03-table-dressee.jpg';
import planche from '../assets/photos/04-planche-aperitive.jpg';
import cocktail from '../assets/photos/05-cocktail.jpg';
import cafe from '../assets/photos/06-cafe.jpg';
import salleU from '../assets/photos/07-salle-reunion-u.jpg';
import salleGrande from '../assets/photos/09-salle-reunion-grande.jpg';
import barquettes from '../assets/photos/10-plats-emporter-barquettes.jpg';
import frigo from '../assets/photos/12-plats-emporter-frigo.jpg';
import alsace from '../assets/photos/13-vin-alsace.jpg';
import bordeaux from '../assets/photos/14-vin-bordeaux.jpg';
import mascChef from '../assets/photos/17-mascotte-chef.png';
import mascVin from '../assets/photos/18-mascotte-vin.png';
import mascCafe from '../assets/photos/19-mascotte-cafe.png';

export const photos = {
  bar: { src: bar, alt: 'Le comptoir du bar : carrelage vert, tireuses, suspensions et tabourets rose brique.' },
  terrasse: { src: terrasse, alt: 'La terrasse : une table dressée sous le parasol, un moulin à poivre posé dessus.' },
  table: { src: table, alt: 'Une table dressée sur une banquette rose : assiette, verres, un moulin à poivre noir et un petit sel blanc.' },
  planche: { src: planche, alt: 'Une planche en bois de feuilletés et de salade, avec un jus d’orange et une bière.' },
  cocktail: { src: cocktail, alt: 'Un cocktail à la tranche d’orange séchée, posé sur une table en chêne.' },
  cafe: { src: cafe, alt: 'Un expresso vu du dessus, sur une soucoupe blanche.' },
  salleU: { src: salleU, alt: 'Une salle de réunion avec des tables en U et un écran.' },
  salleGrande: { src: salleGrande, alt: 'La grande salle de réunion : tables en U et chaises noires.' },
  barquettes: { src: barquettes, alt: 'Des barquettes de plats à emporter fermées par l’étiquette de l’Atelier.' },
  frigo: { src: frigo, alt: 'Le frigo du comptoir rempli de barquettes de plats à emporter.' },
  alsace: { src: alsace, alt: 'Des bouteilles de riesling d’Alsace couchées dans leur caisse en bois.' },
  bordeaux: { src: bordeaux, alt: 'Une bouteille de Château La Prise et un verre à vin dans la pénombre.' },
  mascChef: { src: mascChef, alt: 'La mascotte de l’Atelier, un moulin à poivre en toque et tablier, une spatule à la main.' },
  mascVin: { src: mascVin, alt: 'La mascotte de l’Atelier, un moulin à poivre qui verse un verre de vin rouge.' },
  mascCafe: { src: mascCafe, alt: 'La mascotte de l’Atelier, un moulin à poivre en nœud papillon, avec une tasse de café et un croissant.' },
} as const;
