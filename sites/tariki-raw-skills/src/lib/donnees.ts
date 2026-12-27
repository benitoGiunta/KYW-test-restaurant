// Seule source de faits : data/restaurants/tariki/donnees.json (lu au build).
import brut from '../../../../data/restaurants/tariki/donnees.json';

export const d = brut as any;

/** 9 → « 9 € » ; 21.95 → « 21,95 € » (fr-BE). */
export const prix = (n: number | null | undefined) =>
  n == null ? '' : `${Number.isInteger(n) ? n : n.toFixed(2).replace('.', ',')}\u00a0€`;

/** « 18:00 » → « 18 h » ; « 11:30 » → « 11 h 30 ». */
export const heure = (s: string) => {
  const [h, m] = s.trim().split(':');
  return `${Number(h)}\u00a0h${m && m !== '00' ? `\u00a0${m}` : ''}`;
};

export const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;

/** Horaires normalisés : { jour, midi, soir, ferme } ; un service absent vaut null. */
export const horaires = JOURS.map((jour) => {
  const v: string = (d.horaires?.[jour] ?? '').trim();
  const ferme = !v || /ferm/i.test(v);
  let midi: string | null = null;
  let soir: string | null = null;
  if (!ferme) {
    for (const plage of v.split(',')) {
      const [a, b] = plage.split('-');
      const txt = `${heure(a)} à ${heure(b)}`;
      if (Number(a.split(':')[0]) < 16) midi = txt; else soir = txt;
    }
  }
  return { jour, midi, soir, ferme };
});

export const tel = d.telephone as string; // « +32 492 92 18 39 »
export const telHref = `tel:${tel.replace(/[^+\d]/g, '')}`;
export const adresse = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${d.adresse.rue} ${d.adresse.numero} ${d.adresse.cp} ${d.adresse.commune} Belgique`,
)}`;
export const reservation = d.reservation?.url as string;
export const instagram = d.reseaux?.instagram as string | null;
export const instagramNom = instagram ? '@' + instagram.replace(/\/$/, '').split('/').pop() : null;

/** Résumé des horaires en une ligne (pied de page). */
export const horairesLigne =
  'Le soir du lundi au samedi de 18\u00a0h à 21\u00a0h, le midi du mercredi au samedi de 11\u00a0h\u00a030 à 14\u00a0h, fermé le dimanche';

/** Plats signatures (donnees.specialites) : repérés par nom dans la carte. */
export const SIGNATURES = ['Tawook', 'Kefta', 'Magret de canard'];

export const rubriques = (d.carte as any[]).map((c) => ({
  titre: c.categorie as string,
  id: (c.categorie as string)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, ''),
  service: /^midi/i.test(c.categorie) ? 'midi' : 'soir',
  plats: (c.plats as any[]).filter((p) => !p.placeholder),
}));

export const formuleMidi = (d.menus as any[]).find((m) => /formule midi/i.test(m.nom));

export const trouverPlat = (nom: string, service = 'soir') => {
  for (const r of rubriques) if (r.service === service) for (const p of r.plats) if (p.nom === nom) return p;
  return null;
};
