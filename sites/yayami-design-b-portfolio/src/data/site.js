// Toutes les données viennent de data/restaurants/yayami/donnees.json (lecture seule, au build).
import d from '../../../../data/restaurants/yayami/donnees.json';

export const R = d;

/** "4.50 €" -> "4,50 €" */
export const prix = (p) => (p ? p.replace('.', ',').replace(/\s*€/, '\u202f€') : '');

/** "1. Saumon" -> "Saumon" (le site actuel n'affiche pas les numéros) */
export const nomPlat = (n) => n.replace(/^\d+\.\s*/, '');

/** "2 pieces" -> "2 pièces" */
export const desc = (s) => (s ? s.replace(/pieces/g, 'pièces') : '');

export const tel = R.telephone; // 081 34 37 89
export const telHref = 'tel:+3281343789';
export const commande = R.reservation.url; // https://www.yayami.be/shop/
export const adresse = `${R.adresse.rue} ${R.adresse.numero}, ${R.adresse.cp} ${R.adresse.commune}`;
export const itineraire = `https://www.openstreetmap.org/?mlat=${R.geo.lat}&mlon=${R.geo.lon}#map=18/${R.geo.lat}/${R.geo.lon}`;
export const gmaps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Yayami Sushi, Rue de Bruxelles 15, 5000 Namur')}`;

export const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
/** "12:00-14:00, 18:00-22:00" -> "12 h – 14 h · 18 h – 22 h" */
export const plage = (s) =>
  s
    .split(',')
    .map((p) =>
      p
        .trim()
        .split('-')
        .map((h) => h.replace(':00', '\u202fh').replace(':', '\u202fh\u202f'))
        .join('\u2009–\u2009'),
    )
    .join('  ·  ');

export const zones = ['5000', '5001', '5100', '5020', '5004', '5002', '5003'];

/** Identifiant d'ancre pour une catégorie */
export const slug = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

/** "3 sushi saumon 3 sushi thon" -> "3 sushi saumon, 3 sushi thon" */
export const compo = (s) => (s ? s.replace(/ (?=\d+ )/g, ', ') : s);
