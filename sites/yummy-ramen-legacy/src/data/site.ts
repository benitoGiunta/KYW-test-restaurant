// Données réelles : data/restaurants/yummy-ramen/ (donnees.json, dossier.md, site-actuel/). Rien d'inventé.
import carteBrute from './carte.json';

export const nom = 'Yummy Ramen';
export const slugSite = 'yummy-ramen';
export const origine = 'https://www.yummyramen.be';
export const commande = `${origine}/bestellen/`;
export const carteImprimee = `${origine}/f1/menu_2024.jpg`;
export const tel = { affiche: '081 43 50 06', href: 'tel:+3281435006' };
export const adresse = { rue: 'Rue de Bruxelles 26', ville: '5000 Namur' };
export const carteMaps = 'https://www.google.com/maps?q=50.46557,4.86039';
export const facebook = 'https://www.facebook.com/p/yummy-ramen-100087011527578/';
// Facts absent du dossier : aucun e-mail public, aucun réseau autre que Facebook.
export const horaires = [
  { jour: 'Lundi', ferme: true, note: 'fermé, sauf jours fériés' },
  { jour: 'Mardi', creneaux: ['12:00 à 15:30', '18:00 à 22:30'] },
  { jour: 'Mercredi', creneaux: ['12:00 à 15:30', '18:00 à 22:30'] },
  { jour: 'Jeudi', creneaux: ['12:00 à 15:30', '18:00 à 22:30'] },
  { jour: 'Vendredi', creneaux: ['12:00 à 15:30', '18:00 à 22:30'] },
  { jour: 'Samedi', creneaux: ['12:00 à 15:30', '18:00 à 22:30'] },
  { jour: 'Dimanche', creneaux: ['12:00 à 15:30', '18:00 à 22:30'] },
];

const typo = (s: string) => s.replace(/'/g, '’').replace(/oeuf/g, 'œuf').replace(/boeuf/g, 'bœuf').replace(/Oeuf/g, 'Œuf').replace(/Mochi glace\b/g, 'Mochi glacé').replace(/ €/g, ' €').replace(/ ([:;!?])/g, ' $1');
type Plat = { nom: string; description: string | null; prix: string | null; placeholder: boolean };
const cat = (n: string): { categorie: string; plats: Plat[] } => (carteBrute as any[]).find((c) => c.categorie.startsWith(n));
const plats = (n: string) => cat(n).plats.map((p) => ({ nom: typo(p.nom), description: p.description ? typo(p.description) : null, prix: p.prix ? typo(p.prix) : null, placeholder: p.placeholder }));

// Switcher de la carte : cinq panneaux, les sept catégories du dossier regroupées (rien de supprimé).
export const carte = [
  { id: 'ramen', titre: 'Ramen', blocs: [{ titre: null, plats: plats('Ramen') }, { titre: 'Nouilles', plats: plats('Nouilles') }, { titre: 'Suppléments', plats: plats('Suppléments') }] },
  { id: 'menus', titre: 'Menus', blocs: [{ titre: 'Menus A à E, un ramen et un accompagnement', plats: plats('Menus') }] },
  { id: 'accompagnements', titre: 'Accompagnements', blocs: [{ titre: null, plats: plats('Accompagnements') }] },
  { id: 'desserts', titre: 'Desserts', blocs: [{ titre: null, plats: plats('Desserts') }] },
  { id: 'boissons', titre: 'Boissons', blocs: [{ titre: null, plats: plats('Boissons') }] },
];

export const prixMini = '9,80 €'; // ramen tonkotsu et shoyu (carte 2024)

// Avis repris mot pour mot du dossier (Takeaway, yummyramennamur.be/review) : à vérifier avec le client.
export const avis = [
  { texte: 'C’est délicieux et ce fut prêt même à l’avance.', auteur: 'Fanny', date: '04/10/2026' },
  { texte: 'Un régal, de nouveau ! Livraison rapide.', auteur: 'Dimitri', date: '04/05/2026' },
  { texte: 'Délicieux, bien chaud, pile poil à l’heure !', auteur: 'Jean-Jacques', date: '19/04/2026' },
];

// Photos : la première est celle du client (site d'origine, menu1-min.jpg) ; les trois suivantes ont un rendu de banque d'images, à confirmer.
export const photos = {
  hero: { src: 'photos/01-ramen-signature.jpg', alt: 'Bol de ramen garni de nori, d’œuf mollet et de ciboule', w: 1000, h: 1000 },
  plates: [
    { src: 'photos/02-gyoza.jpg', alt: 'Gyoza poêlés dans une assiette blanche', legende: 'Gyoza', w: 1000, h: 1000 },
    { src: 'photos/03-tempura.jpg', alt: 'Tempura de crevettes et de légumes', legende: 'Tempura', w: 1000, h: 1000 },
    { src: 'photos/04-yakitori.jpg', alt: 'Brochettes yakitori laquées', legende: 'Yakitori', w: 1000, h: 1000 },
  ],
};
