// Photos du client (data/restaurants/terrasses-du-prince/photos/), crédit « photos : Les Terrasses du Prince ».
// Alt d'après le champ `sujet` de photos/index.json. Non utilisées : logos (00-*), 10 (doublon de salle).
import salleLongue from '../assets/photos/01-salle-longue.webp';
import banquettes from '../assets/photos/02-salle-banquettes.webp';
import fenetre from '../assets/photos/03-salle-fenetre.webp';
import cave from '../assets/photos/04-cave-vins.webp';
import pates from '../assets/photos/05-plat-pates-vin.webp';
import dressage from '../assets/photos/06-cuisine-dressage.webp';
import service from '../assets/photos/07-service-salle.webp';
import cocktail from '../assets/photos/08-cocktail-nachos.webp';
import fleurs from '../assets/photos/09-table-fleurs-jaune.webp';
import ouverture from '../assets/photos/11-gembloux-2.webp';
import fetes from '../assets/photos/12-fetes-39.webp';

export const photos = {
  salleLongue: { src: salleLongue, alt: 'La salle vue dans sa longueur : papier peint floral sombre, tables en bois et plafond lumineux.' },
  banquettes: { src: banquettes, alt: 'Le côté fenêtre de la salle, banquettes et chaises en velours devant des tables dressées.' },
  fenetre: { src: fenetre, alt: 'Un coin de salle près d’une fenêtre, avec une banquette en velours.' },
  cave: { src: cave, alt: 'Un casier de bouteilles de vin couchées sur des rails en acier.' },
  pates: { src: pates, alt: 'Un plat de pâtes à la burrata sur une table en bois, pendant qu’on sert un verre de vin rouge.' },
  dressage: { src: dressage, alt: 'Un cuisinier dresse des assiettes sur le passe de la cuisine.' },
  service: { src: service, alt: 'Un membre de l’équipe souriant en salle, une tablette à la main.' },
  cocktail: { src: cocktail, alt: 'Un cocktail orangé et une assiette de nachos sur une table en bois.' },
  fleurs: { src: fleurs, alt: 'Une table dressée devant le papier peint à fleurs, avec des chaises jaunes.' },
  ouverture: { src: ouverture, alt: 'La salle vue à travers une ouverture, sous une lumière chaude, devant le papier peint floral.' },
  fetes: { src: fetes, alt: 'Trois assiettes sur une table en bois : pâtes à la burrata, tartare et viande grillée.' },
} as const;
export type CleePhoto = keyof typeof photos;
