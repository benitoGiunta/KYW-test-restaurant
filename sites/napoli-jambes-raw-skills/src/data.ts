// Toutes les données viennent de data/restaurants/napoli-jambes/donnees.json (aucune invention).
import R from '../../../data/restaurants/napoli-jambes/donnees.json';

export { R };
export const nom = R.nom; // « Pizzeria Napoli Jambes »
export const telAffiche = R.telephone; // 081 30 45 51
export const telLien = 'tel:+32' + R.telephone.replace(/\s/g, '').replace(/^0/, '');
export const commande = R.reservation.url as string; // commande en ligne (Takeaway.com)
export const rue = `${R.adresse.rue} ${R.adresse.numero}`;
export const localite = `${R.adresse.cp} Jambes`;
export const adresse = `${rue}, ${localite}`;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${R.geo.lat},${R.geo.lon}`;
export const note = { valeur: R.avis.takeaway.note as number, nombre: R.avis.takeaway.nombre as number };

/** 13.5 → « 13,50 € » (fr-BE) */
export const prix = (p: number | null | undefined) =>
  p == null ? '' : p.toLocaleString('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '\u00a0€';
/** « 11:30 » → « 11 h 30 » */
export const heure = (h: string) => { const [a, b] = h.split(':'); return `${Number(a)}\u00a0h\u00a0${b}`; };

// ——— Horaires (site client, page /contact) ———
export const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export type Creneau = { de: string; a: string };
export const horaires = JOURS.map((j) => {
  const brut = (R.horaires as Record<string, string | null>)[j] ?? '';
  const creneaux: Creneau[] = brut.split(',').map((s) => s.trim()).filter(Boolean).map((s) => { const [de, a] = s.split('-'); return { de, a }; });
  const midi = creneaux.find((c) => Number(c.de.split(':')[0]) < 15) ?? null;
  const soir = creneaux.find((c) => Number(c.de.split(':')[0]) >= 15) ?? null;
  return { jour: j, midi, soir, creneaux };
});
export const plage = (c: Creneau | null) => (c ? `${heure(c.de)} – ${heure(c.a)}` : '');
export const horairesLigne = 'Midi du lundi au vendredi, soir tous les jours jusqu’à 21\u00a0h\u00a045 (23\u00a0h\u00a030 le vendredi et le samedi)';

// ——— Carte ———
const propre = (s: string | null | undefined) => {
  if (!s) return '';
  let t = s.replace(/\s+,/g, ',').replace(/,(?=\S)/g, ', ').replace(/\s{2,}/g, ' ').trim()
    .replace(/\boeufs\b/g, 'œufs').replace(/\bboeufs\b/g, 'bœufs').replace(/\bboeuf\b/g, 'bœuf')
    .replace(/carpaccio de bœufs/g, 'carpaccio de bœuf').replace(/(lardons|4 fromages) oignons/g, '$1, oignons')
    .replace(/(\p{L})'/gu, '$1’');
  t = t.charAt(0).toUpperCase() + t.slice(1).replace(/\bMozzarella\b/g, 'mozzarella');
  if (!/[.!?]$/.test(t)) t += '.';
  return t;
};
const nomPropre = (s: string) => s.replace('Moeleux', 'Moelleux').replace(/(\p{L})'/gu, '$1’').replace(/\s+/g, ' ').trim();
const sansPizza = (s: string) => { const t = s.replace(/^Pizza\s+/i, ''); return t.charAt(0).toUpperCase() + t.slice(1); };
const cle = (s: string) => s.toLowerCase().replace('di polo', 'di pollo');

type Plat = { nom: string; description: string | null; prix: number | null };
// Artefact de la capture du panier (« Votre commande » à 0,00 €) : écarté avant tous les comptes.
const estPlat = (p: Plat) => p.nom !== 'Votre commande' && p.prix !== 0;
const brute = R.carte.map((c) => ({ categorie: c.categorie, plats: (c.plats as Plat[]).filter(estPlat) }));
// Doublon de la plateforme : une « spéciale 30 cm » déjà listée dans « Pizzas 30cm » au même prix (fior di latte) est écartée.
const simples30 = new Set((brute.find((c) => c.categorie === 'Pizzas 30cm')?.plats ?? []).map((p) => `${p.nom}|${p.prix}`));
const carte = brute.map((c) => (c.categorie === 'Pizzas spéciales 30cm' ? { ...c, plats: c.plats.filter((p) => !simples30.has(`${p.nom}|${p.prix}`)) } : c));
const cat = (n: string): Plat[] => carte.find((c) => c.categorie === n)?.plats ?? [];

export type Aile = { nom: string; description: string; p30: number | null; p50: number | null };
/** Fusionne une famille 30 cm et sa jumelle 50 cm : une ligne par pizza (composant « Ailes »). */
const jumeler = (a: string, b: string): Aile[] => {
  const lignes = new Map<string, Aile>();
  for (const p of cat(a)) lignes.set(cle(p.nom), { nom: sansPizza(nomPropre(p.nom)), description: propre(p.description), p30: p.prix, p50: null });
  for (const p of cat(b)) {
    const l = lignes.get(cle(p.nom));
    if (l) l.p50 = p.prix;
    else lignes.set(cle(p.nom), { nom: sansPizza(nomPropre(p.nom)), description: propre(p.description), p30: null, p50: p.prix });
  }
  return [...lignes.values()];
};

// Libellés des boissons : [libellé brut de la plateforme, libellé affiché], dans l’ordre d’affichage (type puis format).
const BOISSONS: [string, string][] = [
  ['Eau plate 50cl', 'Eau plate 50 cl'],
  ['Eau pétillante 50cl', 'Eau pétillante 50 cl'],
  ['Eau pétillante 1L', 'Eau pétillante 1 l'],
  ['Coca-Cola Coke Soft drink 330 ml', 'Coca-Cola 33 cl'],
  ['Coca-Cola Coke Soft drink 1000 ml', 'Coca-Cola 1 l'],
  ['Coca-Cola Coke Soft drink 1500 ml', 'Coca-Cola 1,5 l'],
  ['Coca-Cola Zero Sugar Coke Soft drink 330 ml', 'Coca-Cola Zero Sugar 33 cl'],
  ['Coca-Cola Zero Coke Soft drink Pet 1500 ml', 'Coca-Cola Zero 1,5 l'],
  ['FANTA ORANGE Lemonade SLEEKCAN 330ML', 'Fanta Orange 33 cl'],
  ['Fanta Orange Lemonade PET 1000 ml', 'Fanta Orange 1 l'],
  ['Fanta Lemon Lemonade 1.5 L', 'Fanta Citron 1,5 l'],
  ['SPRITE Lemonade SLEEKCAN 330 ML', 'Sprite 33 cl'],
  ['Sprite 1 L', 'Sprite 1 l'],
  ['Sprite Lemon Lime Lemonade 1,5 L', 'Sprite 1,5 l'],
  ['Ice tea (33 cl)', 'Ice tea 33 cl'],
  ['Fuze Tea Black Tea Peach Hibiscus Iced Tea 400 ml', 'Fuze Tea pêche et hibiscus 40 cl'],
  ['Tropico (33 cl)', 'Tropico 33 cl'],
  ['Oasis Tropical', 'Oasis Tropical'],
  ['Oasis Pomme-Cassis Framboise', 'Oasis pomme, cassis, framboise'],
  ['Red bull', 'Red Bull'],
];
const brutNorm = (s: string) => s.replace(/\s+/g, ' ').trim();
const boissons = (): Aile[] => {
  const rang = (n: string) => { const i = BOISSONS.findIndex(([b]) => b === brutNorm(n)); return i < 0 ? BOISSONS.length : i; };
  return [...cat('Boissons')].sort((a, b) => rang(a.nom) - rang(b.nom))
    .map((p) => ({ nom: (BOISSONS[rang(p.nom)]?.[1] ?? nomPropre(p.nom)).replace(/ (cl|l)$/, '\u00a0$1'), description: '', p30: p.prix, p50: null }));
};

export type Famille = { id: string; titre: string; nb: number; jumelle: boolean; lignes: Aile[]; ouverte: boolean };
const simple = (n: string): Aile[] => cat(n).map((p) => ({ nom: nomPropre(p.nom), description: propre(p.description), p30: p.prix, p50: null }));

export const familles: Famille[] = [
  { id: 'pizzas', titre: 'Pizzas', nb: cat('Pizzas 30cm').length + cat('Pizzas 50cm').length, jumelle: true, lignes: jumeler('Pizzas 30cm', 'Pizzas 50cm'), ouverte: true },
  { id: 'speciales', titre: 'Pizzas spéciales', nb: cat('Pizzas spéciales 30cm').length + cat('Pizzas spéciales 50cm').length, jumelle: true, lignes: jumeler('Pizzas spéciales 30cm', 'Pizzas spéciales 50cm'), ouverte: false },
  { id: 'pates', titre: 'Pâtes', nb: cat('Pâtes').length, jumelle: false, lignes: simple('Pâtes'), ouverte: false },
  { id: 'pains', titre: 'Pains', nb: cat('Pains').length, jumelle: false, lignes: simple('Pains'), ouverte: false },
  { id: 'salades', titre: 'Salades', nb: cat('Salades').length, jumelle: false, lignes: simple('Salades'), ouverte: false },
  { id: 'desserts', titre: 'Desserts maison', nb: cat('Desserts maison').length, jumelle: false, lignes: simple('Desserts maison'), ouverte: false },
  { id: 'boissons', titre: 'Boissons', nb: cat('Boissons').length, jumelle: false, lignes: boissons(), ouverte: false },
];
export const nbReferences = carte.reduce((s, c) => s + c.plats.length, 0); // 142, doublon écarté
export const nbPrix = carte.reduce((s, c) => s + c.plats.filter((p) => p.prix != null).length, 0);

// Signatures citées par la carte et par donnees.json (specialites) : tartiflette, parma, carpaccio, hamburger cheese.
const sp = familles[1].lignes;
export const signatures = ['Tartiflette', 'Parma', 'Carpaccio', 'Hamburger cheese']
  .map((n) => sp.find((l) => l.nom.toLowerCase() === n.toLowerCase()))
  .filter((l): l is Aile => Boolean(l));
export const desserts = familles[5].lignes;
export const pizzaDes = Math.min(...familles[0].lignes.map((l) => l.p30 ?? 99));

// Avis réel (Takeaway.com via le site client) : extrait de la citation du 16/11/2026, coupé avant « A recommander++++ ».
const brut = R.extraits_avis.find((a) => a.date === '2026-11-16' && a.texte.startsWith('Livraison'))!;
export const citation = {
  texte: brut.texte.split('!!')[0].trim() + '\u00a0!!',
  date: new Date(brut.date).toLocaleDateString('fr-BE', { day: 'numeric', month: 'long', year: 'numeric' }),
};
