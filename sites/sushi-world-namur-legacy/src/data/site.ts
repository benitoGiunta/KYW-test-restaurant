import carteBrute from './carte.json';
import tailles from './photo-sizes.json';

export const resto = {
  nom: 'Sushi World',
  ville: 'Namur',
  adresse: { rue: 'Rue de la Monnaie', numero: '12', cp: '5000', commune: 'Namur' },
  tel: '081/614132',
  telHref: 'tel:+3281614132',
  email: 'info@sushiworld.be',
  zenchef: 'https://bookings.zenchef.com/results?rid=379530&pid=1001',
  commande: 'https://www.sushiworld.be/menu',
  panier: 'https://sushiworld.foxycart.com/cart',
  instagram: 'https://www.instagram.com/sushiworldbe/',
  site: 'https://www.sushiworld.be',
  restaurants: 'https://www.sushiworld.be/franchisenos-restaurants',
  carteCadeau: 'https://www.sushiworld.be/cartes-cadeaux',
  franchise: 'https://www.sushiworld.be/franchise',
};

// Horaires du dossier : lundi à samedi 11:30-21:30, dimanche fermé (à confirmer).
export const horaires = [
  { jour: 'Lundi', ouvert: true }, { jour: 'Mardi', ouvert: true }, { jour: 'Mercredi', ouvert: true },
  { jour: 'Jeudi', ouvert: true }, { jour: 'Vendredi', ouvert: true }, { jour: 'Samedi', ouvert: true },
  { jour: 'Dimanche', ouvert: false },
];
export const plage = '11\u00a0h\u00a030 à 21\u00a0h\u00a030';

export const autresRestaurants = ['Gerpinnes', 'Bruxelles', 'Nivelles', 'Louvain-la-Neuve', 'Liège', 'Gosselies'];

export const prix = (n: number) => `${n.toFixed(2).replace('.', ',').replace(',00', '')}\u00a0€`;
// Hallmark · reworded "Tulipe Truffe – Parmesan 🎄" to "Tulipe Truffe, Parmesan" · 19 (demi-cadratin) et emoji hors phrase
const sansEmoji = (s: string) => s.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu, '').replace(/\s[\u2013\u2014]\s/g, ', ').replace(/\s+/g, ' ').trim();
const slug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const carte = carteBrute.carte.map((c) => ({
  nom: c.categorie,
  id: slug(c.categorie),
  plats: c.plats.map((p) => ({ nom: sansEmoji(p.nom), description: p.description, prix: p.prix })),
  dès: Math.min(...c.plats.map((p) => p.prix)),
}));
export const menus = carteBrute.menus.map((m) => ({ nom: m.nom, prix: m.prix }));

export const photo = (n: string) => {
  const t = (tailles as Record<string, number[]>)[n];
  return { src: `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}photos/${n}.webp`, width: t[0], height: t[1] };
};
