// Faits issus de data/restaurants/escale-en-vue (donnees.json, dossier.md, affiche horaires-2026.jpg).
// Rien d'inventé : ce qui manque est omis ou marqué « à confirmer ».
export const resto = {
  nom: 'Escale en Vue !',
  tel: '0493 46 79 71',
  telHref: 'tel:+32493467971',
  email: 'info@escale-en-vue.be',
  rue: 'Rue de la Rêche-Terre 21',
  ville: '5100 Dave (Namur)',
  facebook: 'https://facebook.com/escale.en.vue/',
  instagram: 'https://www.instagram.com/escale_en_vue/',
  osm: 'https://www.openstreetmap.org/?mlat=50.413908&mlon=4.89467#map=16/50.413908/4.89467',
};

export type Offre = 'apero' | 'maison' | 'local';
export const offres: Record<Offre, { court: string; long: string }> = {
  apero: { court: 'Apéro', long: 'Apéro, planchette, douceurs' },
  maison: { court: 'Maison', long: 'Plat maison sur réservation' },
  local: { court: 'Local', long: "Bocaux d'artisans et produits locaux" },
};

// Affiche « horaires 2026 » du site actuel, ligne par ligne.
export const semaine: { jour: string; heures: string; offres: Offre[] }[] = [
  { jour: 'Lundi, mardi, mercredi', heures: 'Fermé', offres: [] },
  { jour: 'Jeudi', heures: '17h30 – 20h30', offres: ['apero'] },
  { jour: 'Vendredi', heures: '17h30 – 21h30', offres: ['apero', 'maison', 'local'] },
  { jour: 'Samedi midi', heures: 'dès 11h30', offres: ['apero', 'local'] },
  { jour: 'Samedi soir', heures: "jusqu'à 21h30", offres: ['apero', 'maison', 'local'] },
  { jour: 'Dimanche midi', heures: '11h30 – 17h00', offres: ['apero', 'maison', 'local'] },
];
