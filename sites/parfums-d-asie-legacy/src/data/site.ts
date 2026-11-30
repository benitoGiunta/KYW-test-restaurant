// Données réelles : data/restaurants/parfums-d-asie/donnees.json et site d'origine (parfums-dasie.be).
export const resto = {
  nom: 'Parfums d’Asie',
  cuisine: 'chinoise et thaïlandaise',
  rue: 'Rue Patenier 11',
  ville: '5000 Namur-Salzinnes',
  tel: '081 73 88 22',
  telHref: 'tel:+3281738822',
  email: 'parfums.dasie.namur@gmail.com',
  facebook: 'https://www.facebook.com/ParfumDAsieNamur',
  commander: 'https://parfumsdasie.be',
  geo: { lat: 50.46412, lon: 4.845711 },
  maps: 'https://www.google.com/maps/search/?api=1&query=50.46412,4.845711',
};
// 0 = dimanche (Date.getDay). Mardi : midi fermé, sauf jours fériés (site d'origine).
const midi = '11 h 30 à 14 h 30', soir = '17 h 30 à 23 h 00';
export const horaires = [
  { jour: 'Lundi', n: 1, midi, soir }, { jour: 'Mardi', n: 2, midi: null, soir },
  { jour: 'Mercredi', n: 3, midi, soir }, { jour: 'Jeudi', n: 4, midi, soir },
  { jour: 'Vendredi', n: 5, midi, soir }, { jour: 'Samedi', n: 6, midi, soir }, { jour: 'Dimanche', n: 0, midi, soir },
];
export const euro = (p: number) => p.toLocaleString('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/ /g, ' ') + ' €';
export const menus = [
  { nom: 'Menu A', prix: 14.8, par: 'par personne', lignes: ['Potage piquant ou croquettes de soja au poulet', 'Plat au choix : n° 31 poulet au curry, 34 poulet à l’ananas, 52 dés de porc sauce aigre-douce, 100 chop suey au poulet'] },
  { nom: 'Menu B', prix: 16.8, par: 'par personne', lignes: ['Potage maïs et crabe, brochette de porc et loempia', 'Plat au choix : n° 32 poulet sauce Gon-Bao, 54 boulettes de porc façon du chef, 55 bœuf aux oignons, 102 chop suey au bœuf'] },
  { nom: 'Menu thaïlandais', prix: 22, par: 'par personne', lignes: ['Potage piquant aux scampis et à la citronnelle, rouleaux de printemps thaï', 'Plat au choix : n° 45 canard laqué au curry et noix de coco, 72A scampis aux 5 parfums, 59 émincé de bœuf aux légumes'] },
  { nom: 'Menu D', prix: 40, par: 'pour deux, minimum 2 personnes', lignes: ['Potage de raviolis chinois, hors-d’œuvre variés 4 couleurs', 'Cinq spécialités : dés de poulet aigre-doux, bœuf sauté sauce pimentée, scampis aux noix de cajou, canard aux champignons parfumés et pousses de bambou, riz sauté cantonnais'] },
];
export const lunch = { sur: 9, emporter: 8, plats: '28, 30, 31, 33, 50, 51, 53, 56, 58, 62, 90, 91, 95, 96, 98' };
