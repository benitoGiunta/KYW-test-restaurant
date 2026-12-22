// Faits repris de data/restaurants/le-brunchist/donnees.json et dossier.md. Rien d'inventé.
export const site = {
  nom: 'Le Brunchist',
  ville: 'Namur',
  adresse: { rue: "Place d'Armes 8", cp: '5000', commune: 'Namur' },
  telAffiche: '+32 474 06 92 27',
  telLien: 'tel:+32474069227',
  itineraire: "https://www.google.com/maps/search/?api=1&query=Le%20Brunchist%2C%20Place%20d'Armes%208%2C%205000%20Namur",
  facebook: 'https://www.facebook.com/Lebrunchist',
  instagram: 'https://www.instagram.com/lebrunchist/',
  horaires: [
    { jour: 'Lundi', h: 'Fermé' },
    { jour: 'Mardi', h: 'Fermé' },
    { jour: 'Mercredi', h: '9 h 30 – 15 h 30' },
    { jour: 'Jeudi', h: '9 h 30 – 15 h 30' },
    { jour: 'Vendredi', h: '9 h 30 – 15 h 30' },
    { jour: 'Samedi', h: '9 h 30 – 15 h 30' },
    { jour: 'Dimanche', h: '9 h 30 – 15 h 30' },
  ],
  presse: [
    { media: 'ELLE.be', titre: 'Les meilleurs brunchs à tester à Namur', date: '26 janvier 2025', iso: '2025-01-26', url: 'https://www.elle.be/fr/442321-les-meilleurs-brunchs-a-tester-a-namur.html' },
    { media: 'Namur.top', titre: 'Le Brunchist, le meilleur brunch de Namur', date: '19 mars 2023', iso: '2023-03-19', url: 'https://namur.top/le-brunchist-le-meilleur-brunch-de-namur/' },
  ],
};
