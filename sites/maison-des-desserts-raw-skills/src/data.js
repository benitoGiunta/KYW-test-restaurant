// Faits : uniquement data/restaurants/maison-des-desserts/donnees.json, normalisés (fr-BE, casse, œ).
import brut from '../../../data/restaurants/maison-des-desserts/donnees.json';

export const R = brut;
export const nom = brut.nom;
export const tel = brut.telephone; // 081 22 74 51
export const telHref = 'tel:+3281227451';
export const email = brut.email;
export const boutique = 'https://shop.lamaisondesdesserts.be';
export const instagram = brut.reseaux.instagram;
export const facebook = brut.reseaux.facebook;
export const adresse = `Rue Haute Marcelle ${brut.adresse.numero}, ${brut.adresse.cp} ${brut.adresse.commune}`;
export const geo = brut.geo;
export const itineraire = `https://www.openstreetmap.org/directions?to=${brut.geo.lat}%2C${brut.geo.lon}`;
export const carteOsm = `https://www.openstreetmap.org/?mlat=${brut.geo.lat}&mlon=${brut.geo.lon}#map=18/${brut.geo.lat}/${brut.geo.lon}`;

// Horaires : identiques du mardi au samedi (vérifié ici, sinon on bascule sur un tableau).
const h = brut.horaires;
const ouverts = Object.entries(h).filter(([, v]) => v !== 'fermé');
export const horairesUniformes = new Set(ouverts.map(([, v]) => v)).size === 1;
const heure = (t) => { const [hh, mm] = t.split(':'); return `${Number(hh)}\u00a0h${mm === '00' ? '' : '\u00a0' + mm}`; };
const [o, fe] = ouverts[0][1].split('-');
export const horairesPhrase = `Du mardi au samedi, de ${heure(o)} à ${heure(fe)}. Fermé le dimanche et le lundi.`;
export const horairesLigne = `Mar.–sam. ${heure(o)}–${heure(fe)} · dim. et lun. fermé`;

// Normalisation des textes de carte.
const heures = (s) => s
  .replace(/(\d{1,2})h(\d{2})/g, (_, a, b) => `${Number(a)}\u00a0h${b === '00' ? '' : '\u00a0' + b}`)
  .replace(/(\d{1,2})h\b/g, (_, a) => `${Number(a)}\u00a0h`)
  .replace(/(\d)\u00a0h(\u00a0\d{2})?-(\d)/g, '$1\u00a0h$2 – $3');
export const norm = (s) => s ? heures(s).replace(/oe/g, 'œ').replace(/\s+/g, ' ').replace(/ ;/g, ' ;').trim() : s;

// Prix : « 28 € » → « 28,00 € » ; valeurs douteuses (« à confirmer ») omises (R14).
export const prix = (p) => {
  if (!p || /confirmer/i.test(p)) return null;
  return p
    .replace(/(\d+) €/g, (m, n, off, str) => (str[off - 1] === ',' ? m : `${n},00 €`))
    .replace(/€\/pers\./, '€ par personne')
    .replace(/\s+/g, ' ').trim();
};

const nettoieCategorie = (c) => c.replace(/\s*\(.*\)\s*$/, '');
const service = (c) => { const m = c.match(/\((.*)\)/); return m ? norm(m[1]) : null; };

// Familles du salon (sur place) et du comptoir (à emporter).
const famillesSalon = [
  { i: 3, id: 'petit-dejeuner', titre: 'Petit déjeuner et sur le pouce', groupe: 'sale' },
  { i: 0, id: 'ardoise', titre: "L'ardoise d'automne", groupe: 'sale', saison: 'automne' },
  { i: 1, id: 'cuisine-midi', titre: 'La cuisine de midi', groupe: 'sale' },
  { i: 2, id: 'quiches-salades', titre: 'Feuilletés, quiches et salades', groupe: 'sale' },
  { i: 5, id: 'patisseries', titre: 'Pâtisseries et assiettes', groupe: 'sucre' },
  { i: 6, id: 'crepes', titre: 'Crêpes', groupe: 'sucre' },
  { i: 7, id: 'glaces', titre: 'Glaces', groupe: 'sucre' },
  { i: 8, id: 'gaufres', titre: 'Gaufres, vacherins et milk-shakes', groupe: 'sucre' },
  { i: 4, id: 'desserts-boissons', titre: 'Desserts et boissons du moment', groupe: 'sucre' },
  { i: 9, id: 'boissons-chaudes', titre: 'Boissons chaudes', groupe: 'boissons' },
  { i: 10, id: 'boissons-froides', titre: 'Boissons froides, bières et vins', groupe: 'boissons' },
];

// Saison à la date du build (R14).
const now = new Date();
const mois = now.getMonth() + 1, jour = now.getDate();
export const automne = (mois === 9 && jour >= 22) || mois === 10 || mois === 11 || (mois === 12 && jour <= 20);

// Notes de méthode des données (« illisible », « à confirmer », « source ») jamais rendues (R14).
const propre = (t) => (t && /confirmer|illisible|source|vérifi/i.test(t) ? null : t);
const plat = (p) => ({ nom: norm(p.nom), description: norm(propre(p.description)), prix: prix(p.prix) });
export const familles = famillesSalon
  .filter((f) => !f.saison || automne)
  .map((f) => {
    const c = brut.carte[f.i];
    return { ...f, service: service(c.categorie), plats: c.plats.map(plat) };
  });
export const nbLignesSalon = familles.reduce((n, f) => n + f.plats.length, 0);

const trouve = (i, debut) => plat(brut.carte[i].plats.find((p) => p.nom.startsWith(debut)));
export const signatures = [
  trouve(5, 'La grande assiette'),
  trouve(5, 'Trilogie de gâteaux au chocolat'),
  trouve(6, 'Crêpes de la'),
  trouve(7, 'Suprême chocolaté'),
  plat(brut.menus[1]),
];
export const menus = brut.menus.map(plat);

// Comptoir
export const boulangerie = brut.carte[11].plats.map(plat);
export const fetes = brut.carte[12].plats.map(plat);
export const pains400 = ['Mélan', 'Avresse', 'Molon', 'Moncrabeau', 'Li bia bouquet', 'Le Fély'];

// Offre du moment (deux états au moins, selon la date du build).
const f = (debut) => fetes.find((p) => p.nom.startsWith(debut));
export const offre = (() => {
  const saisonFetes = now < new Date('2027-02-01');
  if (saisonFetes && mois === 12 && jour <= 24) return { cle: 'buches', titre: 'Les bûches de Noël', plat: f('Bûches'), ligne: 'En 1, 4, 6 et 8 personnes, à commander.' };
  if (saisonFetes && ((mois === 12 && jour >= 25) || (mois === 1 && jour === 1))) return { cle: 'an', titre: "Les gâteaux de l'An", plat: f("Gâteaux de l'An"), ligne: 'Mêmes parfums que les bûches, en 1, 4, 6 et 8 personnes.' };
  if (saisonFetes && mois === 1) return { cle: 'galette', titre: 'La galette des rois', plat: f('Galette'), ligne: 'Abricots, cerise ou praliné noisettes, sur une frangipane.' };
  return { cle: 'macarons', titre: 'Les macarons de Paris', plat: f('Macarons'), ligne: 'Au kilo, en tube de 9 ou en boîte de 12 ou 18 pièces.' };
})();
export const enFetes = offre.cle !== 'macarons';

export const presse = brut.presse;
export const lienBase = (base, p = '') => `${base.replace(/\/?$/, '/')}${p}`;
