import carteBrute from './carte.json';
import { typo, slug } from '../lib/typo';

// Source : data/restaurants/pizzeria-de-boninne/donnees.json et dossier.md (30/11/2026). Rien d'inventé.
export const resto = {
  nom: 'La Dolce Vita',
  lieu: 'Boninne',
  baseline: 'Des pizzas cuites au feu de bois',
  rue: 'Route d’Hannut 242',
  ville: '5021 Boninne (Namur)',
  tel: '081 21 11 13',
  telHref: 'tel:081211113',
  facebook: 'https://www.facebook.com/profile.php?id=100063496124351',
  itineraire: 'https://www.google.com/maps/dir/?api=1&destination=Route+d%27Hannut,+242,+5021+Boninne,+Belgique',
  anciennete: 'plus de dix ans', // ancienneté du site d'origine, non datée : formulation neutre
};

export const horaires = [
  { jour: 'Lundi', h: null },
  { jour: 'Mardi', h: ['12 h 00 à 14 h 00', '18 h 00 à 22 h 00'] },
  { jour: 'Mercredi', h: ['12 h 00 à 14 h 00', '18 h 00 à 22 h 00'] },
  { jour: 'Jeudi', h: ['12 h 00 à 14 h 00', '18 h 00 à 22 h 00'] },
  { jour: 'Vendredi', h: ['12 h 00 à 14 h 00', '18 h 00 à 22 h 00'] },
  { jour: 'Samedi', h: ['12 h 00 à 14 h 00', '18 h 00 à 22 h 00'] },
  { jour: 'Dimanche', h: null },
];
export const feries = 'Les jours fériés, fermé le midi uniquement';

export const pdfs = [
  { titre: 'À emporter', texte: 'Pour tout plat emporté, une canette offerte. Emballage 1,50 €.', fichier: 'emporter.pdf' },
  { titre: 'Sur place', texte: 'La carte complète du restaurant, telle que ci-dessus.', fichier: 'surplace.pdf' },
  { titre: 'Livraison', texte: 'Nos pizzas artisanales livrées à domicile.', fichier: 'livraison.pdf' },
];

export const valeurs = ['Four à bois traditionnel', 'Ingrédients frais', 'Recettes authentiques'];

const prixNum = (p: string) => parseFloat(p.replace(',', '.').replace(/[^\d.]/g, '')) || 0;

export const carte = (carteBrute as any[]).map((c) => {
  const m = c.categorie.match(/^(.*?)\s*\((.*)\)\s*$/);
  const titre = typo(m ? m[1] : c.categorie);
  const note = m ? typo(m[2]) : null;
  const plats = c.plats.map((p: any) => ({
    nom: typo(p.nom),
    description: p.description ? typo(p.description) : '',
    prix: typo(p.prix),
    nouveau: /nouveau/i.test(p.description || ''),
  }));
  const prix = c.plats.map((p: any) => prixNum(p.prix)).filter((n: number) => n > 0);
  const min = Math.min(...prix);
  return { id: slug(titre), titre, note, plats, des: typo(`${min.toFixed(2)} €`) };
});
