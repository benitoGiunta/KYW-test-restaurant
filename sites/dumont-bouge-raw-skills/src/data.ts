// Toutes les données viennent de data/restaurants/dumont-bouge/donnees.json (exceptions sourcées sur site-actuel/dumont1958/ : prix des thés, téléphone de Namur, formulation de l'atelier).
import R from '../../../data/restaurants/dumont-bouge/donnees.json';

export { R };
export const nom = R.nom; // « Dumont Bouge »
export const adresse = `${R.adresse.rue} ${R.adresse.numero}`;
export const commune = `${R.adresse.cp} Bouge`;
export const telAffiche = R.telephone; // 081 22 96 02
export const telLien = 'tel:+3281229602';
export const email = R.email;
export const instagram = R.reseaux.instagram;
export const facebook = R.reseaux.facebook;
export const second = R.adresse_secondaire; // Rue de Marchovelette 9, Namur
export const telNamur = { affiche: '081 61 72 38', lien: 'tel:+3281617238' }; // dumont1958.com
export const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${adresse}, ${R.adresse.cp} Namur`)}`;
export const mapsNamur = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${second.rue} ${second.numero}, ${second.cp} Namur`)}`;

// Heures au format fr-BE : « 07:00 » → « 7 h », « 11:30 » → « 11 h 30 ».
export const h = (t: string) => {
  const [hh, mm] = t.trim().replace('h', ':').split(':');
  return `${Number(hh)} h${mm && mm !== '00' ? ` ${mm}` : ''}`;
};
export const plage = (p: string) => p.split('-').map(h).join(' – ');

export const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
type Semaine = Record<(typeof JOURS)[number], string>;
const bouge = R.horaires.bouge as Semaine;
const namur = R.horaires.namur_marchovelette as Semaine;
export const bougeUniforme = JOURS.every((j) => bouge[j] === bouge.lundi);
export const horairesBouge = bougeUniforme ? `Tous les jours, de ${plage(bouge.lundi).replace(' – ', ' à ')}` : '';
export const horairesNamur = JOURS.map((j) => ({ jour: j, valeur: namur[j] === 'fermé' ? 'Fermé' : plage(namur[j]) }));
export const petitDej = plage(R.horaires.petit_dejeuner);
export const brunch = plage(R.horaires.brunch);
export const horairesLigne = `${horairesBouge.replace('Tous les jours, de', 'Tous les jours,').replace(' à ', ' – ')}`;
export const semaineBouge = bouge;

// Carte : familles et rubriques normalisées depuis « Famille · Sous-famille · Rubrique (précision) ».
export type Plat = { nom: string; description: string | null; prix: string | null; formats?: { format: string; prix: string }[] };
export type Rubrique = { id: string; titre: string; precision: string | null; plats: Plat[]; sansPrix: boolean; formats: string[] };
export type Famille = { id: string; titre: string; rubriques: Rubrique[] };

const slug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const majuscule = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const heures = (s: string) => s.replace(/(\d{1,2})h(\d{2})/g, (_, a, b) => h(`${a}:${b}`)).replace(/\s*–\s*/g, ' – ');

const familles: Famille[] = [];
let dernierePrecision: string | null = null;
for (const c of R.carte) {
  const morceaux = c.categorie.split(' · ').map((m) => m.trim());
  let famille = morceaux[0].replace(/\s*\(.*\)$/, '');
  const dernier = morceaux[morceaux.length - 1];
  const m = dernier.match(/^(.*)\(([^()]*)\)$/);
  let titre = (m ? m[1].trim() : dernier).replace(/^Nos |^Les /, '');
  let precision = m ? m[2] : null;
  if (precision && /dumont1958|prix non publiés/.test(precision)) precision = null;
  if (precision) precision = heures(precision);
  if (c.categorie.includes('à la commande')) precision = 'À la commande, prix en magasin';
  if (precision && precision === dernierePrecision) precision = null; else if (precision) dernierePrecision = precision;
  if (morceaux.length === 3 && morceaux[1] !== morceaux[2] && !['Boissons', 'Desserts', 'Brunch', 'Petit-déjeuner'].includes(morceaux[1])) titre = `${morceaux[1]} ${titre.toLowerCase()}`;
  if (morceaux.length === 3 && ['Sandwichs'].includes(morceaux[1])) titre = majuscule(morceaux[2].replace('Dagobert ', 'Dagobert '));
  if (morceaux.length === 3 && ['Brunch', 'Petit-déjeuner'].includes(morceaux[1])) titre = `${morceaux[1]} · ${majuscule(titre)}`;
  if (titre === 'The Teatower') titre = 'Thés Teatower';
  titre = majuscule(titre);
  if (c.categorie.includes('Formules')) precision = [precision, 'prix à confirmer'].filter(Boolean).join(' · ');
  const the = c.categorie.endsWith('The Teatower'); // Carte-tearoom-Bouge.txt : « Chaque thé, 4,30 € »
  if (famille.startsWith('À emporter')) famille = 'À emporter';
  let f = familles.find((x) => x.titre === famille);
  if (!f) familles.push((f = { id: slug(famille), titre: famille, rubriques: [] }));
  const formats: string[] = [];
  const plats: Plat[] = c.plats.map((p) => {
    const prix = p.prix && p.prix.trim() ? p.prix.trim() : the ? '4,30 €' : null;
    if (prix && prix.includes(' / ')) {
      const fm = prix.split(' / ').map((x) => { const k = x.match(/^(.*?)\s+(\d+,\d{2} €)$/); return { format: k ? k[1] : x, prix: k ? k[2] : '' }; });
      fm.forEach((x) => { if (!formats.includes(x.format)) formats.push(x.format); });
      return { nom: p.nom, description: p.description, prix: null, formats: fm };
    }
    return { nom: p.nom, description: p.description, prix };
  });
  f.rubriques.push({ id: slug(`${famille}-${titre}`), titre, precision, plats, formats, sansPrix: plats.every((p) => !p.prix && !p.formats) });
}
export const carte = familles;
export const nbLignes = R.carte.reduce((s, c) => s + c.plats.length, 0);

export const trouve = (n: string) => {
  for (const f of familles) for (const r of f.rubriques) for (const p of r.plats) if (p.nom === n) return p;
  throw new Error(`Plat introuvable dans donnees.json : ${n}`);
};
export const formules = R.menus; // Formule Dumont 13,80 €, Formule Français 14,50 €
export const valeurs = R.valeurs.map((v) => v.replace(/\s*\(site\)$/, '').replace('Pains pétris et cuits chaque matin', "Pains, gâteaux et viennoiseries préparés chaque jour à l'atelier Dumont"));
