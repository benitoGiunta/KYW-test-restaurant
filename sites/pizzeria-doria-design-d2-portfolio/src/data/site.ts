import d from './donnees.json';

export const nom = d.nom;
export const tel = d.telephone; // +32 81 44 44 08
export const telHref = 'tel:' + d.telephone.replace(/\s+/g, '');
export const telAffiche = '081 44 44 08';
export const email = d.email;
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const commandeUrl = d.reservation.url; // pizzy.be
export const facebook = d.reseaux.facebook;
export const tripadvisor = (d.reseaux.autre || '').replace(/^Tripadvisor : /, '');
export const osm = `https://www.openstreetmap.org/?mlat=${d.geo.lat}&mlon=${d.geo.lon}#map=17/${d.geo.lat}/${d.geo.lon}`;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${d.geo.lat},${d.geo.lon}`;

export const jours = [
  ['Lundi', d.horaires.lundi],
  ['Mardi', d.horaires.mardi],
  ['Mercredi', d.horaires.mercredi],
  ['Jeudi', d.horaires.jeudi],
  ['Vendredi', d.horaires.vendredi],
  ['Samedi', d.horaires.samedi],
  ['Dimanche', d.horaires.dimanche],
].map(([j, h]) => ({
  jour: j,
  ferme: /ferm/i.test(h),
  plages: /ferm/i.test(h) ? [] : h.split(',').map((s) => s.trim().replace(/:/g, ' h ').replace(/-/, ' – ').replace(/ h 00/g, ' h')),
}));
export const feries = 'Jours fériés : 18 h – 21 h 30 (fermé les mardis et mercredis fériés).';

export const prix = (n: number) =>
  n.toLocaleString('fr-BE', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' €';

const ordre = ['Salades & Antipasti', 'Pizzas', 'Pasta', 'Viandes', 'Glaces & Desserts', 'Apéritifs', 'Bières', 'Softs', 'Vins au verre et pichets', 'Vins (bouteilles 75 cl)', 'Café', 'Digestifs'];
const libelles: Record<string, string> = { 'Vins (bouteilles 75 cl)': 'Vins en bouteille (75 cl)', 'Vins au verre et pichets': 'Vins au verre et pichets' };
const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const carte = ordre
  .map((c) => d.carte.find((x) => x.categorie === c))
  .filter(Boolean)
  .map((c: any, i) => ({
    num: String(i + 1).padStart(2, '0'),
    titre: libelles[c.categorie] || c.categorie,
    id: slug(c.categorie),
    plats: c.plats.map((p: any) => ({
      nom: p.nom,
      desc: p.description && p.description.trim() !== p.nom.trim() && !p.nom.includes(p.description) ? p.description.replace(/ - /g, ' · ') : '',
      prix: prix(p.prix),
      sl: !!p.sans_lactose_sur_demande,
    })),
  }));

export const nbPlats = d.carte.reduce((n, c) => n + c.plats.length, 0);
export const nbPizzas = d.carte.find((c) => c.categorie === 'Pizzas')!.plats.length;

export const pick = (cat: string, noms: string[]) => {
  const c = d.carte.find((x) => x.categorie === cat)!;
  return noms.map((n) => c.plats.find((p) => p.nom === n)).filter(Boolean).map((p: any) => ({ nom: p.nom, desc: p.description.replace(/ - /g, ' · '), prix: prix(p.prix), cat: slug(cat) }));
};

// Suggestions affichées par le restaurant (novembre 2026), reprises de donnees.json > menus[0]
export const suggestions = [
  { nom: 'Pizza aux cèpes', desc: 'Cèpes, fior di latte, saucisse au fenouil, speck, copeaux de parmesan', prix: '18 €' },
  { nom: 'Risotto aux cèpes', desc: 'Préparé à la commande, comptez 30 minutes', prix: '20 €' },
  { nom: 'Panna cotta', desc: 'Fruits des bois, chocolat blanc, zeste de citron', prix: '8 €' },
];

// Midis (donnees.json > menus[1])
export const midis = {
  titre: 'Cornets de pâtes et paninis maison',
  quand: 'Le midi, du lundi au vendredi en période scolaire (sauf mardi et mercredi, jours de fermeture).',
  cornets: [['Jambon crème', '5 €'], ['Tomate crème', '5 €'], ['Bolognaise', '5 €'], ['Arrabbiata', '5 €'], ['Carbonara', '5 €'], ['Quatre fromages', '5,50 €'], ['Saumon', '6 €']],
  paninis: [['Tomate, mozzarella, balsamique, pesto', '6 €'], ['Chèvre, miel, salade', '6 €'], ['Saumon, salade, ail, oignons', '7,50 €'], ['Parme, roquette, tomate, copeaux, balsamique', '7,50 €']],
};

export const avis = d.extraits_avis.map((a: any) => ({
  texte: a.texte,
  titre: a.titre,
  auteur: /pseudonyme/i.test(a.auteur) ? 'Un client' : a.auteur,
  date: new Date(a.date).toLocaleDateString('fr-BE', { month: 'long', year: 'numeric' }),
  lang: /Tutto|Cibo/.test(a.texte) ? 'it' : 'fr',
}));
