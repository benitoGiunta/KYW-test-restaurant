// Données réelles : data/restaurants/casa-mia-vedrin/{donnees.json,dossier.md}. Rien d'inventé.
import carteData from './carte.json';

export const resto = {
  nom: 'Casa Mia',
  nomLong: 'Casa Mia à Vedrin',
  genre: 'Pizzeria',
  adresse: { rue: 'Rue de la Sitrée 1', cp: '5020', commune: 'Vedrin (Namur)' },
  telephone: '081 21 50 22',
  tel: '+3281215022',
  geo: { lat: 50.5031132, lon: 4.8730307 },
  facebook: 'https://www.facebook.com/1492433131067959',
  google: 'https://g.page/pizzeria-casa-mia-vedrin?share',
  laCarteFr: 'https://www.la-carte.be/fr/restaurants/belgique/namur/5020_vedrin/casa-mia/',
  laCarteNl: 'https://www.la-carte.be/nl/restaurants/belgie/namen/5020_vedrin/casa-mia/',
  paiements: ['Visa', 'MasterCard', 'Maestro', 'Bancontact'],
  suggestions: ['Plats végétariens', 'Plats enfants', 'Service traiteur', 'Parking public', 'Terrasse', 'Wifi'],
  carteDate: '10 octobre 2023',
};

// Heures constantes « 18 h 00 ». Jours dans l'ordre du dossier.
export const horaires = [
  { jour: 'Lundi', iso: 'Monday', plages: [] as string[][] },
  { jour: 'Mardi', iso: 'Tuesday', plages: [] },
  { jour: 'Mercredi', iso: 'Wednesday', plages: [['18:00', '22:00']] },
  { jour: 'Jeudi', iso: 'Thursday', plages: [['18:00', '22:00']] },
  { jour: 'Vendredi', iso: 'Friday', plages: [['12:00', '13:30'], ['18:00', '22:00']] },
  { jour: 'Samedi', iso: 'Saturday', plages: [['18:00', '22:00']] },
  { jour: 'Dimanche', iso: 'Sunday', plages: [['18:00', '22:00']] },
];

export const heure = (h: string) => h.replace(':', '\u00a0h\u00a0');
export const prix = (p: number) => (Number.isInteger(p) ? `${p}` : p.toFixed(2).replace('.', ',')) + '\u00a0€';
export const typo = (s: string | null) => (s ? s.replace(/'/g, '’') : '');

export type Plat = { nom: string; desc: string | null; prix: number };
export type Groupe = { titre: string | null; plats: Plat[] };
export type Section = { id: string; titre: string; note?: string; groupes: Groupe[] };
export const carte = carteData as Section[];

export const photos = {
  salle: { src: 'photos/01-salle.jpg', w: 800, h: 564, alt: 'La salle à manger : tables noires, murs rouges et gris, cuisine ouverte au fond' },
  vichy: { src: 'photos/11-salle-nappes-vichy.jpg', w: 580, h: 427, alt: 'Salle avec nappes à carreaux rouges et blancs, comptoir pizza au fond' },
  etageres: { src: 'photos/12-salle-etageres-vins.jpg', w: 620, h: 349, alt: 'Table dressée à carreaux rouges devant des étagères à bouteilles' },
};
export const assiettes = [
  { src: 'photos/04-pizza-sortie-four.jpg', w: 450, h: 393, alt: 'Pizza margherita sortant du four', legende: 'Une margherita sortant du four' },
  { src: 'photos/09-tagliatelles-scampis.jpg', w: 450, h: 600, alt: 'Tagliatelles aux scampis et roquette', legende: 'Tagliatelles aux scampis et roquette' },
  { src: 'photos/08-carpaccio.jpg', w: 600, h: 434, alt: 'Carpaccio de bœuf, roquette, parmesan, tomates cerises', legende: 'Carpaccio de bœuf, roquette, parmesan' },
  { src: 'photos/14-salade-burrata.jpg', w: 450, h: 600, alt: 'Salade de pâtes à la roquette, tomates et burrata', legende: 'Salade de pâtes, roquette et burrata' },
  { src: 'photos/03-pizza-jambon-artichauts.jpg', w: 287, h: 287, alt: 'Pizza au jambon et artichauts, base crème', legende: 'Pizza au jambon et artichauts' },
  { src: 'photos/13-dessert-piadina-chocolat.jpg', w: 450, h: 600, alt: 'Dessert sur pâte à pizza, chocolat, framboises, chantilly', legende: 'Dessert au chocolat et framboises' },
];
