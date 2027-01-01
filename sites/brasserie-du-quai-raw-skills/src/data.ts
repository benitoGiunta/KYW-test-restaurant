// Toutes les données factuelles viennent de data/restaurants/brasserie-du-quai/donnees.json (lu au build).
// Rien n'est inventé : un champ absent ne rend rien. Normalisation fr-BE des prix, des heures et de la casse.
import d from '../../../data/restaurants/brasserie-du-quai/donnees.json';

export const nom = d.nom; // « La Brasserie du Quai »
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
const tel = d.telephone.match(/^([\d ]+)\s*\((\+[\d ]+)\)/)!;
export const telAffiche = tel[1].trim(); // 081 65 70 03
export const telInter = tel[2].trim(); // +32 81 65 70 03
export const telHref = 'tel:' + telInter.replace(/\s/g, '');
export const email = d.email;
export const reservation = d.reservation.url; // lien existant du site actuel
export const instagram = d.reseaux.instagram;
export const facebook = d.reseaux.facebook;
// Première phrase seulement (le reste de donnees.json est non confirmé ou méthodologique).
export const histoire = d.histoire.split(' (site actuel).')[0].replace(/, grandes/, ' : grandes') + '.';
export const reprise = /départ à la retraite du chef de longue date/.test(d.histoire) ? 'après le départ à la retraite du chef de longue date' : null;

// Heures « 12:00-14:30 » → « 12 h – 14 h 30 »
const h = (t: string) => t.replace(/^0/, '').replace(/:00$/, '\u00a0h').replace(':', '\u00a0h\u00a0');
const plage = (p: string) => p.split(',').map((s) => s.trim().split('-').map(h).join(' à ')).join(' et de ');
export const saisons = [
  { id: 'hiver', label: 'De novembre à avril', services: plage(d.horaires.novembre_a_avril), mois: [10, 11, 0, 1, 2, 3] },
  { id: 'ete', label: 'De mai à octobre', services: plage(d.horaires.mai_a_octobre), mois: [4, 5, 6, 7, 8, 9] },
];
// R14 : le site est servi sans rebuild : les deux saisons sont écrites, « En ce moment » est posé côté client.
export const horairesPhrase = `Tous les jours. ${saisons.map((s) => `${s.label} : ${s.services}`).join('. ')}`;
export const ecaillerJours = 'du jeudi au lundi'; // horaires.note : « Banc d'écailler du jeudi au lundi »
// JSON-LD : créneaux communs aux deux saisons (prudents), la coupure de l'après-midi est conservée.
export const horairesSchema = d.horaires.novembre_a_avril.split(',').map((s) => s.trim().split('-'));

// Prix : « 20.00 » → « 20 € » ; « 19.20 » → « 19,20 € » ; « 25€ » / « 26.00€ » normalisés ; « 11.00 / 22.00 » → deux prix.
export const euro = (v: string) => {
  const n = Number(v.replace(/€/g, '').trim());
  if (Number.isNaN(n)) return v;
  return (Number.isInteger(n) ? String(n) : n.toFixed(2).replace('.', ',')) + '\u00a0€';
};
const guillemets = (t: string) => t.replace(/«\s*/g, '«\u00a0').replace(/\s*»/g, '\u00a0»');
// Les suggestions sont relevées en casse de titre : casse de phrase, noms propres exceptés.
const propres = new Set(['Saint-Jacques', 'Arlequin', '«Black', 'Black', 'Angus', 'Angus»', 'Grass-Fed']);
const phrase = (t: string) => t.split(' ').map((m, i) => (i === 0 || propres.has(m.replace(/[«»\u00a0]/g, '')) ? m : m.toLocaleLowerCase('fr'))).join(' ');
export type Ligne = { nom: string; precision: string | null; prix: string | null };
const ligne = (p: { nom: string; description: string | null; prix: string | null }): Ligne => {
  let prix: string | null = p.prix;
  let precision = p.description;
  if (prix && /\//.test(prix)) prix = null; // le détail 6/12 pièces ou 1/2 pièces est déjà dans la précision
  else if (prix && /prix du jour/i.test(prix)) prix = 'Prix du jour';
  else if (prix) prix = euro(prix);
  if (precision) precision = precision.replace(/(\d+),(\d\d) €/g, (_, a, b) => (b === '00' ? a : `${a},${b}`) + '\u00a0€');
  return { nom: guillemets(p.nom.replace(/\s+/g, ' ')), precision: precision && guillemets(precision), prix };
};
const titreFamille = (c: string) => c.replace(/\s*\(relevé[^)]*\)/, '').replace(/^Les plats : /, 'Plats : ').replace(/ :/g, '\u00a0:');
const idFamille = (c: string) => c.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const familles = d.carte.map((c: any) => ({
  id: idFamille(titreFamille(c.categorie)),
  titre: titreFamille(c.categorie),
  suggestion: /Suggestions/.test(c.categorie),
  ecailler: /écailler/.test(c.categorie),
  lignes: c.plats.map(ligne).map((l: Ligne) => (/Suggestions/.test(c.categorie) ? { ...l, nom: phrase(l.nom) } : l)) as Ligne[],
  releve: /relevé du 01\/01\/2027/.test(c.categorie) ? 'Relevé du 1er janvier 2027' : null,
}));
export const nbLignes = familles.reduce((s: number, f: any) => s + f.lignes.length, 0);
const trouve = (re: RegExp) => familles.flatMap((f: any) => f.lignes).find((l: Ligne) => re.test(l.nom))!;
export const plateaux = familles.find((f: any) => /plateaux/.test(f.titre))!.lignes as Ligne[];
export const huitres = familles.find((f: any) => /huîtres/.test(f.titre))!.lignes as Ligne[];
export const sole = trouve(/sole/i);
export const croquettes = trouve(/^Croquettes de crevettes/);
export const volauvent = trouve(/Royal/);
export const tartare = trouve(/^Tartare de saumon/);

// Avis et distinctions : seulement les chiffres publiés (pas les paraphrases).
export const google = { note: String(d.avis.google.note).replace('.', ','), nombre: Number(d.avis.google.nombre).toLocaleString('fr-BE') };
export const restoBe = { note: d.avis.resto_be.note, nombre: Number(d.avis.resto_be.nombre).toLocaleString('fr-BE') };
export const michelin = d.presse.find((p: any) => p.media === 'Guide Michelin')!;
export const citationMichelin = d.presse.find((p: any) => /texte/.test(p.media))!;
export const citation = citationMichelin.titre.replace(/^«\s*|\s*»$/g, '');
export const equipeCuisine = d.equipe.filter((e: any) => /cuisine/.test(e.role)).map((e: any) => e.nom); // Martin, Rémy
export const valeurs = d.valeurs;
export const specialites = d.specialites;

export const bonCadeau = 'https://www.brasserieduquai.be/cheque-cadeau/'; // page en ligne du site actuel
