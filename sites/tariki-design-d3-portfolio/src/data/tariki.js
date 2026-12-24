// Seule source de faits : data/restaurants/tariki/donnees.json
import d from '../../../../data/restaurants/tariki/donnees.json';

export const R = d;
export const tel = d.telephone; // « +32 492 92 18 39 »
export const telHref = 'tel:' + d.telephone.replace(/\s+/g, '');
export const adresse = `${d.adresse.rue} ${d.adresse.numero}`;
export const ville = `${d.adresse.cp} ${d.adresse.commune}`;
export const reservation = d.reservation.url;
export const instagram = d.reseaux.instagram;
export const email = d.email;
export const itineraire =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(`Tariki, ${adresse}, ${ville}`);

export const rubrique = (nom) => d.carte.find((c) => c.categorie === nom);
export const soir = d.carte.filter((c) => !c.categorie.startsWith('Midi'));
export const midi = d.carte.find((c) => c.categorie.startsWith('Midi'));
export const formule = d.menus.find((m) => m.nom === 'Formule midi');

const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const h = (s) => s.replace(':', '\u00a0h\u00a0').replace('\u00a0h\u00a000', '\u00a0h');
// [{ jour, midi, soir, ferme }]
export const horaires = JOURS.map((jour) => {
  const v = d.horaires[jour];
  if (!v || v === 'fermé') return { jour, ferme: true };
  const plages = v.split(',').map((p) => p.trim());
  let midi = null, soir = null;
  for (const p of plages) {
    const [a, b] = p.split('-');
    const txt = `${h(a)}\u00a0–\u00a0${h(b)}`;
    if (parseInt(a, 10) < 16) midi = txt; else soir = txt;
  }
  return { jour, midi, soir, ferme: false };
});
