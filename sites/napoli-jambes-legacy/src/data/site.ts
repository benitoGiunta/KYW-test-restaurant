// Données réelles du dossier napoli-jambes (donnees.json, site-actuel/). Rien d'inventé : ce qui manque est absent.
export const resto = {
  nom: 'Pizzeria Napoli Jambes',
  court: 'Napoli Jambes',
  rue: 'Avenue du Bourgmestre Jean Materne 55',
  cp: '5100',
  ville: 'Jambes',
  tel: '081 30 45 51', // annuaires tiers (resto.be, Bizique), non affiché sur le site client : à confirmer
  telHref: 'tel:+3281304551',
  commander: 'https://www.pizzeria-napoli-jambes.be', // wiring conservé : commande en ligne Takeaway.com
  denomination: 'LE NAPOLI',
  tva: 'BE0627844772',
  geo: { lat: 50.4577516, lon: 4.8676053 },
  takeaway: { note: '4,5', nombre: '952' }, // site client /review, clients Takeaway.com ayant commandé
};

export const nav = [
  { id: 'carte', label: 'La carte', href: '#carte', home: true },
  { id: 'avis', label: 'Avis', href: 'review/' },
  { id: 'contact', label: 'Contact', href: 'contact/' },
  { id: 'mentions', label: 'Mentions légales', href: 'colofon/' },
];

// Horaires du site client (page /contact). Deux services par jour. Les sources tierces divergent : à confirmer.
export const horaires: { jour: string; services: string[] }[] = [
  { jour: 'Lundi', services: ['11:30 à 13:45', '17:45 à 21:45'] },
  { jour: 'Mardi', services: ['11:00 à 13:45', '17:45 à 21:45'] },
  { jour: 'Mercredi', services: ['11:00 à 13:45', '17:45 à 21:45'] },
  { jour: 'Jeudi', services: ['11:00 à 13:45', '17:45 à 21:45'] },
  { jour: 'Vendredi', services: ['11:00 à 13:45', '17:45 à 23:30'] },
  { jour: 'Samedi', services: ['17:45 à 23:30'] },
  { jour: 'Dimanche', services: ['17:45 à 21:45'] },
];

// Avis repris mot pour mot du site d'origine (/review), avec prénom et date.
export const avis = [
  { nom: 'poupart', date: '26 nov. 2026', texte: 'toujour aussi bon jamais déçu' },
  { nom: 'Léonie', date: '26 nov. 2026', texte: 'Parfait !' },
  { nom: 'Rita', date: '21 nov. 2026', texte: 'Merci beaucoup , ça été livré très vite ! Très gentil !' },
  { nom: 'Moubarik', date: '16 nov. 2026', texte: 'Nickel comme d’habitude. Livraison au top et toujours chaud!! A recommander++++' },
  { nom: 'Lucas', date: '16 nov. 2026', texte: 'super livreur pizza rapide belle voiture' },
  { nom: 'Sabina', date: '16 nov. 2026', texte: 'Très déçue. Les pâtes carbonara baignaient dans une sauce qui ressemblait à de la crème fraîche, très écœurante, avec quelques morceaux de viande. Sur la pizza, l’œuf était dur alors que la description indiquait un œuf au plat.' },
  { nom: 'Ablay', date: '14 nov. 2026', texte: 'Livreur attentionné, pâtes très bonne.' },
];

export const photos = {
  four: {
    src: 'photos/four-pierre.webp', w: 1600, h: 1067,
    alt: 'Une pizza enfournée à la pelle dans un four en pierre', placeholder: true,
    credit: { nom: 'Øyvind Holmstad', url: 'https://commons.wikimedia.org/wiki/File:Pizza_baker_woman_stone_oven_2.jpg', licence: 'CC BY-SA 4.0, Wikimedia Commons' },
  },
  hero: { src: 'photos/takeaway-generique-1100.webp', w: 1100, h: 734, alt: 'Pizzas napolitaines vues du dessus', placeholder: true },
};
