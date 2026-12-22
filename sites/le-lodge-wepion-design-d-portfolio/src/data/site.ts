// Données pratiques : toutes issues de data/restaurants/le-lodge-wepion (donnees.json, dossier.md).
export const lodge = {
  nom: 'Le Lodge Wépion',
  reservation: 'https://lelodge.reservation.barestho.com/',
  provisoire: {
    lieu: 'Wine & More',
    rue: 'Chaussée de Marche 496',
    commune: 'Erpent',
    telAffiche: '0496 92 55 13',
    telHref: 'tel:+32496925513',
    jours: '6 jours sur 7',
    depuis: '15 septembre 2026',
    carte: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Wine & More, Chaussée de Marche 496, Erpent'),
  },
  wepion: {
    rue: 'Chaussée de Dinant 931',
    cp: '5100',
    commune: 'Wépion (Namur)',
    telAffiche: '081 40 08 91',
    telHref: 'tel:+3281400891',
    email: 'le.lodge@hotmail.com',
    carte: 'https://www.google.com/maps/search/?api=1&query=50.4234855,4.8742231',
    horairesHabituels: '11:30–22:30, 7 jours sur 7',
  },
  reseaux: {
    facebook: 'https://www.facebook.com/lodgewepion',
    instagram: 'https://www.instagram.com/restaurant_le_lodge/',
  },
};

export const prix = (n: number) =>
  new Intl.NumberFormat('fr-BE', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }).format(n) + '\u00a0€';
