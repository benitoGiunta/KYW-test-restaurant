// Faits issus de data/restaurants/escale-en-vue (donnees.json, dossier.md, site-actuel/horaires-2026.jpg).
// Rien d'inventé : ce qui manque est marqué « à confirmer ».
export const resto = {
  nom: 'Escale en Vue\u00a0!',
  baseline: 'Terrasse et restaurant saisonniers',
  cuisine: 'Cuisine fraîcheur créative, familiale, locale',
  telAffiche: '0493 46 79 71',
  telHref: 'tel:+32493467971',
  email: 'info@escale-en-vue.be',
  adresse: { rue: 'Rue de la Rêche-Terre 21', cp: '5100', commune: 'Dave', section: 'Namur' },
  maps: 'https://maps.app.goo.gl/ZLBSuP111Ss6wFLc9',
  facebook: 'https://facebook.com/escale.en.vue/',
  instagram: 'https://www.instagram.com/escale_en_vue/',
  saison2026: '19 juin – 6 septembre 2026',
};

export type Code = 'apero' | 'maison' | 'local';
// Affiche « horaires 2026 » : verre = apéro, planchette, douceurs ; MAISON = plat maison sur réservation ; LOCAL = bocaux d'artisans et produits locaux.
export const semaine: { jour: string; moment?: string; heures: string; codes: Code[] }[] = [
  { jour: 'Lundi – mercredi', heures: 'Fermé', codes: [] },
  { jour: 'Jeudi', moment: 'soir', heures: '17 h 30 – 20 h 30', codes: ['apero'] },
  { jour: 'Vendredi', moment: 'soir', heures: '17 h 30 – 21 h 30', codes: ['apero', 'maison', 'local'] },
  { jour: 'Samedi', moment: 'midi', heures: 'dès 11 h 30', codes: ['apero', 'local'] },
  { jour: 'Samedi', moment: 'soir', heures: 'jusqu’à 21 h 30', codes: ['apero', 'maison', 'local'] },
  { jour: 'Dimanche', moment: 'midi', heures: '11 h 30 – 17 h 00', codes: ['apero', 'maison', 'local'] },
];

export const codes: Record<Code, { label: string; titre: string; texte: string }> = {
  apero: { label: 'Apéro', titre: 'Apéro, planchette, douceurs', texte: 'Du jeudi soir au dimanche midi, à chaque ouverture.' },
  maison: { label: 'Maison', titre: 'Plat maison sur réservation', texte: 'À partir du vendredi soir, à réserver par téléphone.' },
  local: { label: 'Local', titre: 'Bocaux d’artisans et produits locaux', texte: 'Du vendredi soir au dimanche midi.' },
};
