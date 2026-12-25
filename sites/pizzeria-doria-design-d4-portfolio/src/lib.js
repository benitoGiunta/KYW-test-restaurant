// Données et mises en forme. Seule source des faits : data/restaurants/pizzeria-doria/donnees.json.
import d from '../../../data/restaurants/pizzeria-doria/donnees.json';

export const data = d;
export const telHref = 'tel:' + d.telephone.replace(/\s+/g, '');
export const telAffiche = '081 44 44 08'; // même numéro que d.telephone (+32 81 44 44 08), en format national
export const commandeUrl = d.reservation.url;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${d.geo.lat},${d.geo.lon}`;
export const adresse = `${d.adresse.rue} ${d.adresse.numero}`;
export const commune = `${d.adresse.cp} Malonne`;

export const prix = (n) => {
  if (n == null) return '';
  const s = Number.isInteger(n) ? String(n) : n.toFixed(2).replace('.', ',');
  return `${s}\u00a0€`;
};
export const desc = (s) => (s ? s.replace(/\s+-\s+/g, ', ') : '');

export const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
export const heure = (h) => h.replace(':', '\u202fh\u202f').replace(/\u202fh\u202f00$/, '\u202fh');
// Une entrée par jour : { jour, midi, soir } ; null = pas de service.
export const horaires = jours.map((j) => {
  const v = d.horaires[j];
  const out = { jour: j, midi: null, soir: null };
  if (!v || v === 'fermé') return out;
  for (const plage of v.split(',').map((s) => s.trim())) {
    const [a, b] = plage.split('-');
    const txt = `${heure(a)} – ${heure(b)}`;
    if (parseInt(a, 10) < 16) out.midi = txt; else out.soir = txt;
  }
  return out;
});

export const plat = (cat, nom) => {
  const c = d.carte.find((x) => x.categorie.startsWith(cat));
  return c.plats.find((p) => p.nom === nom);
};

// Cornets et paninis : les prix sont dans le texte de donnees.json (menus[1]).
const midi = d.menus[1].description;
const lire = (part) => [...part.matchAll(/([^,:.]+?)\s(\d+(?:,\d+)?)\s€/g)].map((m) => ({ nom: m[1].trim(), prix: m[2] + '\u00a0€' }));
export const cornets = lire(midi.split('Paninis')[0].replace(/^Cornets\s*:/, ''));
export const paninis = lire(midi.split('Paninis')[1].replace(/^\s*:/, ''));

export const familles = [
  { id: 'cuisine', titre: 'Ce qui sort de la cuisine', rubriques: ['Salades & Antipasti', 'Pizzas', 'Pasta', 'Viandes'] },
  { id: 'midi', titre: 'À midi en semaine, cornets et paninis', rubriques: [] },
  { id: 'finir', titre: 'Il reste une place pour le dessert', rubriques: ['Glaces & Desserts', 'Café', 'Digestifs'] },
  { id: 'boire', titre: 'Un apéritif en attendant la pizza', rubriques: ['Apéritifs', 'Bières', 'Softs'] },
  { id: 'cave', titre: 'Les vins, à la bouteille ou au verre', rubriques: ['Vins (bouteilles 75 cl)', 'Vins au verre et pichets'] },
];
export const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
