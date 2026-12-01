// Données réelles : data/restaurants/la-toque-noire/ (donnees.json, dossier.md). Rien d’inventé ici.
export const site = {
  nom: 'La Toque Noire Ristorante',
  court: 'La Toque Noire',
  description: 'Restaurant italien à Namur (Temploux) : pâtes fraîches, tagliata, gambas et vins d’Italie. Réservation par téléphone, commande en ligne.',
  adresse: ['Chaussée de Nivelles 338', '5020 Namur (Temploux)'],
  tel: '081 30 87 05',
  telHref: 'tel:+3281308705',
  commander: 'https://www.latoquenoireristorantenamur.be/',
  facebook: 'https://www.facebook.com/latoquenoireristorante/',
  legal: [
    { nom: 'Mentions légales', url: 'https://www.latoquenoireristorantenamur.be/colofon' },
    { nom: 'Cookies', url: 'https://www.latoquenoireristorantenamur.be/cookiestatement' },
    { nom: 'Confidentialité', url: 'https://www.latoquenoireristorantenamur.be/privacystatement' },
    { nom: 'Conditions', url: 'https://www.latoquenoireristorantenamur.be/terms' },
  ],
  // Horaires des annuaires (Restaurant Guru, Wanderlog). Le site Takeaway indique 18 h 30 à 22 h 00 du lundi au samedi : midi à confirmer.
  horaires: [
    { jour: 'Lundi', h: ['12 h 00 à 14 h 30', '18 h 30 à 22 h 00'], midiAConfirmer: true },
    { jour: 'Mardi', h: ['12 h 00 à 14 h 30', '18 h 30 à 22 h 00'], midiAConfirmer: true },
    { jour: 'Mercredi', h: ['12 h 00 à 14 h 30', '18 h 30 à 22 h 00'], midiAConfirmer: true },
    { jour: 'Jeudi', h: ['12 h 00 à 14 h 30', '18 h 30 à 22 h 00'], midiAConfirmer: true },
    { jour: 'Vendredi', h: ['12 h 00 à 14 h 30', '18 h 30 à 22 h 00'], midiAConfirmer: true },
    { jour: 'Samedi', h: ['18 h 30 à 22 h 00'] },
    { jour: 'Dimanche', h: [], ferme: true },
  ],
  // Extraits d’avis repris mot pour mot avec leur attribution (à vérifier avec le client).
  avis: [
    { texte: 'Un vrai restaurant sur Takeaway. Loin des fastfoods, une bonne cuisine italienne bien préparée. Je recommande, on s’est régalé', source: 'Benoît, Takeaway.com', date: '9 novembre 2025' },
    { texte: 'Excellent, aussi bien le repas que la livraison! Merci encore pour votre gentillesse.', source: 'Alexandra, Takeaway.com', date: '5 novembre 2025' },
    { texte: 'tagliata di manzo parmesan DÉLICIEUX', source: 'Angélique, Takeaway.com', date: '11 décembre 2025' },
    { texte: 'très bon, frais et délais de livraison respecté', source: 'Pauline, Takeaway.com', date: '28 décembre 2025' },
    { texte: 'Absolument délicieux.', source: 'Valentine D., Google via Restaurant Guru', date: null },
    { texte: 'Really nice restaurant we found by accident. Pasta’s were great!', source: 'Tuur S., Google via Wanderlog', date: '16 juin 2026', lang: 'en' },
  ],
  notes: { google: '4,3 sur 5, 297 avis', tripadvisor: '4,1 sur 5, 54 avis', takeaway: '5 étoiles, 54 avis' },
  photos: [
    { f: 'salle-1920.webp', w: 1920, h: 1280, alt: 'Photographie de remplacement : une serveuse allume des bougies sur un comptoir de bar', desc: 'Une serveuse allume des bougies dans un bar', credit: 'Jorge Royan', url: 'https://commons.wikimedia.org/wiki/File:Paris_-_A_waiter_lighting_candles_in_a_bar_-_3418.jpg', lic: 'CC BY-SA 3.0' },
    { f: 'vin-1920.webp', w: 1920, h: 1285, alt: 'Photographie de remplacement : du vin rouge versé dans une carafe', desc: 'Du vin rouge versé dans une carafe', credit: 'suksim', url: 'https://commons.wikimedia.org/wiki/File:Pouring_wine_into_a_decanter.jpg', lic: 'CC BY 2.0' },
  ],
};
