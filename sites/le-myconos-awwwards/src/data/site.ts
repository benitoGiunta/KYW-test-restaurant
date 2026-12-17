// Contenu du Myconos (variante awwwards). Sources : data/restaurants/le-myconos/{donnees.json,dossier.md}.
// Hypothèses (RAPPORT/ETAT.md) : aucun e-mail connu (donc pas de mailto) ; pas de module de réservation en ligne,
// la réservation se fait par téléphone aux heures d'ouverture ; l'adresse retenue est celle du site (8, pas 12-14, siège BCE) ;
// l'année 1986 est celle de L'Avenir (mois à confirmer) ; aucun élément fictif n'est utilisé dans cette phase.
const NB = '\u00a0';
export const site = {
  nom: 'Le Myconos',
  baseline: 'Restaurant grec au cœur du vieux Namur',
  description: 'Le Myconos, restaurant grec familial rue de la Halle à Namur : mézès, brochettes, agneau, moussaka et terrasse bleue dans le piétonnier. Réservation au 081 23 19 18.',
  typeCuisine: 'Cuisine grecque',
  adresse: { rue: 'Rue de la Halle', numero: '8', cp: '5000', commune: 'Namur', pays: 'BE' },
  geo: { lat: 50.4628556, lon: 4.8653821 },
  telephone: '+3281231918',
  telephoneHref: 'tel:+3281231918',
  telephoneLisible: `081${NB}23${NB}19${NB}18`,
  facebook: 'https://www.facebook.com/pages/Le-Myconos/199770383385499',
  siteActuel: 'http://le-myconos.be/',
  planUrl: 'https://www.openstreetmap.org/?mlat=50.4628556&mlon=4.8653821#map=19/50.4628556/4.8653821',
  depuis: 1986,
  credit: 'Photos : Le Myconos',
  // Réservation : téléphone uniquement (donnees.json : reservation.url = null).
  reservationUrl: '/reservation/',
};
export const reseaux = [{ nom: 'Facebook', url: site.facebook }];

type Plage = { debut: string; fin: string };
const midi: Plage = { debut: '12:00', fin: '14:30' };
const soir: Plage = { debut: '18:00', fin: '22:00' };
const soirTard: Plage = { debut: '18:00', fin: '22:30' };
const heure = (h: string) => { const [a, b] = h.split(':'); return b === '00' ? `${+a}${NB}h` : `${+a}${NB}h${NB}${b}`; };
const fmt = (p: Plage) => `${heure(p.debut)} à ${heure(p.fin)}`.replace(' à ', `${NB}à${NB}`);
export const jours: { nom: string; schema: string; plages: Plage[]; libelles: string[] }[] = [
  { nom: 'Lundi', schema: 'Monday', plages: [midi, soir] },
  { nom: 'Mardi', schema: 'Tuesday', plages: [midi, soir] },
  { nom: 'Mercredi', schema: 'Wednesday', plages: [] },
  { nom: 'Jeudi', schema: 'Thursday', plages: [soir] },
  { nom: 'Vendredi', schema: 'Friday', plages: [midi, soirTard] },
  { nom: 'Samedi', schema: 'Saturday', plages: [midi, soirTard] },
  { nom: 'Dimanche', schema: 'Sunday', plages: [midi, soir] },
].map((j) => ({ ...j, libelles: j.plages.map(fmt) }));

export const fermetures = `Fermé les 23, 24, 25, 30 et 31${NB}décembre et le 1er${NB}janvier${NB}2027`;

export const specialites = [
  { nom: 'Le Mézès', desc: 'tarama, tzatziki, feta, dolmas, gambas, calamars frits et salade', prix: 18.7 },
  { nom: 'La Brochette Myconos', desc: 'déclinaison d’agneau avec côte et médaillon', prix: 24.5 },
  { nom: 'Le Gigot d’agneau flambé au cognac grec', desc: 'à partir de deux couverts, prix par personne', prix: 27.5 },
  { nom: 'La Moussaka', desc: 'gratin d’agneau et d’aubergine', prix: 20 },
  { nom: 'Les Dolmas', desc: 'feuilles de vigne farcies au haché d’agneau maison, quatre pièces', prix: 14 },
  { nom: 'Les Loukanikas', desc: 'merguez d’agneau maison', prix: 21 },
];

export const menus = [
  { nom: 'Menu groupes à 40\u00a0€', prix: 40, desc: 'Apéritif Myconos ou cocktail sans alcool maison ; au choix plateau du chef, gigot d’agneau flambé au Metaxá, trio de filets de poissons grillés, mézès en plat ou mijoté d’agneau à la feta ; tartufo glacé vanille et moka ; digestif du patron ; demi-litre de vin de la maison par personne ou équivalent en softs.' },
  { nom: 'Menu groupes à 55\u00a0€', prix: 55, desc: 'Apéritif ; entrée au choix (dolmas, bourékias ou mézès d’entrées) ; plat au choix (plateau du chef, gigot d’agneau flambé, brochette de poulet, pavé de saumon, mijoté d’agneau) ; tartufo glacé ; café, décaféiné, infusion ou thé ; digestif du patron ; demi-litre de vin de la maison par personne.' },
];

export const presse = {
  texte: 'On ne casse plus la vaisselle au Myconos. Mais on y retrouve toujours le généreux soleil de Grèce dans les mezzes et les grillades.',
  source: 'Presse locale, extrait reproduit sur le site du restaurant (média et date non précisés)',
};

export const histoire = [
  'Takis, Panagiotis Grigoropoulos, arrivé en Belgique à vingt ans, reprend en 1986 le commerce de la rue de la Halle, peu après l’aménagement du piétonnier. Le mois varie selon les sources : il reste à confirmer.',
  'Ses enfants, Vangelis et Alexandra, travaillent en cuisine. La carte a peu changé en vingt-cinq ans : des grillades, des mézès, une moussaka maison.',
  'La maison se décrit en trois mots : cuisine grecque simple et fraîche, cadre familial et authentique. Les dolmas et les loukanikas sont faits sur place.',
];
export const avisExtraits = [
  { texte: 'Les cuissons sont parfaites, le service courtois, attentionné et rapide.', source: 'Sluurpy, avis d’un client (sans date)' },
  { texte: 'Toujours été satisfaite, ambiance familiale.', source: 'Sluurpy, avis d’une cliente (sans date)' },
];
