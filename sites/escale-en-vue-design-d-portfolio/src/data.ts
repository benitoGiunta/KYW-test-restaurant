// Faits issus uniquement de data/restaurants/escale-en-vue (donnees.json, dossier.md, affiche horaires-2026.jpg).
export const NOM = 'Escale en Vue\u202F!';
export const TEL_AFFICHE = '0493 46 79 71';
export const TEL_HREF = 'tel:+32493467971';
export const EMAIL = 'info@escale-en-vue.be';
export const FACEBOOK = 'https://facebook.com/escale.en.vue/';
export const INSTAGRAM = 'https://www.instagram.com/escale_en_vue/';
export const CARTE_MAPS = 'https://maps.app.goo.gl/ZLBSuP111Ss6wFLc9';
export const ADRESSE = { rue: 'Rue de la Rêche-Terre 21', cp: '5100', commune: 'Dave (Namur)' };
export const SAISON = {
  libelle: 'Saison 2026 terminée',
  detail: 'du 19 juin au 6 septembre 2026',
  suite: 'Prochaine saison : dates à confirmer',
};

export type Role = 'apero' | 'maison' | 'local';
export const ROLES: Record<Role, { court: string; long: string }> = {
  apero: { court: 'Apéro', long: 'Apéro, planchette, douceurs' },
  maison: { court: 'Maison', long: 'Plat maison sur réservation' },
  local: { court: 'Local', long: 'Bocaux d’artisans et produits locaux' },
};

// Horaires de la saison 2026 (affiche du site). Heures décimales pour la frise 11 h → 22 h.
export interface Jour {
  jour: string;
  abr: string;
  ferme?: boolean;
  debut?: number;
  fin?: number;
  texte: string;
  services?: { moment?: string; roles: Role[] }[];
}
export const SEMAINE: Jour[] = [
  { jour: 'Lundi', abr: 'Lun', ferme: true, texte: 'Fermé' },
  { jour: 'Mardi', abr: 'Mar', ferme: true, texte: 'Fermé' },
  { jour: 'Mercredi', abr: 'Mer', ferme: true, texte: 'Fermé' },
  { jour: 'Jeudi', abr: 'Jeu', debut: 17.5, fin: 20.5, texte: '17 h 30 – 20 h 30', services: [{ roles: ['apero'] }] },
  { jour: 'Vendredi', abr: 'Ven', debut: 17.5, fin: 21.5, texte: '17 h 30 – 21 h 30', services: [{ roles: ['apero', 'maison', 'local'] }] },
  {
    jour: 'Samedi', abr: 'Sam', debut: 11.5, fin: 21.5, texte: '11 h 30 – 21 h 30',
    services: [{ moment: 'Midi', roles: ['apero', 'local'] }, { moment: 'Soir', roles: ['apero', 'maison', 'local'] }],
  },
  { jour: 'Dimanche', abr: 'Dim', debut: 11.5, fin: 17, texte: '11 h 30 – 17 h', services: [{ roles: ['apero', 'maison', 'local'] }] },
];
