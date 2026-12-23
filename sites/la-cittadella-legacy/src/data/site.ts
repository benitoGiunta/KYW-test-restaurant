// Données réelles : data/restaurants/la-cittadella/donnees.json et site-actuel (17/12/2026). Rien d'inventé.
const nb = '\u00a0';
export const heure = (h: number, m: number) => `${h}${nb}h${nb}${String(m).padStart(2, '0')}`;
export const plage = (a: [number, number], b: [number, number]) => `${heure(...a)} à ${heure(...b)}`;
export const site = {
  nom: 'La Cittadella Pizzeria',
  court: 'La Cittadella',
  tel: `+32${nb}81${nb}51${nb}27${nb}04`,
  telHref: 'tel:+3281512704',
  adresse: { rue: 'Avenue des Combattants 2', cp: '5000', ville: 'Namur' },
  facebook: 'https://www.facebook.com/LaCittadellaPizzeria',
  origine: 'https://www.cittadellapizzeria-srl.be',
  maps: 'https://www.google.com/maps?q=50.468138,4.85688',
  code: 'ECO-10',
};
// Liens du site d'origine (module de commande et de réservation GloriaFood) : destination conservée.
export const externe = {
  commander: `${site.origine}/menu`,
  reserver: `${site.origine}/reservations-de-tables`,
  avance: `${site.origine}/commandez-en-avance`,
};
export const nav = [
  { label: 'La carte', href: 'la-carte/' },
  { label: 'Livraison', href: 'livraison/' },
  { label: 'Offres spéciales', href: 'offres-speciales/' },
  { label: 'Contact', href: 'contact/' },
];
const midi: [string, string] = [plage([10, 30], [14, 15]), 'midi'];
const soir = plage([17, 0], [22, 45]);
// jour, midi, soir (null = fermé). Source : page /contact du site d'origine ; trois sources divergent (a_verifier).
export const jours: { jour: string; midi: string | null; soir: string | null }[] = [
  { jour: 'lundi', midi: midi[0], soir },
  { jour: 'mardi', midi: midi[0], soir },
  { jour: 'mercredi', midi: null, soir: null },
  { jour: 'jeudi', midi: midi[0], soir },
  { jour: 'vendredi', midi: midi[0], soir },
  { jour: 'samedi', midi: null, soir },
  { jour: 'dimanche', midi: midi[0], soir },
];
export const zones = [
  { zone: 'Première zone', minimum: 14, frais: 0 },
  { zone: 'Deuxième zone', minimum: 22, frais: 3 },
  { zone: 'Troisième zone', minimum: 40, frais: 5 },
];
export const quartiers = ['Jambes', 'Saint-Marc', 'Vedrin', 'Bouge', 'Dave', 'Champion', 'Erpent', 'Belgrade', 'Flawinne', 'Wierde', 'Wépion', 'Malonne', 'Suarlée', 'Temploux', 'Marchovelette (Fernelmont)'];
export const euro = (n: number) => `${String(n).replace('.', ',')}${nb}€`;
