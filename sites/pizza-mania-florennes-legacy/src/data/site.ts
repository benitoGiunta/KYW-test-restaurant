// Faits de Pizza Mania Florennes, tous tirés de data/restaurants/pizza-mania-florennes/ (donnees.json, dossier.md).
// Rien d'inventé : ce qui manque (e-mail, zone de livraison) est un slot `.fill` dans les pages, listé dans ETAT.md.
import { carte } from './carte';

export { carte };

const NBSP = ' ';

export const site = {
  nom: 'Pizza Mania',
  enseigne: 'Pizza Mania Florennes',
  ville: 'Florennes',
  adresse: { rue: 'Place Baurain 3', cp: '5620', commune: 'Florennes' },
  telephone: { affiche: `+32${NBSP}71${NBSP}71${NBSP}28${NBSP}92`, href: 'tel:+3271712892' },
  commande: 'https://www.takeaway.com/be-en/menu/pizza-mania-florennes',
  facebook: 'https://www.facebook.com/profile.php?id=61556262104429',
  siteActuel: 'https://www.pizzamania-florennes.be',
  bce: '0684968072',
  tva: 'BE0684968072',
  // Site client /contact : 17:30 à 22:00 tous les jours. (Facebook parle de lundi à samedi : à confirmer.)
  jours: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'] as const,
  ouverture: '17:30',
  fermeture: '22:00',
  // Takeaway, page /review du site client, relevé le 11/12/2026.
  avis: { note: '4,5', sur: '5', nombre: 92, source: 'Takeaway.com', releve: '11 décembre 2026' },
  extraits: [
    { texte: 'pizza délicieuses et Bien garnies. idem pour les pennes scampis. le restaurant a bien respecté les commentaires notifié sur la commande', auteur: 'Marie', date: '2026-12-05', affichee: '5 décembre 2026' },
    { texte: 'Livraison rapide, livreur au top !', auteur: 'Tomy', date: '2026-11-18', affichee: '18 novembre 2026' },
    { texte: 'Encore une fois dans les temps et délicieux. Impeccable !', auteur: 'Jean', date: '2026-10-31', affichee: '31 octobre 2026' },
    { texte: 'Rapide comme d’hab', auteur: 'Justinien', date: '2026-10-29', affichee: '29 octobre 2026' },
    { texte: 'les pizzas sont bonnes, par contre j ai attendu 2 hrs d attente pour 2 pizzas. je trouve ça un peu long.', auteur: 'Van', date: '2026-10-28', affichee: '28 octobre 2026' },
    { texte: 'Commande passée après midi pour une livraison 18h15, livreur arrive à 19h39 avec une commande incomplète !', auteur: 'Natcha', date: '2026-10-28', affichee: '28 octobre 2026' },
  ],
  // Photos de remplacement (bibliothèque Hallmark), à remplacer par celles du restaurant.
  photos: {
    four: {
      src: 'photos/four-pizza-1600.webp', src800: 'photos/four-pizza-800.webp', w: 1600, h: 1067,
      alt: 'Une pizzaïola enfourne une pizza sur une longue pelle dans un four à pierre',
      attendu: 'une photo du four, du comptoir ou d’une pizza du restaurant',
      credit: { nom: 'Øyvind Holmstad', url: 'https://commons.wikimedia.org/wiki/File:Pizza_baker_woman_stone_oven_2.jpg', licence: 'CC BY-SA 4.0' },
    },
    pate: {
      src: 'photos/pate-mains-1600.webp', src800: 'photos/pate-mains-800.webp', w: 1600, h: 1068,
      alt: 'Des mains pétrissent une pâte sur une table farinée',
      attendu: 'une photo de la préparation des pâtes ou des pizzas du restaurant',
      credit: { nom: 'Shixart1985', url: 'https://commons.wikimedia.org/wiki/File:Baker_woman%27s_hands_kneading_bread_dough.jpg', licence: 'CC BY 2.0' },
    },
  },
};

export function prix(n: number): string {
  const [e, d] = n.toFixed(2).split('.');
  return d === '00' ? `${e}${NBSP}€` : `${e},${d}${NBSP}€`;
}

export function heure(h: string): string {
  return h.replace(':', `${NBSP}h${NBSP}`);
}

export const pizzas = carte.filter((c) => c.nom.startsWith('Pizzas'));
export const autres = carte.filter((c) => !c.nom.startsWith('Pizzas') && c.id !== 'mini-mania');
export const miniMania = {
  nom: 'Mini Mania',
  prix: 8.9,
  description: 'Pizza sauce tomate et mozzarella, 2 ingrédients au choix, jus Capri-Sun, surprise. Le menu enfant.',
};
export const nbPizzas = pizzas.reduce((n, c) => n + c.plats.length, 0);
export const prixMini = Math.min(...pizzas.flatMap((c) => c.plats.map((p) => p.prix)));
export const prixMaxi = Math.max(...pizzas.flatMap((c) => c.plats.map((p) => p.prix)));
