// Toutes les données viennent de data/restaurants/parfums-d-asie/donnees.json (source unique, lue au build).
import d from '../../../data/restaurants/parfums-d-asie/donnees.json';

export const nom = d.nom;
export const cuisine = 'cuisine chinoise et thaïlandaise';
export const adresse = d.adresse;
export const adresseTexte = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} Namur`;
export const quartier = 'Salzinnes';
export const geo = d.geo;
export const email = d.email;
export const telIntl = d.telephone; // +32 81 73 88 22
export const tel = '0' + d.telephone.replace(/^\+32\s*/, ''); // 081 73 88 22
export const telHref = 'tel:' + d.telephone.replace(/\s/g, '');
export const facebook = d.reseaux.facebook;
export const avis = d.avis;
export const specialites = d.specialites;
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${d.geo.lat},${d.geo.lon}`;

const nbsp = '\u00a0';
export const prix = (p) => (p == null ? '' : p.toFixed(2).replace('.', ',') + nbsp + '€');
const heure = (h) => { const [H, M] = h.split(':'); return `${Number(H)}${nbsp}h${M === '00' ? '' : nbsp + M}`; };
const plage = (s) => { const [a, b] = s.trim().split('-'); return `${heure(a)} – ${heure(b)}`; };

// Carte : « 40. Canard laqué Pékinois » → { num: '40', nom: 'Canard laqué pékinois', prix }
const casse = (s) => s.replace(/Pékinois/g, 'pékinois').replace(/\s+/g, ' ').trim();
export const carte = d.carte.map((f, i) => ({
  id: ['potages', 'hors-d-oeuvre', 'vapeur', 'volailles', 'viandes', 'fruits-de-mer', 'nouilles-riz', 'legumes', 'boissons'][i] || `famille-${i}`,
  nom: f.categorie.replace('Fruits de Mer', 'Fruits de mer').replace("Hors d'œuvres", "Hors-d'œuvre"),
  plats: f.plats.map((p) => {
    const m = p.nom.match(/^(\d+[A-Za-z]?)\.\s*(.*)$/);
    return { num: m ? m[1].toUpperCase() : null, nom: casse(m ? m[2] : p.nom).replace('légumes sauté', 'légumes sautés'), prix: p.prix };
  }),
}));
// Seuls les plats numérotés comptent comme « plats » ; les boissons (sans numéro) sont annoncées à part.
export const nbPlats = carte.reduce((t, f) => t + f.plats.filter((p) => p.num).length, 0);
export const nbBoissons = carte.reduce((t, f) => t + f.plats.filter((p) => !p.num).length, 0);
const tous = carte.flatMap((f) => f.plats);
export const plat = (num) => tous.find((p) => p.num === num);

// Spécialités nommées par donnees.json, reliées à leur ligne de carte quand elle existe.
export const signatures = [
  { titre: 'Canard laqué pékinois', ligne: plat('40') },
  { titre: 'Bœuf sauté à la sauce teppan', ligne: plat('62A') },
  { titre: 'Spécialité aux 4 couleurs', ligne: plat('26'), note: 'À la vapeur : ha kao, siu mai, fan kou, raviolis shanghaïens' },
  { titre: 'Rouleaux de printemps thaïs', ligne: plat('15'), note: '3 pièces' },
];

// Menus : lettre du médaillon + composition (développée sur la carte seulement).
const lettres = { 'Menu A': 'A', 'Menu B': 'B', 'Menu D': 'D', 'Menu thaïlandais': 'T', 'Lunch (sur place)': 'L', 'Lunch (à emporter)': 'L' };
export const menus = d.menus.filter((m) => !m.placeholder).map((m) => ({
  nom: m.nom.replace('Lunch (sur place)', 'Lunch sur place').replace('Lunch (à emporter)', 'Lunch à emporter'),
  lettre: lettres[m.nom] || m.nom[0],
  prix: m.prix,
  pour: /2 personnes/.test(m.description) ? 'pour deux' : 'par personne',
  description: m.description.replace(/^Par personne\.\s*/, '').replace(/^Pour 2 personnes \(minimum 2\)\.\s*/, 'Pour deux personnes au minimum. '),
}));

// Horaires (site du restaurant, tels que donnés par donnees.json).
const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
export const horaires = jours.map((j) => {
  const v = d.horaires[j] || '';
  const note = (v.match(/\(([^)]+)\)/) || [])[1] || null;
  const plages = v.replace(/\([^)]*\)/, '').split(',').map((s) => s.trim()).filter(Boolean);
  const midi = plages.find((p) => Number(p.split(':')[0]) < 16);
  const soir = plages.find((p) => Number(p.split(':')[0]) >= 16);
  return { jour: j, midi: midi ? plage(midi) : null, soir: soir ? plage(soir) : null, note };
});
export const horairesLigne = `Tous les jours ${plage('11:30-14:30')} et ${plage('17:30-23:00')}, le mardi le soir seulement, sauf jour férié`;
