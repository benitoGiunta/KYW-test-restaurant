// Toutes les données viennent de data/restaurants/diabolo-events/donnees.json (aucune invention).
import d from '../../../data/restaurants/diabolo-events/donnees.json';

const NBSP = '\u00a0';
// Prix au format fr-BE : « 19,5 € » → « 19,50 € »
export const prix = (p) => {
  if (!p) return null;
  return p.replace(/(\d+),(\d)(?!\d)/g, '$1,$20').replace(/ €/g, `${NBSP}€`);
};

export const nom = 'La Piste Mettet';
export const societe = 'Diabolo Events';
export const baseline = 'Le Grand Prix de la Raclette';
export const accroche = 'À table. Prêts. Raclez.';
export const tel = d.telephone; // 0499 47 94 95
export const telHref = 'tel:+32' + d.telephone.replace(/\s/g, '').replace(/^0/, '');
export const email = d.email;
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const reservation = { url: d.reservation.url, pilotes: '2 à 20 pilotes' };
export const instagram = d.reseaux.instagram;
export const instagramNom = '@lapiste.brasserie';
export const reglement = d.reglement;
export const supplements = d.supplements;
export const mentions = d.mentions;
export const entreprises = d.entreprises;

// Saison (R14) : l'état affiché dépend de la date de build.
export const saison = { debut: new Date('2026-11-19'), fin: new Date('2027-02-07T23:59:59'), debutTxt: '19 novembre 2026', finTxt: '7 février 2027' };
const maintenant = new Date();
export const etatSaison = maintenant < saison.debut ? 'avant' : maintenant > saison.fin ? 'apres' : 'pendant';

const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
export const horaires = jours.map((j) => {
  const v = d.horaires[j];
  const ouvert = v && v !== 'fermé';
  const m = ouvert && v.match(/(\d{1,2}):(\d{2})/);
  return { jour: j, ouvert, texte: ouvert ? `dès ${Number(m[1])}${NBSP}h` : 'fermé' };
});
export const horairesLigne = 'Du jeudi au dimanche dès 18\u00a0h';

const nettoyerCat = (c) => {
  const m = c.match(/^(.*?)\s*\((.*)\)$/);
  return m ? { titre: m[1], genre: m[2] } : { titre: c, genre: '' };
};
const chicaneDesc = d.carte.find((c) => c.categorie.startsWith('La course')).plats[0].description;
export const carte = d.carte.map((c, i) => ({
  ...nettoyerCat(c.categorie),
  id: `virage-${i + 1}`,
  numero: i + 1,
  court: nettoyerCat(c.categorie).titre.replace(/^(Le |La |L’|L')/, ''),
  plats: c.plats.map((p) => ({
    nom: p.nom,
    description: p.description === 'idem' ? null : p.description,
    prix: prix(p.prix),
  })),
  commun: c.categorie.startsWith('La course') ? chicaneDesc : null,
}));
// La description commune aux Chicane est donnée une fois pour la famille.
carte.forEach((c) => { if (c.commun) c.plats.forEach((p) => { p.description = null; }); });

export const chicanes = carte.find((c) => c.genre === 'raclettes').plats.map((p) => ({
  ...p,
  fromage: p.nom.split('–')[1]?.trim() ?? p.nom,
}));

const formulesSource = d.menus.map((m, i) => {
  const mm = m.prix.match(/^([\d,]+) € \/ pilote \((.*)\)$/);
  return {
    nom: m.nom,
    // Condition du site actuel : le tarif préférentiel est réservé au paiement en ligne à l'avance.
    description: m.description.replace("(dès 4, payé à l'avance)", ". Dès 4 pilotes. Le tarif de 15 € est réservé au paiement en ligne à l'avance.").replace(' . ', '. '),
    prix: mm ? `${mm[1]}${NBSP}€` : prix(m.prix),
    unite: mm ? 'par pilote' : null,
    condition: mm ? mm[2] : null,
    brut: prix(m.prix),
    option: !mm,
  };
});

// Ordre du client : Pole position (Le Podium), P2, P3, puis l’option.
export const formules = [...formulesSource.filter((f) => !f.option).reverse(), ...formulesSource.filter((f) => f.option)];

export const specialites = d.specialites;
export const valeurs = d.valeurs.map((v) => {
  const m = v.match(/^(.*?)\s*\((.*)\)$/);
  return m ? { produit: m[1], lieu: m[2] } : { produit: v, lieu: '' };
});
export const positionnement = d.positionnement;
export const typeCuisine = d.type_cuisine;
