// Toutes les données viennent de data/restaurants/la-chine-namur/donnees.json (aucun fait ajouté ici).
import d from '../../../data/restaurants/la-chine-namur/donnees.json';

const nb = '\u00a0';
export const prix = (x) => (x == null ? '' : `${x.toFixed(2).replace('.', ',')}${nb}€`);
const heure = (h) => { const [H, M] = h.split(':'); return M === '00' ? `${+H}${nb}h` : `${+H}${nb}h${nb}${M}`; };
const plage = (p) => p.split('-').map(heure).join('–');

export const resto = {
  nom: d.nom,
  baseline: d.baseline,
  cuisine: d.type_cuisine,
  adresse: d.adresse,
  adresseLigne: `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`,
  telIntl: d.telephone,
  telAffiche: '081 41 47 88',
  telLien: `tel:${d.telephone.replace(/\s/g, '')}`,
  email: d.email,
  reservationUrl: d.reservation.url,
  facebook: d.reseaux.facebook,
  geo: d.geo,
  itineraire: `https://www.google.com/maps/dir/?api=1&destination=${d.geo.lat},${d.geo.lon}`,
  famille: d.equipe[0].nom.replace(/^Famille/, 'famille'),
};

// Horaires : 7 jours, du lundi au dimanche (getDay : lundi = 1 … dimanche = 0).
const ordre = [['lundi', 1], ['mardi', 2], ['mercredi', 3], ['jeudi', 4], ['vendredi', 5], ['samedi', 6], ['dimanche', 0]];
export const jours = ordre.map(([j, n]) => {
  const v = d.horaires[j];
  const ferme = /fermé/.test(v);
  return { jour: j, court: j.slice(0, 3), n, ferme, note: ferme ? 'fermé, sauf jour férié' : '', creneaux: ferme ? [] : v.split(',').map((s) => plage(s.trim())) };
});
export const horairesLigne = `${jours[0].creneaux.join(' et ')} (jusqu’à ${heure('23:30')} le vendredi et le samedi), fermé le mercredi sauf jour férié`;

// Carte : 12 familles, 104 plats.
const ancre = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// La description ne répète pas le nom : on ne garde que le complément.
const complement = (p) => {
  if (!p.description?.startsWith(p.nom)) return p.description;
  const reste = p.description.slice(p.nom.length).replace(/^[\s,.]+/, '');
  return reste && reste[0].toUpperCase() + reste.slice(1);
};
export const familles = d.carte.map((c) => ({ nom: c.categorie, id: ancre(c.categorie), plats: c.plats.map((p) => ({ ...p, description: complement(p) })) }));
export const nbPlats = familles.reduce((s, f) => s + f.plats.length, 0);
const tous = familles.flatMap((f) => f.plats);
export const plat = (numero) => tous.find((p) => p.numero === String(numero));
export const canards = familles.find((f) => f.nom === 'Canard').plats;

export const menus = d.menus.map((m) => ({ ...m, partage: /min\. 2 couverts/.test(m.description || '') }));
export const menuMin = Math.min(...menus.map((m) => m.prix));
export const menuMax = Math.max(...menus.map((m) => m.prix));
export const emporter = '−10\u00a0% à emporter, hors menus';
export const histoire = {
  namur: 2000,
  jemappes: 'années 80',
};
