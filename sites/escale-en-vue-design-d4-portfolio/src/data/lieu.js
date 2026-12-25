// Faits repris de data/restaurants/escale-en-vue/donnees.json (aucun ajout).
export const lieu = {
  nom: 'Escale en Vue !',
  baseline: 'Terrasse et restaurant saisonniers, cuisine fraîcheur créative, familiale, locale',
  adresse: { rue: 'Rue de la Rêche-Terre 21', cp: '5100', commune: 'Dave (Namur)' },
  geo: { lat: 50.413908, lon: 4.89467 },
  telephone: '0493 46 79 71',
  tel: '+32493467971',
  email: 'info@escale-en-vue.be',
  facebook: 'https://facebook.com/escale.en.vue/',
  instagram: 'https://www.instagram.com/escale_en_vue/',
  saison: 'Saison 2026 du 19 juin au 6 septembre, en terrasse uniquement. La saison est terminée.',
};

export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${lieu.geo.lat},${lieu.geo.lon}`;

// jour: index JS (0 = dimanche). plages en heures décimales pour la frise.
export const horaires = [
  { nom: 'Lundi', court: 'Lun', js: 1, texte: 'Fermé', plage: null },
  { nom: 'Mardi', court: 'Mar', js: 2, texte: 'Fermé', plage: null },
  { nom: 'Mercredi', court: 'Mer', js: 3, texte: 'Fermé', plage: null },
  { nom: 'Jeudi', court: 'Jeu', js: 4, texte: '17h30 – 20h30', plage: [17.5, 20.5] },
  { nom: 'Vendredi', court: 'Ven', js: 5, texte: '17h30 – 21h30', plage: [17.5, 21.5] },
  { nom: 'Samedi', court: 'Sam', js: 6, texte: '11h30 – 21h30', plage: [11.5, 21.5] },
  { nom: 'Dimanche', court: 'Dim', js: 0, texte: '11h30 – 17h00', plage: [11.5, 17] },
];

export const carte = [
  {
    rubrique: 'À grignoter',
    plats: [
      { nom: 'Apéro planchette', description: 'Du jeudi soir au dimanche midi.' },
    ],
  },
  {
    rubrique: 'Le plat maison',
    plats: [
      { nom: 'Plat du jour maison, sur réservation', description: 'Par exemple une parmigiana, des tagliatelles fraîches ou un filet de poulet mariné.' },
      { nom: 'Alternative végétarienne', description: 'Prévue à chaque plat.' },
    ],
  },
  {
    rubrique: 'À boire',
    plats: [
      { nom: 'Bières régionales et trappistes', description: null },
      { nom: 'Softs de qualité', description: null },
    ],
  },
];

export const pages = [
  { href: '', label: 'Accueil' },
  { href: 'carte/', label: 'À table' },
  { href: 'lieu/', label: 'Le lieu' },
  { href: 'infos/', label: 'Infos' },
];
