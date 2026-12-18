// Photos du client (data/restaurants/eau-vive-profondeville/photos/), servies par astro:assets.
// Alt : ce que montre la photo (champ `sujet` de photos/index.json), sans nommer de plat ni de personne sans preuve.
// Écartées : chambres (08), Le Comptoir (37 à 40, autre établissement), photos de tourisme.
import facadeMoulin from '../assets/photos/facade-moulin.jpg';
import aerienneTerrasse from '../assets/photos/aerienne-terrasse.jpg';
import aerienneVallee from '../assets/photos/aerienne-vallee.jpg';
import batisseRiviere from '../assets/photos/batisse-riviere.jpg';
import cascade from '../assets/photos/cascade.jpg';
import terrasseVoile from '../assets/photos/terrasse-voile.jpg';
import veranda from '../assets/photos/veranda.jpg';
import banquette from '../assets/photos/banquette.jpg';
import caveVitree from '../assets/photos/cave-vitree.jpg';
import caveMurale from '../assets/photos/cave-murale.jpg';
import salonRond from '../assets/photos/salon-rond.jpg';
import tableDressee from '../assets/photos/table-dressee.jpg';
import tableLampe from '../assets/photos/table-lampe.jpg';
import tableHotes from '../assets/photos/table-hotes.jpg';
import cuisinierDressage from '../assets/photos/cuisinier-dressage.jpg';
import equipeNoirBlanc from '../assets/photos/equipe-noir-blanc.jpg';
import equipeJardin from '../assets/photos/equipe-jardin.jpg';
import saintJacques from '../assets/photos/saint-jacques.jpg';
import dressageMain from '../assets/photos/dressage-main.jpg';
import assietteVerte from '../assets/photos/assiette-verte.jpg';
import courgetteFleur from '../assets/photos/courgette-fleur.jpg';
import platVueDessus from '../assets/photos/plat-vue-dessus.jpg';
import dessertFleurs from '../assets/photos/dessert-fleurs.jpg';
import dessertChocolat from '../assets/photos/dessert-chocolat.jpg';
import viande from '../assets/photos/viande.jpg';
import dessertFraises from '../assets/photos/dessert-fraises.jpg';
import tourte from '../assets/photos/tourte.jpg';
import banquetteSoir from '../assets/photos/banquette-soir.jpg';
import salonVerre from '../assets/photos/salon-verre.jpg';

export const photos = {
  facadeMoulin: { src: facadeMoulin, alt: 'La façade blanche en pierre de l’ancien moulin, au bord de la route, avec sa véranda.' },
  aerienneTerrasse: { src: aerienneTerrasse, alt: 'Vue aérienne de la bâtisse, de la terrasse sous voile et de la rivière.' },
  aerienneVallee: { src: aerienneVallee, alt: 'Vue aérienne du restaurant dans la vallée boisée, entre la route et la rivière.' },
  batisseRiviere: { src: batisseRiviere, alt: 'La bâtisse en pierre au bord de la rivière, avec sa terrasse en bois.' },
  cascade: { src: cascade, alt: 'La petite chute d’eau de la rivière, dans le jardin.' },
  terrasseVoile: { src: terrasseVoile, alt: 'La terrasse dallée sous une voile tendue, tables dressées, verdure autour.' },
  veranda: { src: veranda, alt: 'La salle sous la véranda : plafond sombre, suspensions lumineuses, tables nappées de blanc.' },
  banquette: { src: banquette, alt: 'La salle et sa banquette arrondie, grandes photographies aux murs.' },
  caveVitree: { src: caveVitree, alt: 'La salle, sa cave à vin vitrée et le comptoir de service.' },
  caveMurale: { src: caveMurale, alt: 'La salle sombre, son mur de bouteilles et ses longues tables.' },
  salonRond: { src: salonRond, alt: 'Une table ronde dans le salon sombre, devant la cave à vin vitrée.' },
  tableDressee: { src: tableDressee, alt: 'Une table dressée : lampe cuivrée, verres et couverts sous une lumière rosée.' },
  tableLampe: { src: tableLampe, alt: 'Une table dressée vue de près, chemins de table rouges, lampe et couverts.' },
  tableHotes: { src: tableHotes, alt: 'Une table près de la cuisine, avec l’équipe au travail à l’arrière-plan.' },
  cuisinierDressage: { src: cuisinierDressage, alt: 'Un cuisinier dresse une assiette au passe.' },
  equipeNoirBlanc: { src: equipeNoirBlanc, alt: 'Portrait de groupe en noir et blanc de l’équipe, dans la salle.' },
  equipeJardin: { src: equipeJardin, alt: 'L’équipe au complet dans le jardin, bras levés.' },
  saintJacques: { src: saintJacques, alt: 'Une noix de Saint-Jacques sur une tuile dentelle, copeaux de truffe.' },
  dressageMain: { src: dressageMain, alt: 'Une main dresse une assiette vue du dessus, posée sur un fond noir qui ondule comme de l’eau.' },
  assietteVerte: { src: assietteVerte, alt: 'Une assiette creuse blanche à garniture verte, vue du dessus, sur un fond noir ridé comme de l’eau.' },
  courgetteFleur: { src: courgetteFleur, alt: 'Un plat sur assiette blanche : fleur de courgette et sauce verte.' },
  platVueDessus: { src: platVueDessus, alt: 'Un plat de cinq pièces aux herbes, vu du dessus, sur un fond noir ridé comme de l’eau.' },
  dessertFleurs: { src: dessertFleurs, alt: 'Un dessert aux pétales de fleurs, crème versée à la table.' },
  dessertChocolat: { src: dessertChocolat, alt: 'Un dessert au chocolat et fruits rouges sur une assiette blanche.' },
  viande: { src: viande, alt: 'Une pièce de viande en assiette sur fond blanc, vue du dessus.' },
  dessertFraises: { src: dessertFraises, alt: 'Un dessert aux fraises et tuile croustillante.' },
  tourte: { src: tourte, alt: 'Une tourte feuilletée sur une planche de bois.' },
  banquetteSoir: { src: banquetteSoir, alt: 'La salle en soirée : banquette, tables nappées, suspensions.' },
  salonVerre: { src: salonVerre, alt: 'Le salon : carafes en verre et tables dressées.' },
} as const;
export type CleePhoto = keyof typeof photos;
