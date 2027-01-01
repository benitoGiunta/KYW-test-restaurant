// Toutes les données du site viennent de data/restaurants/de-vous-a-nous/donnees.json (aucune invention).
import R from '../../../data/restaurants/de-vous-a-nous/donnees.json';

export { R };
export const nom = R.nom; // « De Vous à Nous »
export const commune = R.adresse.commune;
export const adresse = `${R.adresse.rue} ${R.adresse.numero}`;
export const adresseComplete = `${adresse}, ${R.adresse.cp} ${commune}`;
export const telAffiche = R.telephone; // 071 47 47 03
export const telLien = 'tel:+32' + R.telephone.replace(/\s/g, '').replace(/^0/, '');
export const email = R.email;
export const facebook = R.reseaux.facebook;
export const maps = `https://www.google.com/maps/search/?api=1&query=${R.geo.lat},${R.geo.lon}`;
export const chef = R.equipe[0]; // François Duvivier, chef-patron

// Catégories : on retire les notes de méthode entre parenthèses (R14).
const propre = (s: string) => s.replace(/\s*\(.*\)\s*$/, '').trim();
const fr = (s: string | null) => (s ? s.replace(/\s+–\s+/g, ' · ').replace(/'/g, '’') : null);
export const carte = R.carte.map((c, i) => ({
  id: ['entrees', 'plats', 'desserts', 'bulles'][i] ?? `rubrique-${i}`,
  titre: propre(c.categorie),
  plats: c.plats.map((p) => ({ nom: p.nom.replace(/'/g, '’'), description: fr(p.description), prix: p.prix })),
}));

// Menu Dégustation : lignes de donnees.json, libellés raccourcis pour l'affichage.
const M = R.menus;
export const menu = {
  uneEntree: M[0].prix, // 45 €
  deuxEntrees: M[1].prix, // 52 €
  vinsUne: M[2].prix, // 22 €
  vinsDeux: M[3].prix, // 27 €
  fromages: M[4].prix, // 12 € de supplément (16 € avec sélection de vins)
  // Composition, d'après M[0].description
  temps: [
    { titre: 'Entrée', choix: ['Foie gras de canard au torchon maison', 'L’œuf parfait'] },
    { titre: 'Seconde entrée', choix: ['Noix de Saint-Jacques rôties', 'Ravioles ouvertes de faisan'] },
    { titre: 'Plat', choix: ['Filet de biche (+4 €)', 'Bar de ligne'] },
    { titre: 'Dessert', choix: ['La poire façon tiramisu', 'Fromages affinés'] },
  ],
};

// Horaires : seuls les jours et les services (midi / soir) sont sûrs (site + Michelin) ;
// les heures précises ne sont pas confirmées, elles ne sont jamais affichées (R14).
const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const horaires = jours.map((j) => {
  const v = (R.horaires as Record<string, string>)[j] || '';
  return { jour: j, midi: /12:/.test(v), soir: /19:/.test(v) };
});
export const horairesLigne = 'Mercredi à vendredi midi et soir · samedi soir · dimanche midi · fermé lundi et mardi';
export const valeurs = R.valeurs;
