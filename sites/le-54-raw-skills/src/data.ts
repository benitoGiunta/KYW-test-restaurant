// Toutes les données viennent de data/restaurants/le-54/donnees.json (aucune invention).
// Les champs contradictoires ou « à confirmer » sont omis ou dits en formule client (R14).
export const nom = 'Le 54';
export const adresse = { rue: 'Rue de Longeau', numero: '54', cp: '5100', commune: 'Dave', ville: 'Namur' };
export const adresseLigne = 'Rue de Longeau 54, 5100 Dave (Namur)';
export const geo = { lat: 50.4188668, lon: 4.8850885 };
export const tel = '081 58 04 40';
export const telHref = 'tel:+3281580440';
export const tel2 = '0496 35 10 75';
export const tel2Href = 'tel:+32496351075';
export const email = 'restaurantle54@gmail.com';
export const contactUrl = 'https://www.le54dave.be/contact';
export const reseaux = {
  instagram: 'https://www.instagram.com/le54dave/',
  facebook: 'https://www.facebook.com/Restaurant-LE-54--146193728765518/',
};
export const mapsUrl = `https://www.openstreetmap.org/?mlat=${geo.lat}&mlon=${geo.lon}#map=16/${geo.lat}/${geo.lon}`;

// Menus : le 2 services (Gault&Millau seul) est omis ; 4 services au prix du site du restaurant.
export const menus = [
  { nom: 'Menu 3 services', prix: '48 €' },
  { nom: 'Menu 4 services', prix: '65 €' },
];

export const services = [
  {
    nom: 'Fin tranchée de veau, sauce tonnato',
    description: 'Veau cuit en basse température, sauce tonnato, œufs de truite, câpres.',
    ou: 'Et/ou crevettes nobashi en raviole au curry et juste raidie, crème de dashi.',
    prix: null,
  },
  { nom: 'Bœuf wagyu A5', description: '100 g, sel au charbon.', ou: null, prix: 'supplément 40 €' },
  {
    nom: 'Cochon de lait ou zarzuela',
    description: 'Cochon de lait légèrement saumuré, garniture estivale, pimentos, pommes de terre confites à l’huile d’olive.',
    ou: 'Ou zarzuela à notre façon : poissons et coquillages selon arrivage, légumes du sud.',
    prix: null,
  },
  { nom: 'Plaisir sucré', description: null, ou: null, prix: null },
];

export const supplementsZarzuela = [
  { nom: 'Zarzuela Royale', detail: 'avec ½ homard, minimum 2 personnes', prix: '+ 25 €' },
  { nom: 'Zarzuela Impériale', detail: 'avec ½ langouste, minimum 2 personnes', prix: '+ 35 €' },
];

// Horaires : jours servis et services selon le site du restaurant (fermé mardi, mercredi et samedi midi).
// Le lundi est contradictoire : « appelez-nous ». Les heures de fin ne sont pas sûres : seules les dernières commandes.
export const jours = [
  { jour: 'Lundi', midi: null, soir: null, note: 'Appelez-nous' },
  { jour: 'Mardi', midi: false, soir: false, note: 'Fermé' },
  { jour: 'Mercredi', midi: false, soir: false, note: 'Fermé' },
  { jour: 'Jeudi', midi: true, soir: true, note: null },
  { jour: 'Vendredi', midi: true, soir: true, note: null },
  { jour: 'Samedi', midi: false, soir: true, note: 'Le soir' },
  { jour: 'Dimanche', midi: true, soir: true, note: null },
];
export const dernieresCommandes = 'Dernières commandes à 13 h le midi et à 20 h le soir';
export const horairesLigne = 'Fermé le mardi et le mercredi toute la journée, et le samedi midi · dernières commandes 13 h et 20 h';

export const avis = { note: '9,2/10', nombre: 251, site: 'resto.be' };
export const citations = [
  { texte: 'J’ai eu un accueil chaleureux, d’une gentillesse…', auteur: 'Virlet V., Trouve Ton Resto' },
  { texte: 'Chouette et joli restaurant. Les mets y sont bons et frais.', auteur: 'Ornella S., Trouve Ton Resto' },
  { texte: 'Nous avons déjà été trois fois dans ce restaurant et pas une seule fois nous avons été déçus…', auteur: 'Lorry K., Trouve Ton Resto' },
];

export const remarques = [
  'Coquilles Saint-Jacques, risotto aux algues et grenade',
  'Calamars au curry de Chiang Mai',
  'Chicons en plusieurs préparations',
  'Râble de lièvre, jus aux airelles',
];

export const parcours = [
  { titre: 'La reprise, en 2010', texte: 'Michel et Véronique Collignon reprennent l’établissement avec leur fils Jonathan et lui donnent une dimension plus gastronomique.' },
  { titre: 'L’école, à Namur', texte: 'Jonathan Collignon est diplômé de l’École hôtelière provinciale de Namur.' },
  { titre: 'Deux maisons', texte: 'Il passe par Le Vivier d’Oies, chez le chef Godelet, puis fait un stage chez le chef Pauly, au Coq aux Champs.' },
];

export const valeurs = [
  'Artisans et produits locaux',
  'Carte de saison, renouvelée souvent',
  'Allergies prises en compte si vous les signalez à la réservation',
];

export const pratique = [
  { t: 'Parking', v: 'Aisé, juste en face' },
  { t: 'Terrasse', v: 'Oui' },
  { t: 'Accès PMR', v: 'Oui' },
  { t: 'Chiens', v: 'Admis' },
  { t: 'Salle', v: '34 couverts' },
  { t: 'Paiement', v: 'Bancontact, Maestro, Visa, MasterCard, espèces' },
  { t: 'Jours fériés', v: 'Ouvert' },
];
