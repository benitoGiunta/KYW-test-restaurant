// Seule source de faits : data/restaurants/le-servais/donnees.json (lu tel quel, normalisé ici).
import d from '../../../data/restaurants/le-servais/donnees.json';

export const nom = d.nom;
export const adresse = d.adresse;
export const adresseTexte = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const email = d.email;
export const reseaux = d.reseaux;
export const reservation = d.reservation.url;

// Téléphone : la donnée porte sa provenance entre parenthèses ; on ne garde que le numéro.
const chiffres = (d.telephone.match(/^[\d/.\s]+/)?.[0] || '').replace(/\D/g, '');
export const tel = chiffres.replace(/^(\d{3})(\d{2})(\d{2})(\d{2})$/, '$1 $2 $3 $4');
export const telHref = 'tel:+32' + chiffres.replace(/^0/, '');

// Heures au format fr-BE : 09:00 -> 9 h, 09:30 -> 9 h 30, 00:00 -> minuit.
export const heure = (h) => {
  const [hh, mm] = h.split(':').map(Number);
  if (hh === 0 && mm === 0) return 'minuit';
  return `${hh}\u00a0h${mm ? '\u00a0' + String(mm).padStart(2, '0') : ''}`;
};
export const heuresTexte = (s) => s.replace(/(\d{1,2}):(\d{2})-(\d{1,2}):(\d{2})/g, (_, a, b, c, e) => `${heure(a + ':' + b)} à ${heure(c + ':' + e)}`).replace(/(\d{1,2}):(\d{2})/g, (_, a, b) => heure(a + ':' + b));

const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
export const horaires = jours.map((j) => {
  const [o, f] = d.horaires[j].split('-');
  return { jour: j, ouvre: o, ferme: f, texte: `${heure(o)} à ${heure(f)}` };
});
// Phrase unique (R15) : les jours ne diffèrent que par l'heure de fermeture.
const tard = horaires.filter((h) => h.ferme !== horaires[0].ferme).map((h) => h.jour);
export const horairesLigne = `7 jours sur 7 dès ${heure(horaires[0].ouvre)}, jusqu'à ${heure(horaires[0].ferme)}${tard.length ? ` (${tard.join(' et ')} jusqu'à ${heure(horaires.find((h) => h.jour === tard[0]).ferme)})` : ''}`;
export const cuisineLigne = 'Cuisine non-stop de 11\u00a0h\u00a030 à 22\u00a0h, jusqu\u2019à minuit le vendredi et le samedi';
export const petitDejLigne = 'Petit-déjeuner le samedi et le dimanche, de 9\u00a0h\u00a030 à 11\u00a0h\u00a030';

// Prix : "16.50 (1 pce) / 20.50 (2 pcs)" -> "16,50 € (1 pce) / 20,50 € (2 pcs)" ; "4.70 / 9.00" -> "4,70 / 9,00 €".
export const prix = (p) => {
  if (p == null) return null;
  const s = String(p);
  if (!/\d\.\d{2}/.test(s)) return s.replace(/(\d+) €/g, '$1\u00a0€');
  const v = s.replace(/(\d+)\.(\d{2})/g, '$1,$2');
  if (/\(/.test(v)) return v.replace(/(\d+,\d{2})/g, '$1\u00a0€');
  return v.replace(/ \/ /g, '\u00a0/ ') + '\u00a0€';
};
const texte = (t) => (t ? t.replace(/(\d+)\.(\d{2})\b/g, '$1,$2\u00a0€').replace(/ ; /g, ' · ') : null);

const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const CUISINE = 5; // les 5 premières rubriques sont celles du menu Cuisine, les suivantes du menu Bar.
// Écart de donnees.json avec le PDF cuisine (p. 2) : « Mardi spaghetti, la bolo à 12 € » est dans la colonne
// Pasta adultes, pas au menu enfants. La mention passe du Spaghet' bolo au Spaghetti bolognaise.
const corrections = { "Spaghet' bolo": null, 'Spaghetti bolognaise': 'Mardi spaghetti : tous les mardis, la bolo à 12 €' };
export const carte = d.carte.map((r, i) => {
  const m = r.categorie.match(/^(.*?)\s*\((.*)\)\s*$/);
  const titre = m ? m[1] : r.categorie;
  let note = m ? heuresTexte(m[2]) : null;
  if (note && m[2] === '1 / 6') note = 'Au verre ou par six';
  else if (note && /\d\s*c?l\b/.test(m[2])) note = `Formats ${m[2].replace(/ \/ /g, ', ')}`;
  else if (note === '-12 ans') note = 'Moins de 12 ans';
  else if (note) note = note.charAt(0).toUpperCase() + note.slice(1);
  return {
    id: slug(titre),
    titre,
    note,
    menu: i < CUISINE ? 'cuisine' : 'bar',
    plats: r.plats.filter((p) => !p.placeholder).map((p) => ({ nom: p.nom, description: p.nom in corrections ? corrections[p.nom] : texte(p.description), prix: prix(p.prix) })),
  };
});
export const nbLignes = carte.reduce((t, r) => t + r.plats.length, 0);
export const trouve = (nomPlat) => {
  for (const r of carte) for (const p of r.plats) if (p.nom === nomPlat) return { ...p, rubrique: r.titre };
  throw new Error('Plat introuvable dans donnees.json : ' + nomPlat);
};

export const menus = d.menus.filter((m) => !m.placeholder).map((m) => ({ ...m, prix: prix(m.prix), description: heuresTexte(m.description.replace(/ \(menu [^)]*\)/i, '')).replace(/(\d{1,2})h(\d{2})?\b/g, (_, h, mn) => h + '\u00a0h' + (mn ? '\u00a0' + mn : '')) }));
export const formulesGroupes = menus.filter((m) => /groupes/.test(m.nom)).map((m) => ({ ...m, nom: m.nom.replace(/\s*\(groupes\)/, '') }));
export const verriere = d.privatisation.verriere;
export const barEntier = d.privatisation.total;
export const presse = d.presse;
export const valeurs = d.valeurs;
export const patron = d.equipe.find((e) => e.role === 'patron')?.nom || null;
