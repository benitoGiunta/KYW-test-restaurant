// Seule source de faits : data/restaurants/yayami/donnees.json
import d from '../../../data/restaurants/yayami/donnees.json';

export const R = d;

/** "4.50 €" → "4,50 €" ; "6.00 €" → "6 €" quand rond si demandé */
export const prix = (p: string | null | undefined) =>
  p ? p.replace(/\s*€/, '').trim().replace('.', ',') + '\u00a0€' : '';

/** Retire le numéro de commande de la carte du lieu ("12. Croustillante" → "Croustillante") */
export const nomPlat = (n: string) => n.replace(/^\d+\.\s*/, '').trim();

/** Orthographe des descriptions courtes ("2 pieces" → "2 pièces") */
export const desc = (s: string | null | undefined) =>
  s ? s.replace(/\bpieces\b/g, 'pièces') : '';

export const tel = d.telephone as string;
export const telHref = 'tel:+32' + tel.replace(/\s/g, '').replace(/^0/, '');
export const commande = d.reservation.url as string;
export const adresse = `${d.adresse.rue} ${d.adresse.numero}`;
export const ville = `${d.adresse.cp} ${d.adresse.commune}`;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${d.geo.lat},${d.geo.lon}`;

const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
/** "12:00-14:00, 18:00-22:00" → ["12 h – 14 h", "18 h – 22 h"] */
const services = (s: string | null) =>
  !s ? [] : s.split(',').map((x) => x.trim().split('-').map((h) => {
    const [hh, mm] = h.split(':');
    return `${Number(hh)} h${mm && mm !== '00' ? mm : ''}`;
  }).join(' – '));
export const horaires = jours.map((j, i) => ({
  i, jour: j[0].toUpperCase() + j.slice(1),
  services: services((d.horaires as Record<string, string | null>)[j]),
}));

/** Rubriques de la carte : menus d'abord, puis l'ordre de donnees.json */
export const rubriques = [
  { id: 'menus', court: 'Menus', titre: 'Neuf plateaux composés, du Miyako au Sakana Box',
    plats: d.menus.map((m: any) => ({ nom: m.nom, desc: m.description, prix: m.prix, long: true })) },
  ...d.carte.map((c: any) => ({
    id: c.categorie.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-'),
    court: c.categorie,
    titre: '',
    plats: c.plats.map((p: any) => ({ nom: nomPlat(p.nom), desc: desc(p.description), prix: p.prix, long: false })),
  })),
];
const titres: Record<string, string> = {
  nigiri: 'Sept nigiri, toujours servis par deux, à 4,50 €',
  maki: 'Des maki par six ou par trois, de l’avocat au dragon roll',
  temaki: 'Cinq temaki garnis, 6 € la pièce',
  'plats-chauds': 'Nouilles udon, riz japonais et grillades, servis chauds',
  salades: 'Algues, poulet, saumon ou canard, en salade',
  bieres: 'Asahi, Kirin ou Sapporo pour accompagner',
  boissons: 'La ramune, en quatre parfums',
};
for (const r of rubriques) if (!r.titre) r.titre = titres[r.id] ?? r.court;

export const pages = [
  { href: '', label: 'Accueil' },
  { href: 'carte/', label: 'Carte' },
  { href: 'maison/', label: 'La maison' },
  { href: 'infos/', label: 'Infos pratiques' },
];
