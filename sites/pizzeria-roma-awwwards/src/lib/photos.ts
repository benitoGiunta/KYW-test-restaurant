// Photos du client (data/restaurants/pizzeria-roma/photos/), servies par astro:assets. Alt : le champ « sujet » de index.json.
import pizza from '../assets/photos/pizza.jpg';
import camionnettes from '../assets/photos/camionnettes.jpg';
import carpaccio from '../assets/photos/carpaccio.jpg';
import comptoir from '../assets/photos/comptoir.jpg';
import pates from '../assets/photos/pates.jpg';
import salle from '../assets/photos/salle.jpg';
import tagliere from '../assets/photos/tagliere.jpg';
import plat from '../assets/photos/plat.jpg';
import salleMosaique from '../assets/photos/salle-mosaique.jpg';

export const photos = {
  pizza: { src: pizza, alt: 'Pizza garnie posée sur un plan en granit, le flyer Roma en arrière-plan.' },
  camionnettes: { src: camionnettes, alt: 'Trois camionnettes blanches de livraison Roma alignées dans une rue.' },
  carpaccio: { src: carpaccio, alt: 'Assiette de carpaccio de bœuf, roquette et copeaux de parmesan, verres sur la table.' },
  comptoir: { src: comptoir, alt: 'Pizzas garnies alignées sur le plan de travail avant la cuisson.' },
  pates: { src: pates, alt: 'Assiette creuse de pâtes fraîches farcies, roquette, jambon cru et copeaux.' },
  salle: { src: salle, alt: 'Coin de salle : tables, chaises en cuir et cadres au mur.' },
  tagliere: { src: tagliere, alt: 'Planche en bois de charcuteries, fromage, légumes grillés et gressins.' },
  plat: { src: plat, alt: 'Plat de viande en sauce sur une assiette rectangulaire, avec des tagliatelles.' },
  salleMosaique: { src: salleMosaique, alt: 'Cinq vues de la salle : tables dressées, scooter décoratif, cadres au mur.' },
} as const;
export type CleePhoto = keyof typeof photos;
