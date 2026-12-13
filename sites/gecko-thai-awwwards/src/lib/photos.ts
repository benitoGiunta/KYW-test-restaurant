// Photos du client (data/restaurants/gecko-thai/photos/, shooting d'août 2021). Alt : champ « sujet » de index.json.
import rouleaux from '../assets/photos/rouleaux.jpg';
import samosas from '../assets/photos/samosas.jpg';
import brochettes from '../assets/photos/brochettes.jpg';
import soupeNoire from '../assets/photos/soupe-noire.jpg';
import scampisBol from '../assets/photos/scampis-bol.jpg';
import soupeCoco from '../assets/photos/soupe-coco.jpg';
import sauteScampis from '../assets/photos/saute-scampis.jpg';
import curryBasilic from '../assets/photos/curry-basilic.jpg';
import sauteOeuf from '../assets/photos/saute-oeuf.jpg';
import raviolis from '../assets/photos/raviolis.jpg';
import equipeNamur from '../assets/photos/equipe-namur.jpg';
import equipeGrez from '../assets/photos/equipe-grez.jpg';

export const photos = {
  rouleaux: { src: rouleaux, alt: 'Rouleaux de printemps frits sur une assiette noire, sauce pimentée, table en bois' },
  samosas: { src: samosas, alt: 'Samosas et sauce douce-pimentée, garniture de carotte sculptée' },
  brochettes: { src: brochettes, alt: 'Brochettes de poulet sauce cacahuète, carotte sculptée' },
  soupeNoire: { src: soupeNoire, alt: 'Soupe thaïe épicée dans un bol noir, piment et coriandre' },
  scampisBol: { src: scampisBol, alt: 'Scampis et légumes en sauce dans un bol carré blanc' },
  soupeCoco: { src: soupeCoco, alt: 'Soupe au lait de coco dans un bol bleu et blanc' },
  sauteScampis: { src: sauteScampis, alt: 'Sauté de scampis et de légumes, carotte sculptée' },
  curryBasilic: { src: curryBasilic, alt: 'Curry au lait de coco, basilic thaï et piments rouges dans un bol noir' },
  sauteOeuf: { src: sauteOeuf, alt: 'Sauté haché au piment et au basilic, œuf sur le plat' },
  raviolis: { src: raviolis, alt: 'Raviolis dans un bouillon, bol en métal' },
  equipeNamur: { src: equipeNamur, alt: 'Trois femmes souriantes, l\'équipe de Namur, photo en sépia' },
  equipeGrez: { src: equipeGrez, alt: 'Deux portraits en cuisine en tenue Gecko, l\'équipe de Grez-Doiceau, photo en sépia' },
} as const;
export type CleePhoto = keyof typeof photos;
export const CREDIT = 'Photos : Gecko Thai Kitchen';
