// Seule source de faits : data/restaurants/sabai-sabai/donnees.json (normalisé ici : fr-BE, œ, espaces).
import d from '../../../data/restaurants/sabai-sabai/donnees.json';

const propre = (s = '') =>
  String(s)
    .replace(/\boeuf/g, 'œuf')
    .replace(/\s+,/g, ',')
    .replace(/(\d{1,2})\s*:\s*00\s*-\s*(\d{1,2})\s*:\s*(\d\d)/g, (_, a, b, m) => `de ${a}\u00a0h à ${b}\u00a0h${m === '00' ? '' : `\u00a0${m}`}`)
    .replace(/(?<!\d)\s*:\s*|\s*:\s*(?!\d)/g, ' : ')
    .replace(/\s{2,}/g, ' ')
    .replace(/'/g, '’')
    .trim();

export const prix = (p) =>
  p == null ? '' : new Intl.NumberFormat('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(p) + '\u00a0€';

export const nom = 'Thaï Café Forest';
export const societe = 'Sabai Sabai SA';
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const tel = d.telephone; // 02/888.80.80
export const telAffiche = '02 888 80 80';
export const telHref = 'tel:+3228888080';
export const email = d.email;
export const reservation = d.reservation.url;
export const carteEnLigne = 'https://menu.thai.cafe/fr/forest';
export const reseaux = { instagram: d.reseaux.instagram, facebook: d.reseaux.facebook, tiktok: d.reseaux.tiktok };
export const presse = d.presse.map((p) => ({ ...p, titre: p.titre.replace(/'/g, '’') }));

// Horaires : identiques tous les jours → une phrase (R15).
const h = Object.values(d.horaires);
export const horairesIdentiques = h.every((x) => x === h[0]);
const fmtH = (s) => s.replace(/^0/, '').replace(':00', '\u00a0h').replace(/:(\d\d)/, '\u00a0h\u00a0$1');
const [ouv, ferm] = h[0].split('-');
export const horairePhrase = horairesIdentiques ? `Tous les jours, de ${fmtH(ouv)} à ${fmtH(ferm)}` : null;
export const horaires = d.horaires;

// Lunch (menus)
const l = d.menus[0];
export const lunch = { nom: l.nom, prix: prix(l.prix), description: 'Entrée et plat au choix, tous les jours jusqu’à 15\u00a0h\u00a030' };

// Carte : familles regroupées (Entrées, Plats, Desserts, Boissons).
const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const familles = d.carte.map((c) => {
  const [groupe, sous] = c.categorie.split(' · ');
  return {
    id: slug(c.categorie),
    groupe,
    titre: propre(sous || groupe),
    plats: c.plats.map((p) => ({ nom: propre(p.nom), description: propre(p.description || ''), prix: prix(p.prix) })),
  };
});
export const groupes = [...new Set(familles.map((f) => f.groupe))].map((g) => ({ nom: g, familles: familles.filter((f) => f.groupe === g) }));
export const nbLignes = familles.reduce((t, f) => t + f.plats.length, 0);

const trouve = (famille, n) => {
  const f = familles.find((x) => x.titre === famille || x.id.includes(slug(famille)));
  const p = f && f.plats.find((x) => x.nom === n);
  if (!p) throw new Error(`Plat introuvable : ${famille} / ${n}`);
  return p;
};

// Signatures de l'accueil (R13) : plats réels avec prix réels.
export const signatures = [
  { ...trouve('Woks', 'Pad Thai'), photo: '01-pad-thai' },
  { ...trouve('À la Vapeur', 'Assortiment Dim Sum Wong'), photo: '11-assortiment-dim-sum' },
  { ...trouve('Currys', 'Curry Découverte'), photo: '06-panang' },
  { ...trouve('Croustillantes', 'Popia Koong'), photo: '15-popia-koong' },
];

// Sélection illustrée de la carte (niveau 2 : signatures avec photo).
export const selection = [
  { ...trouve('Woks', 'Pad Thai'), photo: '01-pad-thai' },
  { ...trouve('À la Vapeur', 'Quatuor du Chef'), photo: '08-quatuor-du-chef' },
  { ...trouve('Croustillantes', 'Luam Mit'), photo: '12-luam-mit' },
  { ...trouve('Croustillantes', 'Popia Koong'), photo: '15-popia-koong' },
  { ...trouve('Soupes Traditionnelles Thaïes', 'Tom Yam Koong (L)'), photo: '16-tom-yam-koong-l' },
  { ...trouve('Currys', 'Masaman'), photo: '09-masaman' },
];

export const mattagne = familles.flatMap((f) => f.plats).filter((p) => /Yves Mattagne/.test(p.description)).map((p) => p.nom);
export const valeurs = d.valeurs;
