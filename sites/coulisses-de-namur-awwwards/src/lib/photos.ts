// Photos du client (data/restaurants/coulisses-de-namur/photos/), servies par astro:assets.
// Toutes mesurent moins de 760 px : elles ne sont jamais agrandies au-delà de leur taille native (voir DESIGN.md).
// Elles viennent probablement de l'ancien local de Namur : alt neutres, aucune légende de lieu précis.
import terrasseClients from '../assets/photos/terrasse-clients.jpg';
import terrasseParasols from '../assets/photos/terrasse-parasols.jpg';
import salleCubes from '../assets/photos/salle-cubes.jpg';
import barVueLarge from '../assets/photos/bar-vue-large.jpg';
import tableLampes from '../assets/photos/table-lampes.jpg';
import salleBanquettes from '../assets/photos/salle-banquettes.jpg';
import tableFenetre from '../assets/photos/table-fenetre.jpg';
import salleArdoise from '../assets/photos/salle-ardoise.jpg';
import comptoirMauve from '../assets/photos/comptoir-mauve.jpg';
import ardoiseNom from '../assets/photos/ardoise-nom.jpg';
import tableRouge from '../assets/photos/table-rouge.jpg';

export const photos = {
  terrasseClients: { src: terrasseClients, alt: 'Clients attablés en terrasse sous l’enseigne « Les Coulisses… More than a drink ».' },
  terrasseParasols: { src: terrasseParasols, alt: 'La terrasse sous les parasols Duvel, avec une ardoise posée sur le trottoir.' },
  salleCubes: { src: salleCubes, alt: 'La salle : murs blanc et rouge, tables dressées, cubes rouges et crème, tableaux au mur.' },
  barVueLarge: { src: barVueLarge, alt: 'Vue large du bar et de la salle, comptoir et tabourets au fond.' },
  tableLampes: { src: tableLampes, alt: 'Une table dressée près des stores en bois, deux lampes allumées et une orchidée.' },
  salleBanquettes: { src: salleBanquettes, alt: 'Coin de salle sous une lumière rouge : banquettes, tables dressées et un tableau.' },
  tableFenetre: { src: tableFenetre, alt: 'Table dressée devant la fenêtre aux stores bruns, lampes allumées.' },
  salleArdoise: { src: salleArdoise, alt: 'La salle éclairée de rouge, une ardoise au mur, verres sur les tables.' },
  comptoirMauve: { src: comptoirMauve, alt: 'La salle au mur mauve, tables en bois sombre et comptoir avec tabourets.' },
  ardoiseNom: { src: ardoiseNom, alt: 'Ardoise encadrée sur laquelle est écrit « Les Coulisses » à la craie.' },
  tableRouge: { src: tableRouge, alt: 'Une table carrée entourée de chaises rouges, une orchidée et un tableau au mur.' },
} as const;
export type CleePhoto = keyof typeof photos;
export const creditPhotos = 'photos : Les Coulisses';
