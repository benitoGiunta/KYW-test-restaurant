// Faits uniquement depuis data/restaurants/pizzeria-doria/donnees.json (lu au build).
import d from '../../../../data/restaurants/pizzeria-doria/donnees.json';

export const nom = d.nom;
export const adresse = `${d.adresse.rue} ${d.adresse.numero}`;
export const commune = `${d.adresse.cp} Malonne`;
export const telAffiche = '081 44 44 08';
export const telLien = 'tel:' + d.telephone.replace(/\s/g, '');
export const email = d.email;
export const emporter = d.reservation.url;
export const facebook = d.reseaux.facebook;
export const geo = d.geo;
export const carteOSM = `https://www.openstreetmap.org/?mlat=${d.geo.lat}&mlon=${d.geo.lon}#map=18/${d.geo.lat}/${d.geo.lon}`;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${d.geo.lat},${d.geo.lon}`;
export const horaires = d.horaires;

export const prix = (n) => n.toFixed(2).replace('.', ',') + '\u00a0€';

// Plages « 12:00-13:30, 18:00-21:30 » → [« 12 h – 13 h 30 », …]
export const plages = (s) =>
  s === 'fermé'
    ? []
    : s.split(',').map((p) =>
        p
          .trim()
          .split('-')
          .map((h) => {
            const [hh, mm] = h.split(':');
            return `${+hh}\u00a0h${mm === '00' ? '' : '\u00a0' + mm}`;
          })
          .join('\u2009–\u2009'),
      );

export const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];

// Nettoyage typographique léger des descriptions (sans changer le sens).
const propre = (nom, desc) => {
  if (!desc) return '';
  let t = desc.trim().replace(/”/g, '’').replace(/\]$/, (m) => (desc.includes('[') ? m : ''));
  t = t.replace(/\b[A-ZÀ-Ý]{4,}(?:\s+[A-ZÀ-Ý]{4,})*\b/g, (m) => m.charAt(0) + m.slice(1).toLowerCase());
  const n = nom.toLowerCase();
  if (n.includes(t.toLowerCase())) return '';
  return t.replace(/ - /g, ', ');
};

const cat = (c) => {
  const r = d.carte.find((x) => x.categorie === c);
  return r.plats.map((p) => ({ nom: p.nom, prix: p.prix, desc: propre(p.nom, p.description) }));
};

// Ordre de lecture : entrées → plats → desserts → boissons.
export const rubriques = [
  { id: 'antipasti', titre: 'Salades & antipasti', court: 'Antipasti', plats: cat('Salades & Antipasti') },
  { id: 'pizzas', titre: 'Pizzas', court: 'Pizzas', plats: cat('Pizzas') },
  { id: 'pates', titre: 'Pâtes', court: 'Pâtes', plats: cat('Pasta') },
  { id: 'viandes', titre: 'Viandes', court: 'Viandes', plats: cat('Viandes') },
  { id: 'desserts', titre: 'Glaces & desserts', court: 'Desserts', plats: cat('Glaces & Desserts') },
  { id: 'cafes', titre: 'Cafés', court: 'Cafés', plats: cat('Café') },
  { id: 'digestifs', titre: 'Digestifs', court: 'Digestifs', plats: cat('Digestifs') },
  { id: 'aperitifs', titre: 'Apéritifs', court: 'Apéritifs', plats: cat('Apéritifs') },
  { id: 'bieres', titre: 'Bières', court: 'Bières', plats: cat('Bières') },
  { id: 'softs', titre: 'Softs', court: 'Softs', plats: cat('Softs') },
  { id: 'vins-verre', titre: 'Au verre et en pichet', court: 'Vins', plats: cat('Vins au verre et pichets') },
  { id: 'vins', titre: 'Vins en bouteille (75 cl)', court: 'Bouteilles', plats: cat('Vins (bouteilles 75 cl)') },
];

export const plat = (rub, nomPlat) => rubriques.find((r) => r.id === rub).plats.find((p) => p.nom === nomPlat);

export const midis = d.menus[1];
