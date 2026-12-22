// Faits disponibles (data/restaurants/le-brunchist/donnees.json + dossier.md). Rien d'inventé.
export const site = {
  nom: 'Le Brunchist',
  adresse: { rue: "Place d'Armes 8", cp: '5000', commune: 'Namur' }, // à confirmer (ancienne adresse : Rue des Brasseurs 39)
  telephone: '+32 474 06 92 27',
  telHref: 'tel:+32474069227',
  facebook: 'https://www.facebook.com/Lebrunchist',
  instagram: 'https://www.instagram.com/lebrunchist/',
  // Horaires : Namur CentreVille ; sources contradictoires → à confirmer.
  // index 0 = lundi … 6 = dimanche ; [ouverture, fermeture] en minutes, null = fermé
  horaires: [null, null, [570, 930], [570, 930], [570, 930], [570, 930], [570, 930]] as ([number, number] | null)[],
  jours: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'],
  presse: [
    { media: 'ELLE.be', titre: 'Les meilleurs brunchs à tester à Namur', date: '26 janvier 2025', iso: '2025-01-26', url: 'https://www.elle.be/fr/442321-les-meilleurs-brunchs-a-tester-a-namur.html' },
    { media: 'Namur.top', titre: 'Le Brunchist, le meilleur brunch de Namur', date: '19 mars 2023', iso: '2023-03-19', url: 'https://namur.top/le-brunchist-le-meilleur-brunch-de-namur/' },
  ],
};

// Règle horaire : de 7 h à 18 h
export const RULER_START = 7 * 60;
export const RULER_END = 18 * 60;
export const pct = (min: number) => ((min - RULER_START) / (RULER_END - RULER_START)) * 100;
export const hhmm = (min: number) => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`;
