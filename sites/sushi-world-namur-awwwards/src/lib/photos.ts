// Photos du client (data/restaurants/sushi-world-namur/photos/), servies par astro:assets. Alt : le champ `sujet` de index.json.
// Écartées : 03 (hero actuel, nom « pexels », licence à confirmer) et 07 (même doute).
import mainsRose from '../assets/photos/mains-rose.jpg';
import rollBaguettes from '../assets/photos/roll-baguettes.jpg';
import rollPiment from '../assets/photos/roll-piment.jpg';
import sushiCaviar from '../assets/photos/sushi-caviar.jpg';
import nigiri from '../assets/photos/nigiri.jpg';
import rollsSesame from '../assets/photos/rolls-sesame.jpg';
import tourSushi from '../assets/photos/tour-sushi.jpg';
import tourRiz from '../assets/photos/tour-riz.jpg';
import rollsNoir from '../assets/photos/rolls-noir.jpg';
import bao from '../assets/photos/bao.jpg';
import mochis from '../assets/photos/mochis.jpg';
import ramune from '../assets/photos/ramune.jpg';
import neon from '../assets/photos/neon.jpg';
import livreur from '../assets/photos/livreur.jpg';
import facade from '../assets/photos/facade.jpg';
import rollSauce from '../assets/photos/roll-sauce.jpg';
import makiFeuillage from '../assets/photos/maki-feuillage.jpg';

export const photos = {
  mainsRose: { src: mainsRose, alt: 'Des rolls sur une assiette en céramique, sur fond rose, une main tient des baguettes.' },
  rollBaguettes: { src: rollBaguettes, alt: 'Un roll tenu aux baguettes au-dessus d’une assiette, sur fond rose.' },
  rollPiment: { src: rollPiment, alt: 'Un roll garni de fils de piment sur une assiette, fond rose.' },
  sushiCaviar: { src: sushiCaviar, alt: 'Un sushi au saumon surmonté de caviar noir, sur une ardoise noire.' },
  nigiri: { src: nigiri, alt: 'Des nigiris au saumon alignés sur une planche, premier plan flou.' },
  rollsSesame: { src: rollsSesame, alt: 'Des rolls au sésame alignés sur une ardoise noire.' },
  tourSushi: { src: tourSushi, alt: 'Une tour de sushi sur un plateau en bois, devant du feuillage.' },
  tourRiz: { src: tourRiz, alt: 'Une tour de riz croustillant pincée aux baguettes, sur un plateau en bois.' },
  rollsNoir: { src: rollsNoir, alt: 'Des rolls sur un plateau en bois, une main les saisit aux baguettes sur fond noir.' },
  bao: { src: bao, alt: 'Un bao garni sur un plateau en bois.' },
  mochis: { src: mochis, alt: 'Des mochis colorés sur un plateau en bois, fond rose.' },
  ramune: { src: ramune, alt: 'Une bouteille de Ramune devant un néon rose.' },
  neon: { src: neon, alt: 'Un néon rose « Enjoy your meal ! » devant un mur végétal.' },
  livreur: { src: livreur, alt: 'Un livreur à vélo avec un sac isotherme rose, dans la rue.' },
  facade: { src: facade, alt: 'La façade rose du restaurant et sa terrasse de chaises roses.' },
  rollSauce: { src: rollSauce, alt: 'Un roll nappé de sauce sur une assiette blanche, devant du feuillage.' },
  makiFeuillage: { src: makiFeuillage, alt: 'Un maki tenu aux baguettes devant du feuillage.' },
} as const;
export type CleePhoto = keyof typeof photos;
