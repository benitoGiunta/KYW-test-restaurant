// Carte du Café Fleuri — ordre et contenu de data/restaurants/cafe-fleuri/donnees.json. Aucun prix publié.
export const categories = [
  {
    id: 'brunchs', nom: 'Brunchs', couleur: 'var(--color-assise-erable)', lab: 'Assise 01 · le cœur de la maison',
    plats: [
      { nom: 'Brunch salé', desc: 'Avocado toast, œufs Benedict sur épinards avec gravlax de saumon maison ou bacon grillé, salade.' },
      { nom: 'Brunch sucré', desc: 'Deux pancakes au sirop d’érable, une tranche de pain perdu, granola maison.' },
      { nom: 'Brunch mixte', desc: 'Le mélange du salé et du sucré.' },
    ],
  },
  {
    id: 'plats', nom: 'Autres plats', couleur: 'var(--color-assise-saumon)', lab: 'Assise 02 · à partager ou pas',
    plats: [
      { nom: 'Pancakes au saumon gravlax', desc: 'Mascarpone, aneth et citron.' },
      { nom: 'Plateau apéritif', desc: 'Charcuterie et fromage.' },
    ],
  },
  {
    id: 'formules', nom: 'Formules', couleur: 'var(--color-assise-aneth)', lab: 'Assise 03 · selon l’heure',
    plats: [
      { nom: 'Brunch', desc: 'La formule brunch, servie chaque jour.' },
      { nom: 'Petit-déjeuner', desc: 'La formule du matin.' },
    ],
  },
  {
    id: 'boissons', nom: 'Boissons maison', couleur: 'var(--color-assise-peche)', lab: 'Assise 04 · faites ici',
    plats: [
      { nom: 'Limonades maison', desc: 'Dont la limonade à la framboise.' },
      { nom: 'Thé glacé maison', desc: 'À la pêche.' },
    ],
  },
];
