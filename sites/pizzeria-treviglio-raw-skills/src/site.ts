// Toutes les données viennent de donnees.json (copie de data/restaurants/pizzeria-treviglio/donnees.json).
import d from './donnees.json';

export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const nom = d.nom;
export const devise = "Pizza vera, sapore d'Italia\u00a0!";
export const adresse = {
  rue: `${d.adresse.rue} ${d.adresse.numero}`,
  cp: d.adresse.cp,
  commune: 'Flawinne',
  complet: `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} Flawinne (Namur)`,
};
export const geo = d.geo;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${d.nom}, ${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} Flawinne`)}`;

const telAffiche = (t: string) => t.replace(/^\+32\s?/, '0').replace(/^0(\d{2}) (\d{2}) (\d{2}) (\d{2})$/, '0$1 $2 $3 $4');
export const tel = { lien: `tel:${d.telephone.replace(/\s/g, '')}`, affiche: telAffiche(d.telephone) }; // 081 57 07 90
export const mobile = { lien: `tel:${d.telephone_mobile.replace(/\s/g, '')}`, affiche: telAffiche(d.telephone_mobile) };
export const email = d.email;
export const formulaire = d.reservation.url;
export const reseaux = [
  { nom: 'Instagram', url: d.reseaux.instagram },
  { nom: 'Facebook', url: d.reseaux.facebook },
].filter((r) => r.url);

// Horaires : « 12:00-15:00, 17:30-22:00 » → [['12 h', '15 h'], ['17 h 30', '22 h']]
const heure = (h: string) => { const [H, M] = h.split(':'); return `${Number(H)}\u00a0h${M === '00' ? '' : '\u00a0' + M}`; };
export const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const horaires = jours.map((j) => {
  const v = (d.horaires as Record<string, string>)[j];
  if (!v || v === 'fermé') return { jour: j, ferme: true, services: [] as string[][] };
  return { jour: j, ferme: false, services: v.split(',').map((s) => s.trim().split('-').map(heure)) };
});
export const horaireResume = 'Du mardi au dimanche, 12\u00a0h\u00a0–\u2060\u00a015\u00a0h et 17\u00a0h\u00a030\u00a0–\u2060\u00a022\u00a0h (23\u00a0h le vendredi et le samedi) · fermé le lundi';

// Carte : noms de familles et plats normalisés (fr-BE, espaces insécables avant €).
const slug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const prix = (p: string | null) => (p ? p.replace(/\s?€/, '\u00a0€') : null);
const titres: Record<string, [string, string]> = {
  'Pizzas cuites au four à bois': ['Pizzas', 'cuites au four à bois'],
  'Salades - Insalate': ['Insalate', 'salades'],
  'Entrées froides - Antipasti': ['Antipasti', 'entrées froides'],
  'Entrées chaudes - Primi piatti': ['Primi piatti', 'entrées chaudes'],
  'Plats - Secondi': ['Secondi', 'plats'],
  'Accompagnements': ['Contorni', 'accompagnements'],
};
export const carte = d.carte.map((c) => ({
  id: slug(titres[c.categorie]?.[0] ?? c.categorie),
  titre: titres[c.categorie]?.[0] ?? c.categorie,
  sous: titres[c.categorie]?.[1] ?? '',
  plats: c.plats.map((p) => ({ nom: p.nom.replace(/\boe/g, 'œ'), description: p.description, prix: prix(p.prix) })),
}));
export const nbPlats = carte.reduce((s, c) => s + c.plats.length, 0);
export const plat = (n: string) => carte.flatMap((c) => c.plats).find((p) => p.nom === n)!;
export const specialites = d.specialites; // pizzas cuites au four à bois, ossobuco, scaloppine, frutti di mare, ravioli
export const valeurs = [
  'Produits frais, locaux ou importés d’Italie.',
  'Pâte à pizza au long repos, façonnée à la main.',
];
export const avis = d.extraits_avis.map((a) => a.texte);

export const pages = [
  { href: '', label: 'Accueil', id: 'accueil' },
  { href: 'carte/', label: 'La carte', id: 'carte' },
  { href: 'four/', label: 'Le four', id: 'four' },
  { href: 'infos/', label: 'Horaires & accès', id: 'infos' },
];

export const jsonld = (site: URL) => ({
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: d.nom,
  servesCuisine: ['Italienne', 'Pizza'],
  telephone: d.telephone,
  email: d.email,
  url: new URL(base, site).href,
  address: { '@type': 'PostalAddress', streetAddress: `${d.adresse.rue} ${d.adresse.numero}`, postalCode: d.adresse.cp, addressLocality: 'Flawinne', addressCountry: 'BE' },
  geo: { '@type': 'GeoCoordinates', latitude: d.geo.lat, longitude: d.geo.lon },
  openingHoursSpecification: horaires.filter((h) => !h.ferme).flatMap((h) =>
    ((d.horaires as Record<string, string>)[h.jour]).split(',').map((s) => {
      const [o, c] = s.trim().split('-');
      const en = { lundi: 'Monday', mardi: 'Tuesday', mercredi: 'Wednesday', jeudi: 'Thursday', vendredi: 'Friday', samedi: 'Saturday', dimanche: 'Sunday' }[h.jour];
      return { '@type': 'OpeningHoursSpecification', dayOfWeek: en, opens: o, closes: c };
    })),
  sameAs: reseaux.map((r) => r.url),
});
