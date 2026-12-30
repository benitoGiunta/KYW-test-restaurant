// Faits tirés de data/restaurants/novobel/donnees.json.
// Hypothèse (DIRECTION.md) : services, « de l'étude à la remise des clés » et transformations des projets
// reprennent les affirmations du site du client citées dans dossier.md (donnees.json n'a pas de champ pour elles).
export const nom = 'Novobel';
export const metier = 'Construction & Rénovation';
export const baseline = 'La qualité avant tout';
export const adresse = {
  rue: 'Rue Emile Cuvelier 14 boîte\u00a01',
  ville: '5000 Namur',
  ligne: 'Rue Emile Cuvelier 14 boîte\u00a01, 5000 Namur',
  carte: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Rue Emile Cuvelier 14, 5000 Namur'),
};
export const telephone = { affiche: '0488\u00a046\u00a064\u00a013', lien: 'tel:+32488466413', international: '+32 488 466 413' };
export const email = 'info@novobel.com';
export const reseaux = [{ nom: 'Facebook', url: 'https://www.facebook.com/profile.php?id=100064109591379' }];
export const siteActuel = 'https://www.novobel.com';
export const valeurs = [
  { titre: 'Approche familiale', face: 'haut' },
  { titre: 'Proximité client', face: 'gauche' },
  { titre: 'Respect des délais', face: 'droite' },
];
export const administrateurs = ['Diamant Mata', 'Jetmira Mata', 'Besim Mata'];
export const services = [
  { n: '01', titre: 'Gros œuvre', ligne: 'La structure du bâtiment, avant tout le reste.' },
  { n: '02', titre: 'Installations techniques', ligne: 'Ce qui fait vivre le bâtiment, derrière les murs.' },
  { n: '03', titre: 'Finitions', ligne: 'Les surfaces que l\u2019on voit et que l\u2019on touche.' },
  { n: '04', titre: 'Rénovation complète', ligne: 'Gros œuvre, techniques et finitions sur un même chantier.' },
];
export const parcours = 'De l\u2019étude à la remise des clés';
export const projets = [
  { nom: 'Astrid', avant: 'Bureaux', apres: '4 appartements' },
  { nom: 'Bellevue', avant: 'Immeuble de bureaux', apres: '14 appartements' },
  { nom: 'Joseph', avant: 'Maison et arrière-maison', apres: '6 appartements' },
  { nom: 'Citadelle', avant: 'Maison de maître', apres: '4 appartements' },
];
