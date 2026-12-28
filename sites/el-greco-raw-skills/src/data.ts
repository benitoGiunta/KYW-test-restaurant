// Toutes les données viennent de data/restaurants/el-greco/donnees.json (lu au build).
// Les horaires (tous « à confirmer » et contradictoires) ne sont jamais affichés en tableau (R14).
import brut from '../../../data/restaurants/el-greco/donnees.json';

const nbsp = '\u00a0';
export const typo = (s: string) =>
  s.replace(/'/g, '’').replace(/« /g, `«${nbsp}`).replace(/ »/g, `${nbsp}»`).replace(/ ([;:!?])/g, `${nbsp}$1`);

export const R = brut;
export const nom = brut.nom;
export const telAffiche = '081 20 07 47';
export const telLien = `tel:${brut.telephone.replace(/\s/g, '')}`;
export const email = brut.email;
export const adresse = `${brut.adresse.rue} ${brut.adresse.numero}`;
export const commune = `${brut.adresse.cp} Bouge (Namur)`;
export const facebook = brut.reseaux.facebook;
export const instagram = brut.reseaux.instagram;
export const osm = `https://www.openstreetmap.org/?mlat=${brut.geo.lat}&mlon=${brut.geo.lon}#map=17/${brut.geo.lat}/${brut.geo.lon}`;
// Toutes les sources s'accordent sur un service du soir qui commence à 18 h ; les jours divergent.
export const horairesLigne = 'Service du soir de 18 h à 23 h, jours d’ouverture au 081 20 07 47';

export const prix = (p: string | null) =>
  p ? `${Number(p).toFixed(2).replace('.', ',')}${nbsp}€` : '';

export type Plat = { nom: string; description: string | null; prix: string };
export type Famille = { id: string; titre: string; groupe: 'cuisine' | 'boissons'; plats: Plat[]; accompagnement: string | null };

const slug = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const boissons = ['Cocktails du moment', 'Apéritifs', 'Vins grecs (bouteille)', 'Bières et softs'];

export const familles: Famille[] = brut.carte.map((c) => ({
  id: slug(c.categorie),
  titre: typo(c.categorie),
  groupe: boissons.includes(c.categorie) ? 'boissons' : 'cuisine',
  accompagnement: 'accompagnement' in c ? typo(String(c.accompagnement)) : null,
  plats: c.plats.map((p) => ({ nom: typo(p.nom), description: p.description ? typo(p.description) : null, prix: p.prix })),
}));

const tous = familles.flatMap((f) => f.plats);
export const plat = (n: string) => {
  const p = tous.find((x) => x.nom === typo(n));
  if (!p) throw new Error(`Plat absent de donnees.json : ${n}`);
  return p;
};

// Vedette et signatures (R11 : 3 niveaux). Noms exacts de la carte.
export const vedette = plat('Mezze signature');
export const signatures = ['Giouvetsi', 'Poulpe grillé', 'Gyros', 'Pastitsio', 'Spanakopita', 'Crèmes grecques'].map(plat);
// Palette de l'accueil (R13).
export const palette = ['Mezze signature', 'Giouvetsi', 'Poulpe grillé', 'Gyros', 'Spanakopita'].map(plat);

// Trois produits de Grèce cités par la carte (valeurs de donnees.json) et les plats qui les portent.
const porte = (re: RegExp) => familles.filter((f) => f.groupe === 'cuisine').flatMap((f) => f.plats)
  .filter((p, i, a) => re.test(`${p.nom} ${p.description ?? ''}`) && a.findIndex((q) => q.nom === p.nom) === i);
export const produits = [
  { nom: 'La feta AOP', plats: porte(/feta (grecque )?AOP|Feta AOP/i) },
  { nom: 'L’huile d’olive de Crète', plats: porte(/Crète/) },
  { nom: 'Les fèves de Santorin', plats: porte(/Santorin/) },
];

export const avis = brut.avis;
const auteur = (s: string) => s.split(',').slice(1).join(',').trim();
export const citations = brut.extraits_avis.slice(0, 5).map((a) => ({ texte: typo(a.texte), auteur: /^Go\d+$/.test(auteur(a.source)) ? 'Un avis' : auteur(a.source), date: a.date }));
export const note = (n: number) => n.toFixed(1).replace('.', ',');
export const depuis = '1986';
export const phraseSite = typo('Depuis 1986, le restaurant El Greco célèbre avec passion et fierté les traditions culinaires familiales de la Grèce à Namur');
