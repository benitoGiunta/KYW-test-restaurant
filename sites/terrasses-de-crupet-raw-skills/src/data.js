// Seule source de faits : data/restaurants/terrasses-de-crupet/donnees.json (lecture seule).
import d from '../../../data/restaurants/terrasses-de-crupet/donnees.json';

export const R = d;
const NB = '\u00a0';
const FIN = '\u202f';

// Prix au format fr-BE : « 3,20 € », espace insécable avant l'euro.
export const prix = (p) => (p ? p.replace(/\s*€/g, `${NB}€`).replace(/(\d)\.(\d)/g, '$1,$2') : null);
// « 12:00-14:00 » → « 12 h à 14 h »
const h = (t) => { const [hh, mm] = t.split(':'); return `${Number(hh)}${NB}h${mm !== '00' ? ' ' + mm : ''}`; };
const plage = (p) => { const [a, b] = p.trim().split('-'); return `${h(a)} à ${h(b)}`; };
const valeurs = Object.values(d.horaires);
export const horairesIdentiques = valeurs.every((v) => v === valeurs[0]);
export const plages = valeurs[0].split(',').map(plage);
// Phrase horaires (R15) : identiques tous les jours → une phrase.
export const horairesPhrase = horairesIdentiques ? `Tous les jours, de ${plages.join(' et de ')}.` : null;
export const horairesLigne = horairesIdentiques ? 'Tous les jours · ' + valeurs[0].split(',').map((p) => { const [a, b] = p.trim().split('-'); return `${h(a)} à ${h(b)}`; }).join(' et ') : null;

export const tel = d.telephone;
export const telHref = 'tel:+32' + d.telephone.replace(/\s/g, '').replace(/^0/, '');
export const reserver = d.reservation.url;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const itineraire = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${d.nom}, ${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} Crupet`);

export function plat(nom) {
  for (const c of d.carte) for (const p of c.plats) if (p.nom === nom) return { ...p, prix: prix(p.prix), categorie: c.categorie };
  throw new Error('Plat absent de donnees.json : ' + nom);
}

// Normalisation légère pour l'affichage (R11) : apostrophes typographiques, œ.
export const propre = (s) => s && s.replace(/'/g, '’').replace(/oe(u)/g, 'œ$1');

// Menus de fêtes (R14) : deux états selon la date du build.
// Commande « avant le 20 » (retrait le 24/12) ou « avant le 27 décembre » (retrait le 31/12).
const auj = new Date();
const m = auj.getMonth() + 1, j = auj.getDate();
export const fetesOuvert = m === 11 || (m === 12 && j < 27);
export const menusFetes = d.menus.map((x) => ({ ...x, prix: prix(x.prix) }));
export const NBSP = NB;
export const NNBSP = FIN;
