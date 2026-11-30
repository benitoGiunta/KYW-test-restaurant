// Photos du client (data/restaurants/cote-meuse/photos/). Alt : ce que montre la photo (champ « sujet » de index.json).
import terrassePont from '../assets/photos/terrasse-pont.jpg';
import vueMeuse from '../assets/photos/vue-meuse.jpg';
import parasols from '../assets/photos/parasols.jpg';
import terrasseClients from '../assets/photos/terrasse-clients.jpg';
import feux from '../assets/photos/feux.jpg';
import salle from '../assets/photos/salle.jpg';
import tableDressee from '../assets/photos/table-dressee.jpg';
import tableChampagne from '../assets/photos/table-champagne.jpg';
import sallePrivee from '../assets/photos/salle-privee.jpg';
import salleReunion from '../assets/photos/salle-reunion.jpg';
import cocktailPont from '../assets/photos/cocktail-pont.jpg';
import spritz from '../assets/photos/spritz.jpg';
import quai from '../assets/photos/quai.jpg';
import belriveQuai from '../assets/photos/belrive-quai.jpg';

export const photos = {
  terrassePont: { src: terrassePont, alt: 'Le pont supérieur du bateau, sous une toile tendue, avec ses tables hautes blanches au bord de la Meuse.' },
  vueMeuse: { src: vueMeuse, alt: 'Tables blanches du pont avec vue sur la Meuse et sur Namur.' },
  parasols: { src: parasols, alt: 'La terrasse sous les parasols, clients attablés, la passerelle de l’Enjambée au fond.' },
  terrasseClients: { src: terrasseClients, alt: 'Terrasse animée sous les parasols, avec la passerelle de l’Enjambée.' },
  feux: { src: feux, alt: 'Feux d’artifice au-dessus de la Meuse, Namur de nuit.' },
  salle: { src: salle, alt: 'La salle du restaurant, au pont intermédiaire : tables dressées et baies vitrées sur la Meuse.' },
  tableDressee: { src: tableDressee, alt: 'Table dressée avec verres et couverts sur la terrasse.' },
  tableChampagne: { src: tableChampagne, alt: 'Table ronde dressée avec un seau à champagne, dans la salle du bateau.' },
  sallePrivee: { src: sallePrivee, alt: 'Salle du pont inférieur, longue table dressée à la lumière de candélabres.' },
  salleReunion: { src: salleReunion, alt: 'Salle du pont inférieur avec sa longue table, capacité annoncée de 24 personnes.' },
  cocktailPont: { src: cocktailPont, alt: 'Un cocktail tenu face au pont de Jambes et à la Meuse.' },
  spritz: { src: spritz, alt: 'Deux cocktails sur une table de terrasse, la Meuse floue en arrière-plan.' },
  quai: { src: quai, alt: 'Le quai de la Meuse à Namur, bateaux amarrés devant la brique rouge de la ville.' },
  belriveQuai: { src: belriveQuai, alt: 'Le bateau BelRive à quai, devant la Citadelle.' },
} as const;
export type CleePhoto = keyof typeof photos;
