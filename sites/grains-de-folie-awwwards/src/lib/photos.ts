// Photos du client (data/restaurants/grains-de-folie/photos/). Alt : ce que montre l'image (champ « sujet » de index.json).
import serveuse from '../assets/photos/01-serveuse-tablier-coupes.jpg';
import plateauVerrines from '../assets/photos/02-serveuse-plateau-verrines.jpg';
import bouchees from '../assets/photos/04-plateau-bouchees-cocktail.jpg';
import verrines from '../assets/photos/05-verrines-gaspacho.jpg';
import bar from '../assets/photos/06-bar-grains-de-folie.jpg';
import vapeur from '../assets/photos/08-cuisson-vapeur.jpg';
import miniBurgers from '../assets/photos/09-mini-burgers.jpg';
import fontaines from '../assets/photos/10-fontaines-boissons.jpg';
import huitres from '../assets/photos/11-huitres-planche.jpg';
import foodTruck from '../assets/photos/12-food-truck-sandwich.jpg';
import champagneTable from '../assets/photos/14-service-champagne-table.jpg';
import menuFleurs from '../assets/photos/16-menu-table-fleurs.jpg';
import buffetChaud from '../assets/photos/17-buffet-chaud-service.jpg';
import echoppe from '../assets/photos/19-buffet-carte-echoppe.jpg';
import plancha from '../assets/photos/21-plancha-burgers.jpg';
import salades from '../assets/photos/22-bols-salades.jpg';
import tableLongue from '../assets/photos/23-repas-table-longue.jpg';
import tablesSalle from '../assets/photos/24-tables-evenement-salle.jpg';
import verresLampe from '../assets/photos/25-verres-lampe-table.jpg';
import barman from '../assets/photos/26-barman-bar-evenement.jpg';
import terrasse from '../assets/photos/27-table-terrasse-guirlandes.jpg';
import etang from '../assets/photos/28-table-bord-etang.jpg';
import briques from '../assets/photos/29-salle-briques-table-ronde.jpg';
import serre from '../assets/photos/30-serre-table-dressee.jpg';
import portraitF from '../assets/photos/31-portrait-femme.jpg';
import portraitH from '../assets/photos/32-portrait-homme.jpg';

export const photos = {
  serveuse: { src: serveuse, alt: 'Une serveuse en tablier noir Grains de Folie tient deux coupes de champagne.' },
  plateauVerrines: { src: plateauVerrines, alt: 'Une serveuse en tablier noir présente un plateau de verrines garnies.' },
  bouchees: { src: bouchees, alt: 'Un plateau de bouchées passe de main en main pendant un cocktail.' },
  verrines: { src: verrines, alt: 'Des verrines garnies alignées sur un plateau, cuillères en place.' },
  bar: { src: bar, alt: 'Le bar noir au logo Grains de Folie, verres alignés sur le comptoir.' },
  vapeur: { src: vapeur, alt: 'Un bac de cuisson fume au-dessus d’une pile d’assiettes blanches.' },
  miniBurgers: { src: miniBurgers, alt: 'Un plateau de petits pains dorés, des mini-burgers.' },
  fontaines: { src: fontaines, alt: 'Des fontaines à boissons aux agrumes posées sur des caisses en bois, à côté d’un bouquet blanc.' },
  huitres: { src: huitres, alt: 'Des huîtres ouvertes sur une planche en bois.' },
  foodTruck: { src: foodTruck, alt: 'Un sandwich de falafels tendu depuis le comptoir d’un food truck.' },
  champagneTable: { src: champagneTable, alt: 'Du champagne versé dans une coupe, à table.' },
  menuFleurs: { src: menuFleurs, alt: 'Une table fleurie avec une carte de menu posée sur l’assiette.' },
  buffetChaud: { src: buffetChaud, alt: 'Des invités se servent à un buffet chaud, bacs et pinces à la main.' },
  echoppe: { src: echoppe, alt: 'Un buffet avec une carte intitulée « Échoppe belgo-belge », piles d’assiettes à côté.' },
  plancha: { src: plancha, alt: 'Des burgers qui cuisent sur une plancha ronde, une spatule à la main.' },
  salades: { src: salades, alt: 'Des bols de salades empilés, feuilles et légumes colorés.' },
  tableLongue: { src: tableLongue, alt: 'Un repas à longue table dans un décor de briques, les invités trinquent.' },
  tablesSalle: { src: tablesSalle, alt: 'De longues tables dressées pour un événement, dans une salle vitrée.' },
  verresLampe: { src: verresLampe, alt: 'Des verres et une lampe posés sur une table d’événement, lumières colorées au fond.' },
  barman: { src: barman, alt: 'Un barman prépare des boissons à un bar d’événement, des verres au premier plan.' },
  terrasse: { src: terrasse, alt: 'Une table dressée en terrasse sous des guirlandes lumineuses.' },
  etang: { src: etang, alt: 'Une table ronde dressée sur la pelouse, au bord d’un étang.' },
  briques: { src: briques, alt: 'Une salle en briques et une table ronde dressée, chaises métalliques noires.' },
  serre: { src: serre, alt: 'Une serre vitrée avec une table dressée, dans un lieu partenaire.' },
  portraitF: { src: portraitF, alt: 'Portrait en studio d’une membre de l’équipe, veste sombre, fond noir.' },
  portraitH: { src: portraitH, alt: 'Portrait en studio d’un membre de l’équipe, costume sombre, bras croisés.' },
} as const;
export type PhotoKey = keyof typeof photos;
