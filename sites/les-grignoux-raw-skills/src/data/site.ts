// Toutes les données viennent de donnees.json (copie de data/restaurants/les-grignoux/donnees.json).
// Normalisation seulement : casse, format fr-BE des heures (11 h – 23 h), espaces insécables. Aucun fait ajouté.
import d from './donnees.json';

const nbsp = '\u00a0';
export const fr = (s: string) => s.replace(/« /g, `«${nbsp}`).replace(/ »/g, `${nbsp}»`).replace(/'/g, '’');
const heure = (h: string) => h.replace(/(\d{1,2})h/g, `$1${nbsp}h`).replace(/-/g, ' – ').replace(/\b00\u00a0h/g, 'minuit');

export const nom = 'Brasserie Sauvenière';
export const maison = 'Les Grignoux';
export const typeCuisine = d.type_cuisine;
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const tel = d.telephone; // « +32 4 222 27 78 »
export const telHref = 'tel:' + d.telephone.replace(/\s/g, '');
export const email = d.email;
export const reseaux = { instagram: d.reseaux.instagram, facebook: d.reseaux.facebook };
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${d.geo.lat},${d.geo.lon}`;

// Horaires : chaque jour a deux créneaux (bar, cuisine).
const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const horaires = jours.map((j) => {
  const [bar, cuisine] = (d.horaires as Record<string, string>)[j].split(' ; ');
  return { jour: j, bar: heure(bar.replace(/^Bar /, '')), cuisine: heure(cuisine.replace(/^restauration /, '')) };
});
export const horairesLigne = `Bar dès 11${nbsp}h (12${nbsp}h le week-end), cuisine de 12${nbsp}h à 21${nbsp}h (22${nbsp}h vendredi et samedi)`;
export const saison = 'du 1er avril au 31 décembre';
// R14 : deux états selon la date de build. Janvier à mars : la saison affichée n'est pas garantie.
const mois = new Date().getMonth();
export const horsSaison = mois <= 2;

// Source : grignoux.be/fr/brasserie-sauveniere (site-actuel, dossier « Matière à site » 5 et 6).
export const terrasse = `À la belle saison, la vaste terrasse ombragée, isolée des bruits de la ville, prolonge la brasserie. Le wifi est gratuit.`;
export const agenda = 'https://www.grignoux.be/fr/agenda';

// Horaires schema.org (bar = ouverture de l'établissement), bornés à la saison annoncée.
const joursSchema = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const annee = new Date().getFullYear();
export const horairesSchema = jours.map((j, i) => {
  const [, opens, closes] = (d.horaires as Record<string, string>)[j].match(/^Bar (\d{2})h-(\d{2})h/)!;
  return { '@type': 'OpeningHoursSpecification', dayOfWeek: joursSchema[i], opens: `${opens}:00`, closes: `${closes}:00`, validFrom: `${annee}-04-01`, validThrough: `${annee}-12-31` };
});

// Carte : 7 rubriques, 41 lignes + 2 formules (forme « entre 15 et 60 lignes », R11).
const ancre = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const carte = d.carte.map((r) => ({
  rubrique: fr(r.categorie),
  id: ancre(r.categorie),
  plats: r.plats.map((p) => ({ nom: fr(p.nom.replace(/ \((\d+) cl\)/, '')), volume: (p.nom.match(/\((\d+) cl\)/) || [])[1] ? `${(p.nom.match(/\((\d+) cl\)/) || [])[1]}${nbsp}cl` : null, description: p.description ? fr(p.description) : null, prix: p.prix.replace(' €', `${nbsp}€`) })),
}));
export const lignesCarte = carte.reduce((t, r) => t + r.plats.length, 0);
const prixDe = (n: string) => carte.flatMap((r) => r.plats).find((p) => p.nom === n)!;
export const signatures = [prixDe('1 boulet à la liégeoise'), prixDe('1 boulet végétarien'), prixDe('La Grignoux dorée 5,2 %')];
export const formules = d.menus.map((m) => ({ nom: fr(m.nom), prix: m.prix.replace(' €', `${nbsp}€`), description: fr(m.description).replace(/(\d+)h\b/g, `$1${nbsp}h`) }));
// « La suggestion du chef + 1 soft ou 1 café » et « CinéMiam : … »
export const suggestion = formules[0];
export const cinemiam = { ...formules[1], titre: 'CinéMiam', detail: '1 repas à la Brasserie + café offert + 1 film au Sauvenière' };

export const valeurs = ['Produits bio ou régionaux', 'Tout est fait maison', 'Suggestions végétariennes', `Label «${nbsp}C’est pas la mère à boire${nbsp}» (allaitement)`, 'Projet Duo2Change avec l’asbl INTERRA'];
export const presse = d.presse.map((p) => ({ ...p, titre: fr(p.titre), annee: p.date.slice(0, 4) }));
// Frise : dates adossées à un article de presse de donnees.json.
export const frise = [
  { annee: '1975', texte: 'Naissance des Grignoux à Liège. Le nom vient des «\u00a0grincheux\u00a0», faction populaire opposée aux Chiroux.', media: 'DH', lien: d.presse[0].url },
  { annee: '1993', texte: 'Ouverture du Churchill, deuxième cinéma des Grignoux.', media: 'L’Avenir', lien: d.presse[1].url },
  { annee: '2008', texte: 'Le complexe Sauvenière ouvre en mai : quatre salles et sa brasserie.', media: 'L’Avenir', lien: d.presse[1].url },
  { annee: '2025', texte: 'Les Grignoux fêtent leurs 50 ans ; la cour de la brasserie devient une scène à ciel ouvert.', media: 'DH', lien: d.presse[0].url },
];
export const groupe = d.etablissements_groupe.filter((e) => e.adresse).map((e) => ({ nom: fr(e.nom), adresse: e.adresse! }));
export const ptitDej = 'Ciné P’tit Dej : petit-déjeuner buffet à 9\u00a0h puis séance à 11\u00a0h, le dimanche, à Liège et à Namur.';
