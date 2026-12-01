// Contenu de Brasserie Entre Nous. Sources : data/restaurants/brasserie-entre-nous/{donnees.json,dossier.md} (site metro.rest, vignettes de carte).
// HYPOTHÈSES (voir RAPPORT.md) : horaires = ceux du site (Rankeat/Schlouk les contredisent) ; adresse = Rue des Carmes 83 (site, BCE) ;
// histoire/équipe/baseline inconnues : aucun texte inventé, l'équipe reste vide ; unique visuel = banque d'images (placeholder) ;
// aucune note ni avis affichés (donnée tierce non vérifiée).
import carte from './carte.json';

export const restaurant = {
  nom: 'Brasserie Entre Nous',
  court: 'Entre Nous',
  cuisine: 'Brasserie belge',
  url: 'https://kyw-test-restaurant.vercel.app/brasserie-entre-nous/awwwards/',
  rue: 'Rue des Carmes', numero: '83', cp: '5000', commune: 'Namur', pays: 'BE',
  telephone: '+32 81 22 16 31', telephoneHref: '+3281221631',
  email: 'brasserie.entrenous@outlook.fr',
  facebook: 'https://www.facebook.com/Brasserie-Entre-nous-1411828805747762/',
  instagram: 'https://www.instagram.com/brasserie_entre_nous/',
  reservationUrl: 'https://brasserieentrenous.metro.rest',
  geo: { lat: 50.4676719, lon: 4.8633518 },
  credit: 'Photo : visuel illustratif, banque d’images',
  description: 'Brasserie belge au 83 de la rue des Carmes, à Namur : tartares, coin du boucher, scampis, pâtes. Ouvert du lundi au samedi. Réservation au 081 22 16 31.',
} as const;

export const planUrl = 'https://www.google.com/maps/search/?api=1&query=Brasserie+Entre+Nous+Rue+des+Carmes+83+5000+Namur';

/** Horaires du site actuel. `ouvert`/`ferme` en HH:MM, null = fermé. */
export const horaires = [
  { jour: 'Lundi', ouvert: '09:00', ferme: '15:30', dow: 'Monday' },
  { jour: 'Mardi', ouvert: '09:00', ferme: '15:30', dow: 'Tuesday' },
  { jour: 'Mercredi', ouvert: '09:00', ferme: '15:30', dow: 'Wednesday' },
  { jour: 'Jeudi', ouvert: '09:00', ferme: '16:30', dow: 'Thursday' },
  { jour: 'Vendredi', ouvert: '09:00', ferme: '21:00', dow: 'Friday' },
  { jour: 'Samedi', ouvert: '09:00', ferme: '21:00', dow: 'Saturday' },
  { jour: 'Dimanche', ouvert: null, ferme: null, dow: 'Sunday' },
] as const;
export const heure = (x: string) => { const [a, b] = x.split(':'); return b === '00' ? `${+a} h` : `${+a} h ${b}`; };

export const services = ['Terrasse', 'Climatisation', 'Coin fumeurs', 'Plats à emporter', 'Événements privés', 'Animaux acceptés'];
export const paiements = ['Espèces', 'Sans contact', 'Carte de débit', 'Maestro', 'MasterCard', 'VISA', 'Ticket Restaurant'];
export const accompagnements = ['frites', 'croquettes', 'pommes au four', 'pâtes', 'gratin dauphinois'];

export const histoire = [
  'Entre Nous est une brasserie de Namur, au 83 de la rue des Carmes. On y entre dès 9 heures, du lundi au samedi, et le vendredi comme le samedi on y reste jusqu’à 21 heures.',
  'La carte tient en six chapitres : entrées, salades, plats de brasserie, coin du boucher, poissons, pâtes. Les viandes arrivent avec frites, croquettes, pommes au four, pâtes ou gratin dauphinois, et les sauces maison se commandent à part.',
  'Le nom dit le reste : une table où l’on parle bas, entre nous.',
];
export const equipe: { nom: string; role: string; placeholder?: boolean }[] = []; // inconnue : rien n'est inventé

export const specialites = [
  { titre: 'Tartares', texte: 'à l’italienne, Tartufatta, aux trois saveurs, à la française, ou à préparer soi-même', cat: 'les-plats-brasserie', mot: 'tartare' },
  { titre: 'Coin du boucher', texte: 'pavé de bœuf belge, entrecôte irlandaise, filet pur Forêt-Noire, brochettes et côtes d’agneau', cat: 'le-coin-du-boucher' },
  { titre: 'Scampis', texte: 'à l’ail, ou maison façon thaï, légèrement piquants, en entrée comme en plat', cat: 'les-entrees', mot: 'scampis' },
  { titre: 'Boulettes', texte: 'tomate, provençale, liégeoise, poivre vert ou champignons', cat: 'les-plats-brasserie', mot: 'boulettes' },
] as const;

export { carte };
type Plat = { nom: string; prix: number | null };
export const plats: (Plat & { categorie: string })[] = (carte as { categorie: string; plats: Plat[] }[]).flatMap((c) => c.plats.map((p) => ({ ...p, categorie: c.categorie })));
export const prixMin = (re: RegExp) => Math.min(...plats.filter((p) => re.test(p.nom) && p.prix).map((p) => p.prix as number));
export const nav = [
  { href: '/carte/', label: 'Carte', seg: '/carte' },
  { href: '/a-propos/', label: 'La maison', seg: '/a-propos' },
];
