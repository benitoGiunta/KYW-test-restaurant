// Photos du client (data/restaurants/brasserie-francois/photos/), servies par astro:assets. Crédit : « photos : Brasserie François ».
// Alt d'après le champ `sujet` de photos/index.json : aucun plat ni personne nommé sans preuve.
import dessert from '../assets/photos/01-desserts-assiette.jpg';
import poisson from '../assets/photos/02-poisson-tomates.jpg';
import gambas from '../assets/photos/03-gambas.jpg';
import passe from '../assets/photos/04-cuisine-passe.jpg';
import boeuf from '../assets/photos/05-viande-boeuf.jpg';
import moules from '../assets/photos/06-moules-casseroles.jpg';
import table from '../assets/photos/07-table-assiette-saumon.jpg';
import dressage from '../assets/photos/08-dressage-saumon.jpg';
import salle from '../assets/photos/09-salle-receptions.jpg';
import terrasse from '../assets/photos/10-terrasse.jpg';

export const photos = {
  dessert: { src: dessert, alt: 'Une assiette de desserts : verrine, bille de fruits rouges et financier.' },
  poisson: { src: poisson, alt: 'Un filet de poisson à la peau dorée, tomates anciennes et mâche, vus du dessus.' },
  gambas: { src: gambas, alt: 'Des gambas sur une assiette sombre, vues du dessus.' },
  passe: { src: passe, alt: 'Au passe de la cuisine, un plat en feuilleté, un cuisinier derrière.' },
  boeuf: { src: boeuf, alt: 'Deux pièces de bœuf crues posées sur une plaque noire.' },
  moules: { src: moules, alt: 'Des casseroles de moules alignées, vues du dessus.' },
  table: { src: table, alt: 'Une assiette de saumon mariné dressée sur une table de la salle, banquette en cuir, verres et poivrier.' },
  dressage: { src: dressage, alt: 'Une main dresse une assiette de saumon mariné avec une pince, brin d’aneth à la main.' },
  salle: { src: salle, alt: 'La salle de l’étage : plafond haut et peint, dorures, parquet, chaises rouges alignées.' },
  terrasse: { src: terrasse, alt: 'La terrasse : tables en bois, parasols, haies et un mur de pierre.' },
} as const;
export type CleePhoto = keyof typeof photos;
