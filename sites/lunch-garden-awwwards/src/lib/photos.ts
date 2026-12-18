// Photos de la marque (data/restaurants/lunch-garden/photos/, CDN Sanity du site lunchgarden.be), aucune ne vient du restaurant de Jambes.
// Alt : ce que montre la photo (champ « sujet » de index.json, vérifié à l'œil).
import salle from '../assets/photos/salle.jpg';
import boulettes from '../assets/photos/boulettes.jpg';
import volauvent from '../assets/photos/volauvent.jpg';
import moules from '../assets/photos/moules.jpg';
import steak from '../assets/photos/steak.jpg';
import scampi from '../assets/photos/scampi.jpg';
import mousse from '../assets/photos/mousse.jpg';
import buffet from '../assets/photos/buffet.jpg';
import cuisine from '../assets/photos/cuisine.jpg';
import kids from '../assets/photos/kids.jpg';
import famille from '../assets/photos/famille.jpg';
import couple from '../assets/photos/couple.jpg';
import ronde from '../assets/photos/ronde.jpg';
import pannenkoek from '../assets/photos/pannenkoek.jpg';
import lunchies from '../assets/photos/lunchies.jpg';
import cafe from '../assets/photos/cafe.jpg';
import etudiante from '../assets/photos/etudiante.jpg';
import amis from '../assets/photos/amis.jpg';
import salade from '../assets/photos/salade.jpg';
import saumon from '../assets/photos/saumon.jpg';
import stoverij from '../assets/photos/stoverij.jpg';

export const credit = 'photos : Lunch Garden';
export const photos = {
  salle: { src: salle, alt: 'La salle d’un restaurant Lunch Garden, pleine de monde sous des ballons verts.' },
  boulettes: { src: boulettes, alt: 'Assiette de boulettes sauce tomate et de frites, sur une table en bois clair.' },
  volauvent: { src: volauvent, alt: 'Assiette garnie sur une table en bois, avec une croustade et des croquettes (légende à confirmer).' },
  moules: { src: moules, alt: 'Casserole de moules et frites.' },
  steak: { src: steak, alt: 'Steak, frites et salade dans une assiette, sur une table en bois clair.' },
  scampi: { src: scampi, alt: 'Plat de scampis en sauce, avec une portion de riz (légende à confirmer).' },
  mousse: { src: mousse, alt: 'Une mousse au chocolat en verrine et une salade, sur une table en bois.' },
  buffet: { src: buffet, alt: 'Un membre de l’équipe Lunch Garden dispose des pâtisseries au buffet des desserts.' },
  cuisine: { src: cuisine, alt: 'Cuisine ouverte : une cuisinière tend une assiette au comptoir chaud.' },
  kids: { src: kids, alt: 'Deux enfants attablés devant leur menu, l’un tient une frite.' },
  famille: { src: famille, alt: 'Une mère et ses deux filles à table, les plats posés devant elles.' },
  couple: { src: couple, alt: 'Un couple devant une casserole de moules et une bière, en salle.' },
  ronde: { src: ronde, alt: 'Table ronde vue du dessus, couverte de plats partagés par un groupe.' },
  pannenkoek: { src: pannenkoek, alt: 'Une petite fille roule sa pannenkoek.' },
  lunchies: { src: lunchies, alt: 'Les mascottes Lunchies, personnages colorés, sur fond noir.' },
  cafe: { src: cafe, alt: 'Café, pâtisserie et carte client sur un plateau.' },
  etudiante: { src: etudiante, alt: 'Une étudiante en casque travaille à sa table devant un plateau et un dessert.' },
  amis: { src: amis, alt: 'Des amis rient autour d’une table.' },
  salade: { src: salade, alt: 'Grande assiette de salade, sur une table en bois clair.' },
  saumon: { src: saumon, alt: 'Pavé de saumon et purée dans une assiette.' },
  stoverij: { src: stoverij, alt: 'Plat mijoté de viande avec chicon et maïs, dans une assiette (légende à confirmer).' },
} as const;
export type CleePhoto = keyof typeof photos;
