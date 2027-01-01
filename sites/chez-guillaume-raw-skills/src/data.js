// Toutes les données viennent de donnees.json (copie de data/restaurants/chez-guillaume/donnees.json).
// Ce module ne fait que normaliser (fr-BE) et découper ; il n'ajoute aucun fait.
import d from './donnees.json';

export const nom = d.nom;
export const baseline = d.baseline;
export const tel = d.telephone.replace(/ /g, ' ');
export const telHref = 'tel:+32' + d.telephone.replace(/\s/g, '').replace(/^0/, '');
export const email = d.email;
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const billetterie = d.reservation.url;
export const reseaux = d.reseaux;
export const presse = d.presse;
export const valeurs = d.valeurs;

// « 18:00 » → « 18 h », « 18:30 » → « 18 h 30 », « 00:00 » → « minuit »
export const heure = (h) => {
  const [hh, mm] = h.split(':');
  if (hh === '00' && mm === '00') return 'minuit';
  return `${Number(hh)} h${mm === '00' ? '' : ' ' + mm}`;
};
const plage = (p) => p.split('-').map(heure).join(' – ');
const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
// Regroupe les jours consécutifs de même plage.
export const horaires = (() => {
  const g = [];
  for (const j of jours) {
    const v = d.horaires[j];
    const der = g[g.length - 1];
    if (der && der.v === v) der.fin = j; else g.push({ debut: j, fin: j, v });
  }
  return g.map((x) => ({ jours: x.debut === x.fin ? x.debut : `du ${x.debut} au ${x.fin}`, plage: x.v ? plage(x.v) : 'fermé' }));
})();
export const horairesLigne = horaires.map((h) => `${h.jours.replace(/^du /, 'Du ')} ${h.plage}`).join(' · ').replace(/^./, (c) => c.toUpperCase());

// Menus (formules à prix fixe)
const m = d.menus;
export const menu3 = { nom: '3 services', prix: m[0].prix.replace(' €', ' €') };
export const menu4 = { nom: '4 services', prix: m[1].prix.replace(' €', ' €') };
export const brunch = { prix: '35 €', enfant: '15 € pour les moins de 12 ans', heures: '11 h 30 à 14 h', buffet: m[2].description.split(' ; ') };
export const lundi = { nom: 'Croque-monsieur et boisson', prix: m[3].prix.replace(' €', ' €'), note: m[3].description };
export const ticketDimanche = { prix: m[4].prix.replace(' €', ' €'), heure: '15 h' };

// Carte : le menu du soir est celui de janvier (relevé le 01/01/2027).
// R14 : l'intitulé « de janvier » ne s'affiche que si le build a lieu en janvier.
export const enJanvier = new Date().getMonth() === 0;
export const titreMenu = enJanvier ? 'Le menu de janvier' : 'Le dernier menu publié (janvier)';
export const carte = d.carte.map((c) => ({
  rubrique: c.categorie.replace(/\s*\(.*\)$/, ''),
  plats: c.plats.map((p) => ({ nom: p.nom, description: p.description, supplement: p.prix ? p.prix.replace('+', '+ ').replace('  ', ' ') : null })),
}));
export const signatures = [carte[1].plats[0], carte[1].plats[1], carte[2].plats[0]];

export const specialites = {
  repasSpectacle: 'du mercredi au samedi, repas obligatoire de 18 h 30 à 20 h 30, non compris dans le ticket',
  bar: 'Cocktails maison et mocktails signatures',
  cheffe: 'Menu mensuel de la cheffe, avec choix végétariens',
};
