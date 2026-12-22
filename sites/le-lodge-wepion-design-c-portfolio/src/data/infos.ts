// Données factuelles reprises de data/restaurants/le-lodge-wepion/donnees.json (aucune invention).
export const infos = {
  nom: 'Le Lodge Wépion',
  type: 'Brasserie, restaurant et tea-room au bord de la Meuse',
  wepion: {
    rue: 'Chaussée de Dinant 931',
    cp: '5100',
    commune: 'Wépion (Namur)',
    telephone: '+32 81 40 08 91',
    telHref: 'tel:+3281400891',
    email: 'le.lodge@hotmail.com',
    maps: 'https://www.google.com/maps/search/?api=1&query=50.4234855,4.8742231',
  },
  provisoire: {
    lieu: 'Wine & More',
    rue: 'Chaussée de Marche 496',
    commune: 'Erpent',
    telephone: '0496 92 55 13',
    telHref: 'tel:+32496925513',
    maps: 'https://www.google.com/maps/search/?api=1&query=Chauss%C3%A9e+de+Marche+496+Erpent',
  },
  reservation: 'https://lelodge.reservation.barestho.com/',
  facebook: 'https://www.facebook.com/lodgewepion',
  instagram: 'https://www.instagram.com/restaurant_le_lodge/',
  avis: [
    { texte: "Service très agréable, très bien situé au bord de l'eau! Les spaghettis carbonara sont délicieux!", source: 'Louise T., sur Trouve Ton Resto' },
    { texte: "l'onglet de bœuf est tout simplement excellent et j'y retournerais volontiers.", source: 'Julien L., sur Trouve Ton Resto' },
    { texte: 'Cadre agréable et cosy pour passer un bon moment, accueil chaleureux, carte assez variée', source: 'Manon M., sur Trouve Ton Resto' },
  ],
  presse: [
    { media: "L'Avenir", date: '22 mai 2026', titre: 'Le restaurant Le Lodge ravagé par un incendie ce jeudi soir à Wépion : les dégâts sont très lourds', url: 'https://www.lavenir.net/regions/namur/namur/2026/05/22/namur-le-restaurant-le-lodge-ravage-par-un-incendie-ce-jeudi-soir-J3P57GI63FEPDOVLUCB6FA7UUM/' },
    { media: 'La DH', date: '26 mai 2026', titre: "Incendie au restaurant Le Lodge à Wépion : pas de réouverture avant la fin de l'année", url: 'https://www.dhnet.be/regions/namur/2026/05/26/incendie-au-restaurant-le-lodge-a-wepion-pas-de-reouverture-avant-la-fin-de-lannee-SHRIHXPV4JATRPP5M57NM4DREU/' },
    { media: 'La DH', date: '10 juin 2026', titre: "Wépion : victime d'un incendie, le restaurant le Lodge reprend ses activités à l'Aquaplane de Profondeville, dès ce samedi", url: 'https://www.dhnet.be/regions/namur/2026/06/10/wepion-victime-dun-incendie-le-restaurant-le-lodge-reprend-ses-activites-a-laquaplane-de-profondeville-des-ce-samedi-UYIEOLSJPNA63DESLTSHW4XKVI/' },
  ],
};

export const prix = (n: number) =>
  n.toLocaleString('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '\u00a0€';
