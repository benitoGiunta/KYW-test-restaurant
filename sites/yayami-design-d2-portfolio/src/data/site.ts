// Faits : uniquement data/restaurants/yayami/donnees.json (lu au build).
import d from '../../../../data/restaurants/yayami/donnees.json';

export const nom = d.nom;
export const telephone = d.telephone; // "081 34 37 89"
export const telHref = 'tel:+32' + d.telephone.replace(/\s/g, '').replace(/^0/, '');
export const commande = d.reservation.url;
export const adresse = `${d.adresse.rue} ${d.adresse.numero}`;
export const ville = `${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const carteUrl = `https://www.openstreetmap.org/?mlat=${d.geo.lat}&mlon=${d.geo.lon}#map=18/${d.geo.lat}/${d.geo.lon}`;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${d.geo.lat},${d.geo.lon}`;

const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export type Service = { de: number; a: number; texte: string };
const h2n = (s: string) => { const [h, m] = s.split(':').map(Number); return h + m / 60; };
export const horaires = jours.map((j) => {
  const brut = (d.horaires as Record<string, string>)[j] ?? '';
  const services: Service[] = brut.split(',').map((s) => s.trim()).filter(Boolean).map((s) => {
    const [a, b] = s.split('-');
    return { de: h2n(a), a: h2n(b), texte: `${a.replace(':00', ' h')} – ${b.replace(':00', ' h')}` };
  });
  return { jour: j, services };
});
// Tous les jours identiques ? (vrai pour Yayami) : permet une seule règle sur l'accueil.
export const horairesUniformes = horaires.every((h) => JSON.stringify(h.services) === JSON.stringify(horaires[0].services));

const prix = (p: string) => p.replace('.', ',').replace(' €', '\u202f€');
const pieces = (s: string | null) => (s ? s.replace(/pieces/i, 'pièces') : null);

export type Plat = { num: string | null; nom: string; desc: string | null; prix: string };
const plat = (p: { nom: string; description: string | null; prix: string }): Plat => {
  const m = p.nom.match(/^(\d+)\.\s*(.*)$/);
  return { num: m ? m[1] : null, nom: m ? m[2] : p.nom, desc: pieces(p.description), prix: prix(p.prix) };
};
const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const carte = d.carte.map((c) => {
  const plats = c.plats.map(plat).sort((a, b) => (a.num && b.num ? Number(a.num) - Number(b.num) : 0));
  return { categorie: c.categorie, id: slug(c.categorie), plats };
});

export const menus = d.menus.map((m) => ({
  nom: m.nom.replace(/^Menu miyako$/, 'Menu Miyako'),
  id: slug(m.nom),
  prix: prix(m.prix),
  // « 3 sushi saumon 3 sushi thon … » → ["3 sushi saumon", "3 sushi thon", …]
  contenu: m.description
    ? m.description.split(/\s(?=\d+\s)/).flatMap((s) => s.split(/\/(?=\d)/)).map((s) => {
        const mm = s.trim().match(/^(\d+)\s+(.*)$/);
        return mm ? { n: mm[1], quoi: mm[2] } : { n: '', quoi: s.trim() };
      })
    : [],
}));

export const livraison = {
  seuil: '30\u202f€',
  codes: (d.offre_pratique.livraison.match(/\d{4}/g) ?? []) as string[],
};
export const emporter = '−10\u202f%';
export const paiements = d.offre_pratique.paiement as string[];
export const specialites = d.specialites as string[];

export const minPrix = (id: string) => {
  const c = carte.find((x) => x.id === id);
  if (!c) return '';
  const n = Math.min(...c.plats.map((p) => Number(p.prix.replace(',', '.').replace(/[^\d.]/g, ''))));
  return n.toFixed(2).replace('.', ',') + '\u202f€';
};

export const statusData = JSON.stringify(Object.fromEntries(horaires.map((h) => [h.jour, h.services.map((s) => [s.de, s.a])])));
