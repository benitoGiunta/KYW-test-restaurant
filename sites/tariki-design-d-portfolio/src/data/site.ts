// Données du site, lues dans tariki.json (copie de data/restaurants/tariki/donnees.json). Rien d'inventé.
import d from './tariki.json';

export const R = d;

export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const url = (p = '') => base + p.replace(/^\//, '');

export const tel = R.telephone; // "+32 492 92 18 39"
export const telHref = 'tel:' + R.telephone.replace(/\s/g, '');
export const reservationUrl = R.reservation.url;
export const adresse = `${R.adresse.rue} ${R.adresse.numero}`;
export const ville = `${R.adresse.cp} ${R.adresse.commune}`;
export const mapsUrl =
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${adresse}, ${ville}, Belgique`);

export const euro = (n: number) => `${Number.isInteger(n) ? n : n.toFixed(2).replace('.', ',')}\u00a0€`;

// Horaires : clés ISO (1 = lundi … 7 = dimanche) pour le script « aujourd'hui ».
export const jours = [
  { iso: 1, nom: 'Lundi', court: 'Lun', h: R.horaires.lundi },
  { iso: 2, nom: 'Mardi', court: 'Mar', h: R.horaires.mardi },
  { iso: 3, nom: 'Mercredi', court: 'Mer', h: R.horaires.mercredi },
  { iso: 4, nom: 'Jeudi', court: 'Jeu', h: R.horaires.jeudi },
  { iso: 5, nom: 'Vendredi', court: 'Ven', h: R.horaires.vendredi },
  { iso: 6, nom: 'Samedi', court: 'Sam', h: R.horaires.samedi },
  { iso: 7, nom: 'Dimanche', court: 'Dim', h: R.horaires.dimanche },
].map((j) => {
  const fermé = /ferm/i.test(j.h);
  const plages = fermé ? [] : j.h.split(',').map((p) => p.trim().split('-').map((t) => t.trim()));
  const midi = plages.find(([a]) => a < '15:00');
  const soir = plages.find(([a]) => a >= '15:00');
  return { ...j, fermé, plages, midi: midi ? midi.join('–') : null, soir: soir ? soir.join('–') : null };
});

// La route : les étapes du récit du client (site actuel, « Notre histoire »).
export const route = [
  { fr: 'Syrie', ar: 'سوريا', note: 'Le départ' },
  { fr: 'Liban', ar: 'لبنان', note: 'Passé par' },
  { fr: 'Turquie', ar: 'تركيا', note: 'Traversée' },
  { fr: 'Grèce', ar: 'اليونان', note: 'Traversée' },
  { fr: 'Belgique', ar: 'بلجيكا', note: 'Un foyer : Bayti' },
];

export const slug = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
