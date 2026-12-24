// Faits : uniquement data/restaurants/le-lodge-wepion/donnees.json (lecture seule).
import d from '../../../../data/restaurants/le-lodge-wepion/donnees.json';

export const donnees = d;
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const lien = (chemin = '') => `${base}${chemin}`;

export const prix = (n: number) =>
  new Intl.NumberFormat('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n) + '\u00a0€';

export const reservation = d.reservation.url;
export const telLodge = { affiche: '081 40 08 91', href: 'tel:+3281400891' };
// Numéro de réservation du lieu d'accueil actuel (statut.provisoire du JSON).
export const telAccueil = { affiche: '0496 92 55 13', href: 'tel:+32496925513' };
export const carteGoogle = `https://www.google.com/maps/search/?api=1&query=${d.geo.lat},${d.geo.lon}`;
export const carteErpent = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Wine & More, Chaussée de Marche 496, Erpent');

export const slug = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const trouverPlat = (nom: string) => {
  for (const c of d.carte) for (const p of c.plats) if (p.nom === nom) return p;
  throw new Error('Plat introuvable : ' + nom);
};

// Plats dont le produit dépend de la saison (asperges, fraises) : signalés « selon la saison ».
export const deSaison = (p: { nom: string; description?: string | null }) =>
  /asperge|fraise/i.test(`${p.nom} ${p.description ?? ''}`);
