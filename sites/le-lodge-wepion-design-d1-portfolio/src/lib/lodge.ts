// Faits du site : lus uniquement depuis data/restaurants/le-lodge-wepion/donnees.json.
// Les quelques libellés tirés de `statut` (texte libre) sont recopiés ici sans ajout.
import d from '../../../../data/restaurants/le-lodge-wepion/donnees.json';

export const nom = d.nom;
export const type = d.type_cuisine;
export const adresseWepion = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const osm = `https://www.openstreetmap.org/?mlat=${d.geo.lat}&mlon=${d.geo.lon}#map=17/${d.geo.lat}/${d.geo.lon}`;
export const email = d.email;
export const barestho = d.reservation.url;
export const facebook = d.reseaux.facebook;
export const instagram = d.reseaux.instagram;
export const dirigeant = d.equipe[0].nom;

// statut.provisoire : « équipe du Lodge au Wine & More, Chaussée de Marche 496, Erpent, dès le 15 septembre, 6j/7,
// réservations 0496 92 55 13 ou Barestho ».
export const erpent = {
  lieu: 'Wine & More',
  adresse: 'Chaussée de Marche 496, Erpent',
  jours: '6 jours sur 7',
  tel: '0496 92 55 13',
  telHref: 'tel:+32496925513',
};
// statut.incendie : 21/05/2026, cuisines.
export const incendie = '21 mai 2026';

const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const horairesWepion = jours.map((j) => ({ jour: j, plage: (d.horaires as Record<string, string>)[j] }));
export const fmtPlage = (p: string) => p.replace('-', '–');

export const specialites = d.specialites;
export const valeurs = d.valeurs;
export const citation = d.extraits_avis[0];
export const presse = d.presse;

export const fmtPrix = (p: number) =>
  Number.isInteger(p) ? `${p} €` : `${p.toFixed(2).replace('.', ',')} €`;

// Carte : ordre de donnees.json. « Les suggestions du moment » est omise (rubrique printanière, règle 25).
const slugify = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const carte = d.carte
  .filter((r) => !/suggestions du moment/i.test(r.categorie))
  .map((r) => {
    const boissons = r.categorie.startsWith('Boissons');
    const titre = boissons ? 'Boissons' : r.categorie;
    return {
      id: slugify(titre),
      titre,
      court: titre.replace(/^(Les|Nos) /, '').replace(/^./, (c) => c.toUpperCase()),
      note: boissons
        ? 'Une sélection. Eaux, softs, cafés Delahaut, bières, apéritifs, cocktails, mocktails, gins, whiskies et vins : la carte complète vous attend sur place.'
        : null,
      plats: r.plats,
    };
  });

export const plat = (nomPlat: string) => {
  for (const r of d.carte) for (const p of r.plats) if (p.nom === nomPlat) return p;
  throw new Error(`Plat introuvable : ${nomPlat}`);
};
