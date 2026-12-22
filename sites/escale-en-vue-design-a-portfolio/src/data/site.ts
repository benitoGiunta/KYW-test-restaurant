// Faits issus uniquement de data/restaurants/escale-en-vue (donnees.json, dossier.md,
// site-actuel/horaires-2026.jpg). Rien d'inventé : ce qui manque est omis ou « à confirmer ».

export const resto = {
  nom: 'Escale en Vue !',
  accroche: 'Terrasse et restaurant saisonniers',
  cuisine: 'Cuisine fraîcheur créative, familiale, locale',
  citationSite:
    "Petite restauration créative. Faites-y escale et profitez d'une cuisine fraîcheur, respectable, variée et imparfaite. Bières régionales et softs de qualité. Et une vue !",
  vege: 'Nous prévoyons toujours une alternative végé à nos plats.',
  exterieur: 'Tables en extérieur uniquement.',
  adresse: { rue: 'Rue de la Rêche-Terre 21', cp: '5100', commune: 'Dave (Namur)' },
  telAffiche: '0493 46 79 71',
  telHref: 'tel:+32493467971',
  email: 'info@escale-en-vue.be',
  facebook: 'https://facebook.com/escale.en.vue/',
  instagram: 'https://www.instagram.com/escale_en_vue/',
  carteUrl:
    'https://www.google.com/maps/search/?api=1&query=Rue%20de%20la%20R%C3%AAche-Terre%2021%2C%205100%20Dave',
  osmUrl: 'https://www.openstreetmap.org/?mlat=50.413908&mlon=4.89467#map=16/50.413908/4.89467',
  saison: 'Saison 2026 : du 19 juin au 6 septembre (terminée)',
  prochaine: 'Prochaine saison : dates à confirmer',
};

// Les trois offres de l'affiche 2026, avec leur couleur d'origine (rôle fixe, voir global.css).
export type Offre = 'apero' | 'maison' | 'local';
export const offres: Record<Offre, { court: string; long: string }> = {
  apero: { court: 'Apéro', long: 'Apéro, planchette, douceurs' },
  maison: { court: 'Maison', long: 'Plat maison sur réservation' },
  local: { court: 'Local', long: "Bocaux d'artisans et produits locaux" },
};

// Affiche « horaires 2026 » du site actuel, ligne par ligne.
export const semaine: { jour: string; heures: string; offres: Offre[] }[] = [
  { jour: 'Jeudi soir', heures: '17h30 – 20h30', offres: ['apero'] },
  { jour: 'Vendredi soir', heures: '17h30 – 21h30', offres: ['apero', 'maison', 'local'] },
  { jour: 'Samedi midi', heures: 'dès 11h30', offres: ['apero', 'local'] },
  { jour: 'Samedi soir', heures: "jusqu'à 21h30", offres: ['apero', 'maison', 'local'] },
  { jour: 'Dimanche midi', heures: '11h30 – 17h00', offres: ['apero', 'maison', 'local'] },
];
