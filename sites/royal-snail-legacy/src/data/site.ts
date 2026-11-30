// Données réelles du dossier (data/restaurants/royal-snail) ; rien d'inventé.
// Espaces insécables écrits en   ; apostrophes typographiques.
export const NB = ' ';
export const resto = {
  nom: 'The Royal Snail',
  table: 'La Table du Royal Snail',
  chef: 'Carl Gillain',
  adresse: { rue: 'Avenue de la Plante 23', cp: '5000', ville: 'Namur', pays: 'Belgique' },
  tel: '+32 81 57 00 23',
  telHref: 'tel:+3281570023',
  email: 'info@theroyalsnail.com',
  emailSeminaire: 'meet@theroyalsnail.com',
  facebook: 'https://www.facebook.com/theroyalsnail',
  instagram: 'https://www.instagram.com/theroyalsnail',
  live: 'https://theroyalsnail.com',
  reserverTable: 'https://theroyalsnail.com/la-table-du-royal-snail/',
  chambresResa: 'https://reservations.cubilis.eu/the-royal-snail-namen',
  emploi: 'https://theroyalsnail.com/jobs/',
  wellnessPdf: 'https://theroyalsnail.com/wp-content/uploads/2025/04/Royal-Snail-Wellness-Treatments-1-1.pdf',
  cavo: 'https://www.cavo.be/',
  wineandmore: 'https://www.wineandmore.be/',
  osm: 'https://www.openstreetmap.org/?mlat=50.4557666&mlon=4.8620807#map=18/50.4557666/4.8620807',
};

export const nav = [
  { href: 'nos-chambres/', label: 'Nos chambres' },
  { href: 'wellness/', label: 'Wellness' },
  { href: 'seminaire/', label: 'Séminaire' },
  { href: 'la-table-du-royal-snail/', label: 'La Table' },
  { href: 'contact/', label: 'Contact' },
];

const midi = '12' + NB + 'h' + NB + '00 à 14' + NB + 'h' + NB + '00';
const soir = '19' + NB + 'h' + NB + '00 à 21' + NB + 'h' + NB + '00';
// jour 0 = lundi. dimanche : « fermé (à confirmer) » dans le dossier (sources divergentes).
export const horaires = [
  { jour: 'Lundi', midi: null, soir },
  { jour: 'Mardi', midi: null, soir },
  { jour: 'Mercredi', midi, soir },
  { jour: 'Jeudi', midi, soir },
  { jour: 'Vendredi', midi, soir },
  { jour: 'Samedi', midi: null, soir },
  { jour: 'Dimanche', midi: null, soir: null, aConfirmer: true },
];

export const chambres = [
  { nom: 'Chambre single', m2: 15, prix: 120, note: 'Donne directement sur le jardin.' },
  { nom: 'Standard pool side', m2: 20, prix: 125, note: 'Pour deux adultes.' },
  { nom: 'Standard river side', m2: 18, prix: 125, note: 'Larges fenêtres.' },
  { nom: 'Deluxe river side', m2: 24, prix: 135, note: null },
  { nom: 'Deluxe pool side', m2: 22, prix: 165, note: null },
  { nom: 'Superior garden side', m2: 25, prix: 180, note: 'Côté jardin.' },
  { nom: 'Junior suite', m2: 34, prix: 215, note: null },
  { nom: 'Royal package', m2: 30, prix: 239, note: 'Une nuitée pour deux personnes en chambre deluxe, deux menus.' },
];
