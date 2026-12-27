// Faits repris de data/restaurants/cafe-fleuri/donnees.json, normalisés (casse, œ, fr-BE).
// Seuls les champs sûrs sont gardés : aucun horaire (contradictoire), aucun statut, aucun e-mail.
export const cafe = {
  nom: 'Café Fleuri',
  type: 'Café-brunch, pâtisserie maison',
  rue: 'Rue des Fossés Fleuris',
  numero: '38',
  cp: '5000',
  commune: 'Namur',
  geo: { lat: 50.46254, lon: 4.86458 },
  telAffiche: '081 65 89 15',
  telLien: 'tel:+3281658915',
  itineraire: 'https://www.google.com/maps/dir/?api=1&destination=50.46254,4.86458',
  osm: 'https://www.openstreetmap.org/?mlat=50.46254&mlon=4.86458#map=18/50.46254/4.86458',
  horairesPhrase: 'Horaires et réservations par téléphone',
  note: { valeur: '4,2', sur: '5', avis: '223' },
  presse: {
    media: 'Le Vif Weekend',
    titre: 'Le resto de la semaine : Café Fleuri, une étape namuroise incontournable pour son brunch quotidien',
    url: 'https://weekend.levif.be/lifestyle/culinaire/restaurants/le-resto-de-la-semaine-cafe-fleuri-une-etape-namuroise-incontournable-pour-son-brunch-quotidien/article-normal-1467659.html',
  },
  citation: { texte: 'Wonderful place!', auteur: 'Avis Google' },
  formules: [
    { nom: 'Brunch', prix: '21,95 €' },
    { nom: 'Petit-déjeuner', prix: '11,95 €' },
  ],
  brunchs: [
    { nom: 'Brunch salé', description: 'Avocado toast, œufs Benedict sur épinards avec gravlax de saumon maison ou bacon grillé, salade.' },
    { nom: 'Brunch sucré', description: 'Deux pancakes au sirop d’érable, une tranche de pain perdu, granola maison.' },
    { nom: 'Brunch mixte', description: 'Le mélange du salé et du sucré.' },
  ],
  vedette: { nom: 'Pancakes au saumon gravlax', description: 'Mascarpone, aneth et citron.' },
  autres: [
    { nom: 'Plateau apéritif', description: 'Charcuterie et fromage.' },
    { nom: 'Limonade à la framboise, thé glacé', description: null },
  ],
  maison: [
    { quoi: 'Gravlax de saumon', detail: 'dans le brunch salé et sur les pancakes' },
    { quoi: 'Granola', detail: 'dans le brunch sucré' },
    { quoi: 'Limonades et thé glacé', detail: 'à boire avec le brunch, ou sans' },
    { quoi: 'Pâtisseries', detail: 'les desserts de la maison' },
  ],
  etudiants: 'Le mardi, une boisson offerte aux étudiants avec un brunch.',
};
