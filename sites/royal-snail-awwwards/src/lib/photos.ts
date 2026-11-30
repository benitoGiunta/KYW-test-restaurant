// Photos du client (data/restaurants/royal-snail/photos/). Crédit : « Photos : The Royal Snail ».
// Alt d'après le champ `sujet` de photos/index.json. Non utilisées : 07 à 11 (chambres, wellness, séminaire), 00 (logo 222 px).
import terrasse from '../assets/photos/01-terrasse-piscine.jpg';
import bar from '../assets/photos/02-bar.jpg';
import table from '../assets/photos/03-table-salle.jpg';
import verres from '../assets/photos/04-verres-table.jpg';
import cuisine from '../assets/photos/05-cuisine-equipe.jpg';
import facade from '../assets/photos/06-facade-piscine.jpg';
import mur from '../assets/photos/12-mur-vegetal.jpg';

export const photos = {
  terrasse: { src: terrasse, alt: 'La terrasse en bois, ses tables rondes et son escalier blanc, la piscine à l’arrière-plan.' },
  bar: { src: bar, alt: 'Le bar éclairé, ses tabourets noirs et les bouteilles alignées en fond.' },
  table: { src: table, alt: 'Une longue table dressée, vue à travers une ouverture ronde, devant des murs végétaux.' },
  verres: { src: verres, alt: 'Des verres et une assiette posés sur une table sombre.' },
  cuisine: { src: cuisine, alt: 'Deux personnes en tenue de cuisine devant une trancheuse, vues par une ouverture ronde.' },
  facade: { src: facade, alt: 'La façade blanche de l’hôtel vue d’en haut, avec la piscine et la terrasse.' },
  mur: { src: mur, alt: 'Un mur de pierre sombre éclairé par des bougies, autour d’un bassin.' },
} as const;
export type CleePhoto = keyof typeof photos;
