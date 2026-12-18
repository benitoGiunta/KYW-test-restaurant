// Photos du client (data/restaurants/le-darville/photos/). Crédit : « Photos : Le D’Arville ».
// Alt d'après le champ `sujet` de photos/index.json ; rien de plus.
import facade from '../assets/photos/01-facade.jpg';
import salle from '../assets/photos/02-salle.jpg';
import salleBleue from '../assets/photos/03-salle-bleue.jpg';
import assietteNoire from '../assets/photos/04-plat-assiette-noire.jpg';
import dressage from '../assets/photos/05-plat-dressage.jpg';
import dessert from '../assets/photos/06-dessert-chocolat.jpg';
import entree from '../assets/photos/07-plat-entree.jpg';
import poele from '../assets/photos/08-cuisine-poele.jpg';
import etang from '../assets/photos/09-terrasse-etang.jpg';
import voileRouge from '../assets/photos/10-terrasse-voile-rouge.jpg';
import jardin from '../assets/photos/11-terrasse-jardin.jpg';
import tables from '../assets/photos/13-terrasse-tables.jpg';
import detail from '../assets/photos/14-table-terrasse-detail.jpg';
import brique from '../assets/photos/15-table-brique.jpg';
import chef from '../assets/photos/16-chef-facade.jpg';
import barabas from '../assets/photos/18-barabas-facade.jpg';
import piscine from '../assets/photos/19-barabas-piscine.jpg';
import suite from '../assets/photos/20-barabas-suite.jpg';
import petitDej from '../assets/photos/22-barabas-salle-petit-dej.jpg';

export const photos = {
  facade: { src: facade, alt: 'La façade de la ferme du 19e siècle couverte de vigne vierge, rue d’Arville.' },
  salle: { src: salle, alt: 'La salle du restaurant : tables dressées, décor contemporain en bois et en couleurs.' },
  salleBleue: { src: salleBleue, alt: 'La salle, avec un bandeau bleu ondulé et un mur de bois, tables dressées.' },
  assietteNoire: { src: assietteNoire, alt: 'Une assiette noire dressée vue du dessus, ornée de fleurs comestibles.' },
  dressage: { src: dressage, alt: 'Le dressage d’un plat, la sauce versée à la cuillère.' },
  dessert: { src: dessert, alt: 'Un dessert au chocolat sur une bûche de bois, avec des fraises et des couverts dorés.' },
  entree: { src: entree, alt: 'Deux petites préparations, un velouté et une bouchée, sur une planche de bois.' },
  poele: { src: poele, alt: 'Un plat en cours de finition dans une poêle noire, le geste du cuisinier.' },
  etang: { src: etang, alt: 'La terrasse au bord du point d’eau, la ferme en arrière-plan.' },
  voileRouge: { src: voileRouge, alt: 'La terrasse dallée sous un voile d’ombrage rouge, le jardin autour.' },
  jardin: { src: jardin, alt: 'La terrasse, le jardin et une sculpture de pierre.' },
  tables: { src: tables, alt: 'Des tables dressées sur la terrasse, côté point d’eau.' },
  detail: { src: detail, alt: 'Détail d’une table en terrasse : verres, huile et moulin à poivre.' },
  brique: { src: brique, alt: 'Une table dressée devant un mur de briques et un tableau.' },
  chef: { src: chef, alt: 'Le chef Olivier Bourguignon devant l’entrée, sous l’enseigne du D’Arville.' },
  barabas: { src: barabas, alt: 'La façade blanche de la Villa Barabas, rue de Barabas.' },
  piscine: { src: piscine, alt: 'La piscine de la Villa Barabas, avec sa cascade.' },
  suite: { src: suite, alt: 'Une chambre de la Villa Barabas : poutres apparentes, tête de lit rouge.' },
  petitDej: { src: petitDej, alt: 'La grande table en bois et la cuisine ouverte de la Villa Barabas.' },
} as const;
export type CleePhoto = keyof typeof photos;
