// Toutes les données viennent de data/restaurants/grill-des-amis/donnees.json, normalisées ici (fr-BE).
import d from '../../../../data/restaurants/grill-des-amis/donnees.json';

const apos = (s: string) => s.replace(/(\p{L})'(\p{L})/gu, '$1’$2').replace(/'/g, '’');
const nb = '\u00a0';
/** « 18€ » → « 18 € » ; « 3,5€ » → « 3,50 € » ; « 25€/2 pers. » → « 25 € / 2 pers. » */
export const prix = (p: string | null) => {
  if (!p) return '';
  return p
    .replace(/(\d+)(?:,(\d+))?\s*€/g, (_, e, c) => (c ? `${e},${c.padEnd(2, '0')}` : e) + nb + '€')
    .replace(/€\/(\d)/, `€${nb}/${nb}$1`)
    .replace(/€\/pers\./, `€${nb}/${nb}pers.`)
    .replace(/ pers\./g, `${nb}pers.`);
};
/** « 13h15 » → « 13 h 15 », « 20h » → « 20 h » */
const heures = (s: string) => s.replace(/(\d{1,2})h(\d{2})?/g, (_, h, m) => `${h}${nb}h${m ? nb + m : ''}`);

export const nom = d.nom; // « Le Grill des amiS » (graphie du logo)
export const baseline = d.baseline;
export const positionnement = d.positionnement;
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const telIntl = d.telephone; // +32 81 61 72 60
export const telHref = 'tel:' + d.telephone.replace(/\s/g, '');
export const telLocal = '081' + nb + '61' + nb + '72' + nb + '60';
export const reservationUrl = d.reservation.url;
export const siteActuel = d.site_actuel;
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${d.geo.lat},${d.geo.lon}`;

// Horaires : seuls les jours avec une vraie valeur sont affirmés (R14).
const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
const h = d.horaires as Record<string, string>;
export const joursOuverts = jours.filter((j) => /^\d/.test(h[j] ?? ''));
const plage = (s: string) =>
  s.split(',').map((x) => x.trim().split('-').map((t) => {
    const [hh, mm] = t.split(':');
    return mm === '00' ? `${Number(hh)}${nb}h` : `${Number(hh)}${nb}h${nb}${mm}`;
  }).join(' à ')).map((x) => 'de ' + x).join(' et ');
const services = plage(h[joursOuverts[0]]); // les 4 jours connus ont les mêmes services
const listeJours = (js: readonly string[]) => js.slice(0, -1).join(', ') + ' et ' + js[js.length - 1];
const jl = listeJours(joursOuverts.map((j) => j));
export const horairesPhrase = `${jl[0].toUpperCase() + jl.slice(1)} : ${services}.`;
export const horairesCourt = `${listeJours(joursOuverts.map((j) => j.slice(0, 3) + '.'))} · ${services.replace(/de /g, '').replace(/ à /g, '–')}`;
export const horairesJsonLd = joursOuverts.flatMap((j) =>
  h[j].split(',').map((x) => {
    const [o, c] = x.trim().split('-');
    return { '@type': 'OpeningHoursSpecification', dayOfWeek: j[0].toUpperCase() + j.slice(1), opens: o, closes: c };
  }));
const en = { lundi: 'Monday', jeudi: 'Thursday', vendredi: 'Friday', samedi: 'Saturday' } as Record<string, string>;
export const openingHours = horairesJsonLd.map((o) => ({ ...o, dayOfWeek: en[o.dayOfWeek.toLowerCase()] }));

export const equipe = d.equipe;
export const valeurs = d.valeurs.map((v) => v.replace(/\s*\(selon le site\)/, '')).map((v) => v[0].toUpperCase() + v.slice(1));
export const specialites = d.specialites;

// Menus : le Viandard est décrit sans la mention « jeudredi » (coquille ambiguë du PDF).
const viandardSrc = d.menus.find((m) => /Viandard/.test(m.nom))!;
export const viandard = {
  nom: viandardSrc.nom,
  prix: prix(viandardSrc.prix),
  montant: viandardSrc.prix.match(/\d+/)![0],
  details: viandardSrc.description.split(' ; ').filter((s) => !/jeudredi/i.test(s)).map(heures).map(apos),
};
export const midi = d.menus.filter((m) => !/Viandard/.test(m.nom)).map((m) => ({
  nom: apos(m.nom.replace(/±\s*/, `±${nb}`).replace(' g)', `${nb}g)`)),
  description: /affiché sur la carte/.test(m.description) ? null : apos(m.description),
  prix: prix(m.prix),
}));

export type Plat = { nom: string; description: string | null; prix: string };
export type Famille = { id: string; titre: string; plats: Plat[] };
const slug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const carte: Famille[] = d.carte.map((c) => ({
  id: slug(c.categorie),
  titre: apos(c.categorie),
  plats: c.plats.filter((p) => !p.placeholder).map((p) => ({
    nom: apos(p.nom).replace(/ 14 j\./, `${nb}14${nb}j.`).replace(/ (\d+) g\b/, `${nb}$1${nb}g`).replace(/\(1 kg\)/, `(1${nb}kg)`),
    description: /Viandard/.test(p.nom) ? viandard.details[0] : p.description ? apos(p.description).replace(/ : (\d+)€/, (_, n) => ` : ${n}${nb}€`) : null,
    prix: prix(p.prix),
  })),
}));
export const nbLignes = carte.reduce((n, f) => n + f.plats.length, 0);
export const plat = (motif: RegExp) => carte.flatMap((f) => f.plats).find((p) => motif.test(p.nom))!;
