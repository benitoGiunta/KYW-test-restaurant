// Faits sourcés : data/restaurants/le-lodge-wepion/donnees.json et dossier.md (relevé du 20/11/2026).
export const lodge = {
  nom: 'Le Lodge Wépion',
  wepion: {
    adresse: 'Chaussée de Dinant 931',
    cp: '5100 Wépion (Namur)',
    tel: '+32 81 40 08 91',
    telHref: 'tel:+3281400891',
    email: 'le.lodge@hotmail.com',
    maps: 'https://www.google.com/maps/search/?api=1&query=50.4234855,4.8742231',
  },
  provisoire: {
    lieu: 'Wine & More',
    adresse: 'Chaussée de Marche 496',
    commune: 'Erpent (Namur)',
    tel: '0496 92 55 13',
    telHref: 'tel:+32496925513',
    jours: '6 jours sur 7',
    maps: 'https://www.google.com/maps/search/?api=1&query=Chauss%C3%A9e+de+Marche+496+5101+Erpent',
  },
  barestho: 'https://lelodge.reservation.barestho.com/',
  facebook: 'https://www.facebook.com/lodgewepion',
  instagram: 'https://www.instagram.com/restaurant_le_lodge/',
  releve: '20 novembre 2026',
};

export const avis = [
  { texte: 'Service très agréable, très bien situé au bord de l’eau ! Les spaghettis carbonara sont délicieux !', auteur: 'Louise T.' },
  { texte: 'L’onglet de bœuf est tout simplement excellent et j’y retournerais volontiers.', auteur: 'Julien L.' },
  { texte: 'Cadre agréable et cosy pour passer un bon moment, accueil chaleureux, carte assez variée.', auteur: 'Manon M.' },
];

export const presse = [
  { media: 'L’Avenir', date: '22 mai 2026', titre: 'Le restaurant Le Lodge ravagé par un incendie ce jeudi soir à Wépion : les dégâts sont très lourds', url: 'https://www.lavenir.net/regions/namur/namur/2026/05/22/namur-le-restaurant-le-lodge-ravage-par-un-incendie-ce-jeudi-soir-J3P57GI63FEPDOVLUCB6FA7UUM/' },
  { media: 'La DH', date: '26 mai 2026', titre: 'Incendie au restaurant Le Lodge à Wépion : pas de réouverture avant la fin de l’année', url: 'https://www.dhnet.be/regions/namur/2026/05/26/incendie-au-restaurant-le-lodge-a-wepion-pas-de-reouverture-avant-la-fin-de-lannee-SHRIHXPV4JATRPP5M57NM4DREU/' },
  { media: 'La DH', date: '10 juin 2026', titre: 'Wépion : victime d’un incendie, le restaurant le Lodge reprend ses activités à l’Aquaplane de Profondeville, dès ce samedi', url: 'https://www.dhnet.be/regions/namur/2026/06/10/wepion-victime-dun-incendie-le-restaurant-le-lodge-reprend-ses-activites-a-laquaplane-de-profondeville-des-ce-samedi-UYIEOLSJPNA63DESLTSHW4XKVI/' },
];

export const prix = (n: number) =>
  new Intl.NumberFormat('fr-BE', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(n);
