// Seule source de faits : data/restaurants/pizzeria-doria/donnees.json (lu au build).
import d from '../../../../data/restaurants/pizzeria-doria/donnees.json';

export const R = d;

export const tel = d.telephone; // "+32 81 44 44 08"
export const telHref = 'tel:' + d.telephone.replace(/\s+/g, '');
export const telLocal = '081 44 44 08';
export const adresse = `${d.adresse.rue} ${d.adresse.numero}`;
export const commune = `${d.adresse.cp} Malonne`;
export const email = d.email;
export const emporterUrl = d.reservation.url;
export const facebook = d.reseaux.facebook;
export const tripadvisor = (d.reseaux.autre.match(/https?:\/\/\S+/) || [])[0];
export const osm = `https://www.openstreetmap.org/?mlat=${d.geo.lat}&mlon=${d.geo.lon}#map=18/${d.geo.lat}/${d.geo.lon}`;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${d.geo.lat},${d.geo.lon}`;

export const prix = (n) =>
  n.toLocaleString('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '\u00a0€';

// Nettoyage typographique, sans changer le sens : séparateurs, guillemets, crochets orphelins.
export function desc(p) {
  let t = p.description;
  if (!t || t === 'null') return '';
  if (t.trim().toLowerCase() === p.nom.trim().toLowerCase()) return '';
  t = t.replace(/\s+-\s+/g, ', ').replace(/”/g, '’').replace(/\]$/, '').replace(/\s*\[/g, ' (').replace(/\]/g, ')');
  if (/^[A-ZÀ-Ü\s&()]+\(/.test(t)) t = t.replace(/^[A-ZÀ-Ü\s]+\(([^)]*)\)/, '$1');
  return t.charAt(0).toUpperCase() + t.slice(1);
}

const cat = (nom) => d.carte.find((c) => c.categorie === nom);

// Casiers : ordre de lecture du restaurant (de l'entrée au digestif), numérotés comme des coffres.
export const casiers = [
  { n: '01', id: 'antipasti', titre: 'Salades & antipasti', cat: 'Salades & Antipasti' },
  { n: '02', id: 'pizzas', titre: 'Pizzas', cat: 'Pizzas' },
  { n: '03', id: 'pasta', titre: 'Pasta', cat: 'Pasta' },
  { n: '04', id: 'viandes', titre: 'Viandes', cat: 'Viandes' },
  { n: '05', id: 'midi', titre: 'Le midi', cat: null },
  { n: '06', id: 'desserts', titre: 'Glaces & desserts', cat: 'Glaces & Desserts' },
  { n: '07', id: 'cafe', titre: 'Café', cat: 'Café' },
  { n: '08', id: 'aperitifs', titre: 'Apéritifs', cat: 'Apéritifs' },
  { n: '09', id: 'bieres', titre: 'Bières', cat: 'Bières' },
  { n: '10', id: 'softs', titre: 'Softs', cat: 'Softs' },
  { n: '11', id: 'digestifs', titre: 'Digestifs', cat: 'Digestifs' },
  { n: '12', id: 'vins', titre: 'Vins', cat: null, page: 'vins/' },
].map((c) => ({ ...c, plats: c.cat ? cat(c.cat).plats : [] }));

export const casier = (id) => casiers.find((c) => c.id === id);
export const vinsBouteilles = cat('Vins (bouteilles 75 cl)').plats;
export const vinsVerre = cat('Vins au verre et pichets').plats;

// Suggestions de novembre 2026 (menus[0]) : on découpe la phrase source en 3 plats.
const sugg = d.menus[0].description.split(' Source')[0];
export const suggestions = [
  { nom: 'Pizza aux cèpes', prix: 18, desc: 'Cèpes, fior di latte, saucisse au fenouil, speck, copeaux de parmesan' },
  { nom: 'Risotto aux cèpes', prix: 20, desc: 'Préparé à la commande, 30 minutes' },
  { nom: 'Panna cotta', prix: 8, desc: 'Fruits des bois, chocolat blanc, zeste de citron' },
];

// Cornets et paninis (menus[1]) : lus depuis la phrase source.
function lire(seg) {
  return seg.split(/,\s(?=[a-zéè])/).map((x) => {
    const m = x.trim().match(/^(.*)\s(\d+(?:,\d+)?)\s€\.?$/);
    return m ? { nom: m[1].replace(/-/g, ', '), prix: parseFloat(m[2].replace(',', '.')) } : null;
  }).filter(Boolean);
}
const midiTxt = d.menus[1].description;
export const cornets = lire(midiTxt.split('Cornets :')[1].split('. Paninis')[0]);
export const paninis = lire(midiTxt.split('Paninis :')[1]);
export const offreEmporter = 'Pour toute commande à emporter à partir de 50\u00a0€, une bouteille offerte.';

export const avis = d.extraits_avis;

export const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
export function plages(j) {
  const v = d.horaires[j];
  if (!v || v === 'fermé') return { midi: null, soir: null, ferme: true };
  const parts = v.split(',').map((s) => s.trim().replace(/-/g, '–').replace(/:/g, 'h').replace(/h00/g, 'h'));
  const midi = parts.find((p) => parseInt(p) < 17) || null;
  const soir = parts.find((p) => parseInt(p) >= 17) || null;
  return { midi, soir, ferme: false };
}
