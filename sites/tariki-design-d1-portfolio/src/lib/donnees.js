import d from '../../../../data/restaurants/tariki/donnees.json';

export const donnees = d;
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const lien = (p = '') => base + p;
export const prix = (n) => `${String(n).replace('.', ',')}\u00a0€`;
export const telHref = 'tel:' + d.telephone.replace(/\s+/g, '');
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const reservation = d.reservation.url;
export const plan = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`Tariki ${adresseLigne}`);
export const resumeHoraires = 'Le soir du lundi au samedi, le midi du mercredi au samedi. Fermé le dimanche.';
export const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
export const ancre = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const plat = (cat, nom) => d.carte.find((c) => c.categorie === cat).plats.find((p) => p.nom === nom);
