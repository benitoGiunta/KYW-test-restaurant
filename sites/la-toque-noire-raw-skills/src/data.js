// Toutes les données viennent de data/restaurants/la-toque-noire/donnees.json (copie filtrée : src/donnees.json).
// Normalisation seulement (casse, apostrophes, espaces, œ) : aucun fait ajouté.
import d from './donnees.json';

const apos = (s) => s.replace(/'/g, '\u2019');
// Fautes de la carte source corrigées à l’affichage (orthographe seulement).
const fautes = [[/Grecco di tufo/g, 'Greco di Tufo'], [/de tufo\b/g, 'de Tufo'], [/\(sicile\)/g, '(Sicile)'], [/al café/g, 'al caffè'], [/Sambucca/g, 'Sambuca'], [/sambucca/g, 'sambuca'], [/Gambas poêlés/g, 'Gambas poêlées'], [/gambas entiers/g, 'gambas entières'], [/\bpouilles\b/g, 'Pouilles'], [/saint-jacques/g, 'Saint-Jacques'], [/\bigp\b/g, 'IGP'], [/Nero d'avola colpasso/gi, "Nero d'Avola Colpasso"], [/Primitivo di manduria/gi, 'Primitivo di Manduria'], [/Vino nobile de montepulciano/gi, 'Vino Nobile di Montepulciano'], [/Nero di troia/gi, 'Nero di Troia'], [/Barbera d'alba/gi, "Barbera d'Alba"], [/grillées ail stracciatella/g, 'grillées, ail, stracciatella'], [/truffe roquette/g, 'truffe, roquette'], [/truffe ail persil vin blanc/g, 'truffe, ail, persil, vin blanc']];
const corriger = (s) => fautes.reduce((t, [a, b]) => t.replace(a, b), s).replace(/([.!?] )(\p{Ll})/gu, (_, p, l) => p + l.toUpperCase());
const propre = (s = '') => {
  let t = s.trim()
    .replace(/(\d)(scampis)/gi, '$1 $2')
    .replace(/\(\s*/g, ' (').replace(/\s+\)/g, ')')
    .replace(/\s+,/g, ',').replace(/\s+\./g, '.')
    .replace(/buratta/g, 'burrata')
    .replace(/d œuf/g, 'd\'œuf')
    .replace(/\s{2,}/g, ' ');
  t = apos(corriger(t));
  if (!t) return '';
  t = t[0].toUpperCase() + t.slice(1);
  return /[.!?]$/.test(t) ? t : t + '.';
};
const nomPropre = (s) => { const t = apos(corriger(s.trim())); return t[0].toUpperCase() + t.slice(1); };
export const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const euros = (p) => `${p}\u00a0€`;

export const nom = d.nom;
export const nomCourt = 'La Toque Noire';
export const adresse = d.adresse;
export const geo = d.geo;
export const telAffiche = '081\u00a030\u00a087\u00a005';
export const telHref = 'tel:' + d.telephone.replace(/\s/g, '');
export const telInternational = d.telephone;
export const commande = d.site_actuel; // page de commande Takeaway du restaurant
export const facebook = d.reseaux.facebook;
export const avis = d.avis;
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${geo.lat},${geo.lon}`;

// Horaires (champ `horaires` de donnees.json).
const heure = (h) => { const [H, M] = h.split(':'); return M === '00' ? `${+H}\u00a0h` : `${+H}\u00a0h\u00a0${M}`; };
const plage = (p) => p.split('-').map(heure).join(' à ');
export const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'].map((j) => {
  const v = d.horaires[j];
  if (!v || v === 'fermé') return { jour: j, midi: null, soir: null, ferme: true };
  const plages = v.split(',').map((s) => s.trim());
  const midi = plages.find((p) => +p.split(':')[0] < 17) || null;
  const soir = plages.find((p) => +p.split(':')[0] >= 17) || null;
  return { jour: j, midi: midi && plage(midi), soir: soir && plage(soir), ferme: false };
});
export const horairesLigne = 'Lundi au vendredi midi et soir, samedi soir, fermé le dimanche';

// Carte.
export const carte = d.carte.map((c) => ({
  nom: nomPropre(c.categorie.replace(/^Nos |^Notre /, '')),
  titre: nomPropre(c.categorie),
  id: slug(c.categorie.replace(/^Nos |^Notre /, '')),
  vins: /vin/i.test(c.categorie),
  unite: /vin/i.test(c.categorie) ? ['vin', 'vins'] : /café|digestif/i.test(c.categorie) ? ['boisson', 'boissons'] : ['plat', 'plats'],
  plats: c.plats.map((p) => ({ nom: nomPropre(p.nom), description: propre(p.description || ''), prix: p.prix })),
}));
export const nbLignes = carte.reduce((t, c) => t + c.plats.length, 0);
const tous = carte.flatMap((c) => c.plats);
export const plat = (debut) => {
  const p = tous.find((x) => x.nom.toLowerCase().startsWith(debut.toLowerCase()));
  if (!p) throw new Error('Plat introuvable : ' + debut);
  return p;
};

// Spécialités (champ `specialites`), rapprochées de leur ligne de carte pour le prix.
export const assiettes = [
  ['Noix de Saint-Jacques à la crème de truffe', 'Noix de Saint-Jacques'],
  ['Tagliata di manzo au gorgonzola', 'Tagliata di manzo au gorgonzola'],
  ['Tortellini ricotta truffée et gorgonzola', 'Tortellini ricotta truffée'],
  ['Linguine carbonara, sans crème', 'Linguine carbonara'],
  ['Scampis burrata e nduja', 'Scampis burrata'],
  ['Gambas alla plancia', 'Gambas alla plancia'],
  ['Tiramisu maison', 'Tiramisu maison'],
].map(([titre, cle]) => ({ titre: apos(titre), prix: plat(cle).prix }));

// Avis (champ `extraits_avis`).
const mois = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
export const extraits = d.extraits_avis.map((a) => {
  const m = a.source.match(/^(.*?)\s*\((.*)\)$/);
  const date = a.date ? (([y, mo]) => `${mois[+mo - 1]} ${y}`)(a.date.split('-')) : null;
  return {
    texte: apos(a.texte), plateforme: (m ? m[1] : a.source).replace(/ via .*$/, ''), auteur: m ? m[2] : null, date,
    lang: /^Really|^Absolutely/.test(a.texte) ? 'en' : 'fr',
  };
});
const virgule = (n) => String(n).replace('.', ',');
export const notes = [
  { nom: 'Google', note: virgule(avis.google.note), nombre: avis.google.nombre },
  { nom: 'Tripadvisor', note: virgule(avis.tripadvisor.note), nombre: avis.tripadvisor.nombre },
];
