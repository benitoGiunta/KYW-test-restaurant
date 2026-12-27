// Données du site : uniquement data/restaurants/pizzeria-doria/donnees.json, normalisées (casse, œ, ponctuation, fr-BE).
import d from '../../../../data/restaurants/pizzeria-doria/donnees.json';

export const nom = d.nom;
export const telLien = 'tel:' + d.telephone.replace(/\s/g, '');
export const telAffiche = '081 44 44 08'; // +32 81 44 44 08 en format national belge
export const email = d.email;
export const commande = d.reservation.url; // pizzy.be : commande à emporter
export const facebook = d.reseaux.facebook;
export const tripadvisor = (d.reseaux.autre.match(/https?:\/\/\S+/) || [])[0];
export const adresse = { rue: `${d.adresse.rue} ${d.adresse.numero}`, cp: d.adresse.cp, commune: 'Malonne', ville: 'Namur' };
export const geo = d.geo;
export const itineraire = `https://www.openstreetmap.org/directions?route=%3B${d.geo.lat}%2C${d.geo.lon}`;
export const carteOsm = `https://www.openstreetmap.org/?mlat=${d.geo.lat}&mlon=${d.geo.lon}#map=17/${d.geo.lat}/${d.geo.lon}`;

const nbsp = '\u00a0';
export const prix = (p) => (p == null ? '' : p.toFixed(2).replace('.', ',') + nbsp + '€');

// Normalisation des libellés de la carte (casse, œ, apostrophes) sans rien changer au sens.
const corrections = [
  [/\bOeuf\b/g, 'Œuf'], [/\boeuf\b/g, 'œuf'], [/d”/g, 'd’'], [/Pineau Des Charentes/, 'Pineau des Charentes'],
  [/BOLOGNESE MAISON \(porc & bœuf\)/, 'Bolognese maison (porc et bœuf)'], [/ & /g, ' et '],
  [/Escalope de veau Panée/, 'Escalope de veau panée'], [/\[Vieilli 12 Mois\]/, '(vieillie 12 mois)'],
  [/Huile d’olive evo italien/g, 'huile d’olive extra vierge italienne'], [/Huile d’Olive/g, 'Huile d’olive'],
  [/Bacardi Brun/, 'Bacardi brun'], [/Bière Italienne/, 'Bière italienne'], [/citronade Italienne/, 'citronade italienne'],
  [/orangeade Italienne/, 'orangeade italienne'], [/Citron Pétillant/, 'citron pétillant'], [/Pomme-cerise/, 'pomme-cerise'],
];
const norm = (s) => {
  if (!s) return '';
  let t = s;
  for (const [a, b] of corrections) t = t.replace(a, b);
  return t.replace(/\s+-\s+/g, ', ').replace(/\s{2,}/g, ' ').trim();
};
// La première lettre d'une description passe en minuscule après la première virgule (liste d'ingrédients).
const desc = (s) => {
  const t = norm(s);
  const noms = /^(San|Marzano|Grana|Padano|Parme|Pecorino|Romano|Bufala|Campana|Taleggio|Campari|Martini|Aperol|Prosecco|Limoncello|Marsala|Coca|Italie|Amaretto|Whisky|Gin|Eggusto|Vénétie|Pouilles|Émilie-Romagne|Disaronno|Ricotta|Burrata|Sicilien|Belga|Italiana)$/;
  const mots = (seg, i) => seg.split(' ').map((m, j) => ((i === 0 && j === 0) || noms.test(m) || /^[A-Z0-9&]{2,}/.test(m) ? m : m.charAt(0).toLowerCase() + m.slice(1))).join(' ');
  return t.split(', ').map((w, i) => mots(w, i)).join(', ');
};

const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const ordre = ['Salades & Antipasti', 'Pizzas', 'Pasta', 'Viandes', 'Glaces & Desserts', 'Café', 'Digestifs', 'Apéritifs', 'Bières', 'Softs', 'Vins (bouteilles 75 cl)', 'Vins au verre et pichets'];
const libelles = {
  'Salades & Antipasti': 'Salades et antipasti', 'Glaces & Desserts': 'Glaces et desserts', 'Café': 'Cafés',
  'Vins (bouteilles 75 cl)': 'Vins en bouteille', 'Vins au verre et pichets': 'Verres et pichets',
};
const notes = {
  Pizzas: 'Tomate San Marzano et fior di latte. Fior di latte sans lactose sur demande.',
  Pasta: 'Pâtes fraîches bio artisanales Eggusto sur demande : +2,50 €.',
  Bières: 'La Philomène est brassée à Malonne, les Vulpio à Wépion.',
  'Vins (bouteilles 75 cl)': 'Bouteilles de 75 cl.',
};
export const groupes = { 'À table': ordre.slice(0, 7), 'À boire': ordre.slice(7) };

export const familles = ordre.map((cat) => {
  const c = d.carte.find((x) => x.categorie === cat);
  const plats = c.plats.map((p) => ({ nom: norm(p.nom), desc: p.description && p.description !== p.nom ? desc(p.description) : '', prix: p.prix }));
  const ps = plats.map((p) => p.prix).filter((x) => x != null);
  return {
    id: slug(cat), titre: libelles[cat] || cat, groupe: ordre.indexOf(cat) < 7 ? 'À table' : 'À boire',
    note: notes[cat] || '', plats, min: Math.min(...ps), max: Math.max(...ps),
  };
});
export const nbLignes = familles.reduce((n, f) => n + f.plats.length, 0);
export const plat = (famille, nomPlat) => familles.find((f) => f.titre === famille || f.id === famille).plats.find((p) => p.nom === nomPlat);

// Horaires (fr-BE). Les jours diffèrent : un tableau, sur la page infos seulement.
const h = (s) => s.replace(/^(\d\d):(\d\d)$/, (_, a, b) => `${+a}${nbsp}h${b === '00' ? '' : nbsp + b}`);
const plage = (s) => s.split('-').map(h).join(nbsp + '–' + nbsp);
export const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'].map((j, i) => {
  const v = d.horaires[j];
  const services = v === 'fermé' ? [] : v.split(',').map((s) => s.trim()).map((s) => ({ quand: +s.slice(0, 2) < 15 ? 'Midi' : 'Soir', plage: plage(s) }));
  return { jour: j, num: (i + 1) % 7, services };
});
export const feries = 'Jours fériés : le soir, de 18 h à 21 h 30. Mardi et mercredi fériés : fermé.';
export const cuisine = 'La cuisine ferme à 21 h le jeudi et le dimanche, à 21 h 30 le vendredi et le samedi.';
export const horairesLigne = 'Lundi, jeudi, vendredi et samedi midi et soir · dimanche soir · fermé mardi et mercredi';

export const histoire = { ouverture: 'Octobre 2017', demenagement: 'Mai 2023', gerants: d.equipe.map((e) => e.nom) };
export const avis = d.extraits_avis.map((a) => ({ ...a, annee: a.date.slice(0, 4) }));

// Cornets et paninis du midi (menus[1]) : prix regroupés, texte de donnees.json.
export const midis = {
  quand: 'Les midis du lundi, du jeudi et du vendredi, en période scolaire',
  cornets: [
    { prix: 5, choix: 'jambon crème, tomate crème, bolognaise, arrabbiata, carbonara' },
    { prix: 5.5, choix: 'quatre fromages' },
    { prix: 6, choix: 'saumon' },
  ],
  paninis: [
    { prix: 6, choix: 'tomate, mozzarella, balsamique et pesto · chèvre, miel et salade' },
    { prix: 7.5, choix: 'saumon, salade, ail et oignons · parme, roquette, tomate, copeaux et balsamique' },
  ],
};

// Suggestions du moment : affichées seulement pendant leur mois (R14), selon la date de build.
const build = new Date();
export const suggestions = build.getFullYear() === 2026 && build.getMonth() === 10
  ? [
      { nom: 'Pizza aux cèpes', desc: 'cèpes, fior di latte, saucisse au fenouil, speck, copeaux de parmesan', prix: 18 },
      { nom: 'Risotto aux cèpes', desc: 'préparé à la commande, 30 minutes', prix: 20 },
      { nom: 'Panna cotta', desc: 'fruits des bois, chocolat blanc, zeste de citron', prix: 8 },
    ]
  : [];

export const emporter = 'Dès 50 € de commande à emporter, une bouteille est offerte.';
export const paiement = 'Payconiq et espèces';

export const jsonLd = (site) => ({
  '@context': 'https://schema.org', '@type': 'Restaurant', name: d.nom, url: site,
  telephone: d.telephone, email: d.email, servesCuisine: ['Italienne', 'Pizza'],
  address: { '@type': 'PostalAddress', streetAddress: adresse.rue, postalCode: adresse.cp, addressLocality: 'Malonne (Namur)', addressCountry: 'BE' },
  geo: { '@type': 'GeoCoordinates', latitude: d.geo.lat, longitude: d.geo.lon },
  sameAs: [facebook, tripadvisor].filter(Boolean),
  paymentAccepted: 'Payconiq, espèces',
  openingHoursSpecification: jours.flatMap((j) => j.services.length ? d.horaires[j.jour].split(',').map((s) => {
    const [o, c] = s.trim().split('-');
    return { '@type': 'OpeningHoursSpecification', dayOfWeek: 'https://schema.org/' + ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][(j.num + 6) % 7], opens: o, closes: c };
  }) : []),
});
