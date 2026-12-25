import d from './donnees.json';

export const donnees = d;
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const lien = (p = '') => `${base}${p}`;

export const tel = d.telephone; // « +32 492 92 18 39 »
export const telHref = `tel:${d.telephone.replace(/\s+/g, '')}`;
export const reservation = d.reservation.url;
export const adresse = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const itineraire = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(adresse)}`;
export const instagram = d.reseaux.instagram;

export const prix = (n: number) => `${String(n).replace('.', ',')}\u00a0€`;

export const rubrique = (nom: string) => d.carte.find((r) => r.categorie === nom)!;

const ordreJours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
const jsJour: Record<string, number> = { dimanche: 0, lundi: 1, mardi: 2, mercredi: 3, jeudi: 4, vendredi: 5, samedi: 6 };
const fmt = (s: string) => s.replace(/-/g, '–');

/** Horaires : 7 jours × deux services, d'après donnees.json. */
export const semaine = ordreJours.map((jour) => {
  const brut = (d.horaires as Record<string, string>)[jour];
  const plages = brut === 'fermé' ? [] : brut.split(',').map((s) => s.trim());
  const midi = plages.find((p) => parseInt(p, 10) < 16) ?? null;
  const soir = plages.find((p) => parseInt(p, 10) >= 16) ?? null;
  return {
    jour,
    court: jour.slice(0, 3) + '.',
    num: jsJour[jour],
    midi: midi ? fmt(midi) : null,
    soir: soir ? fmt(soir) : null,
    ferme: plages.length === 0,
  };
});

export const pages = [
  { href: '', label: 'Accueil' },
  { href: 'carte/', label: 'La carte' },
  { href: 'chemin/', label: 'Le chemin' },
  { href: 'infos/', label: 'Infos' },
];
