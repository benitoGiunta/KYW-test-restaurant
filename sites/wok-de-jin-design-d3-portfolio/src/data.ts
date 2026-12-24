// Faits : uniquement depuis data/restaurants/wok-de-jin/donnees.json (importé tel quel au build).
import d from '../../../data/restaurants/wok-de-jin/donnees.json';

export const R = d;
export const telHref = 'tel:+32' + d.telephone.replace(/\s/g, '').replace(/^0/, '');
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}`;
export const villeLigne = `${d.adresse.cp} ${d.adresse.commune}`;
export const itineraire = 'https://' + (d.reseaux.autre.match(/maps\.app\.goo\.gl\/\S+?(?=\))/)?.[0] ?? '');
export const reservationReveillon = d.reservation.url;

const menu = (nom: string) => d.menus.find((m) => m.nom === nom)!;
export const prix = {
  seul: {
    midi: menu('Buffet seul · midi'),
    soir: menu('Buffet seul · soir en semaine'),
    we: menu('Buffet seul · week-end et jours fériés'),
  },
  boissons: {
    midi: menu('Buffet et boissons · midi'),
    soir: menu('Buffet et boissons · soir en semaine'),
    we: menu('Buffet et boissons · week-end et jours fériés'),
  },
  enfants: menu('Enfants'),
  anniversaire: menu('Anniversaire'),
  reveillon: menu('Réveillon du jeudi 31 décembre 2026'),
};

/** « 16,80 € » → { euros: '16', cents: ',80' } pour composer le prix. */
export const euros = (p: string | null) => (p ?? '').replace(/\s*€$/, '').replace(',00', '');

const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const horaires = jours.map((j) => {
  const v = (d.horaires as Record<string, string>)[j];
  const ferme = v === 'fermé';
  return { jour: j, ferme, services: ferme ? [] : v.split(',').map((s) => s.trim().replace('-', ' – ')) };
});
export const services = horaires.find((h) => !h.ferme)!.services;
export const jourFerme = horaires.find((h) => h.ferme)!.jour;

/** Boissons de la formule, depuis la description du menu « Buffet et boissons · midi ». */
export const boissons = prix.boissons.midi.description;
