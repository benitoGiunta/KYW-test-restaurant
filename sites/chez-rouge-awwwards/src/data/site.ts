// Données de Chez Rouge. Source : data/restaurants/chez-rouge/{donnees.json,dossier.md} (recherche du 01/12/2026).
// HYPOTHÈSES (voir RAPPORT.md) :
// - Adresse : Rue Saint-Jean 7 (site, Le Vif, Moustique, Gault&Millau) ; restaurants.json donne Rue des Fripiers 9 (siège BCE, non repris).
// - Réservation : le client passe par Zenchef (widget sur chezrouge.be) ; le lien externe est donc chezrouge.be.
// - Horaires des boissons (lundi et dimanche) : non publiés, seule la mention « boissons seulement » est reprise.
// - Aucune photo de salle ni de plat : le site s'appuie sur le dessin de façade et le logo fournis par le client.
// - Aucun avis, aucune note : non prouvés (le 4,7 sur 110 de Zenchef est à confirmer, non repris).
// Tout élément sans `placeholder` vient du dossier. `placeholder: true` = complément fictif (aucun ici).

export const NBSP = ' ';
export const site = {
  nom: 'Chez Rouge',
  baseline: 'Bistrot de quartier',
  description: 'Chez Rouge, bistrot de quartier au 7 rue Saint-Jean à Namur : carte courte, assiettes généreuses, cuisine ouverte sur la salle. Cuisine du mardi au samedi, bar tous les jours.',
  typeCuisine: 'Cuisine de bistrot ouverte sur le monde, carte courte',
  adresse: { rue: 'Rue Saint-Jean', numero: '7', cp: '5000', commune: 'Namur', pays: 'BE' },
  telephone: '+3281137473',
  telephoneLisible: `+32${NBSP}81${NBSP}13${NBSP}74${NBSP}73`,
  email: 'hello@chezrouge.be',
  reservationUrl: 'https://www.chezrouge.be',
  planUrl: 'https://www.google.com/maps/search/?api=1&query=Rue+Saint-Jean+7+5000+Namur',
  instagram: 'https://www.instagram.com/chez.rouge.namur/',
  groupeMin: 14, // « plus de 14 personnes : par téléphone »
  releveCarte: '1er décembre 2026',
} as const;
export const telephoneHref = `tel:${site.telephone}`;

/** Jours de la semaine : `manger` = cuisine ouverte (midi et soir), le bar est ouvert tous les jours. */
export const semaine = [
  { court: 'Lun', long: 'Lundi', manger: false },
  { court: 'Mar', long: 'Mardi', manger: true },
  { court: 'Mer', long: 'Mercredi', manger: true },
  { court: 'Jeu', long: 'Jeudi', manger: true },
  { court: 'Ven', long: 'Vendredi', manger: true },
  { court: 'Sam', long: 'Samedi', manger: true },
  { court: 'Dim', long: 'Dimanche', manger: false },
] as const;
export const services = {
  midi: { label: `12${NBSP}h à 14${NBSP}h30`, ouverture: '12:00', fermeture: '14:30' },
  soir: { label: `18${NBSP}h à 21${NBSP}h30`, ouverture: '18:00', fermeture: '21:30' },
} as const;
export const jsonJours = ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export interface Plat { nom: string; desc?: string; prix: string; phare?: boolean; placeholder?: boolean }
export interface Rubrique { id: string; titre: string; plats: Plat[] }
const e = (n: number) => `${n}${NBSP}€`;
export const carte: Rubrique[] = [
  { id: 'partager', titre: 'À partager', plats: [
    { nom: 'Planche de charcuteries et fromages', desc: 'de chez KAAS', prix: e(17) },
    { nom: 'Petits gris à l’ail', desc: '6 pièces', prix: e(16) },
    { nom: 'Tarama maison', desc: 'crackers', prix: e(10) },
  ] },
  { id: 'entrees', titre: 'Entrées', plats: [
    { nom: 'Croquette maison', desc: 'chorizo, parmesan, mayo basilic', prix: `1${NBSP}pièce ${e(9)}\n2${NBSP}pièces ${e(18)}`, phare: true },
    { nom: 'Hamachi', desc: 'ajo blanco, piment, pomme', prix: e(19) },
    { nom: 'Poireaux', desc: 'vinaigrette, noix', prix: e(12) },
    { nom: 'Foie gras maison', desc: 'échalote gingembre, toast', prix: e(22) },
  ] },
  { id: 'plats', titre: 'Plats', plats: [
    { nom: 'Porc confit', desc: 'chou et oignons soja, sauce sésame', prix: e(28) },
    { nom: 'Saucisse', desc: 'purée, jus de viande, salade', prix: e(23), phare: true },
    { nom: 'Pêche du jour', desc: 'chou-fleur au vadouvan, noisette', prix: e(28) },
    { nom: 'Risotto aux champignons', desc: 'pecorino, noisettes', prix: e(24) },
  ] },
  { id: 'desserts', titre: 'Desserts', plats: [
    { nom: 'Cake au citron vert', desc: 'chantilly mascarpone', prix: e(10) },
    { nom: 'Cacahuètes caramélisées', desc: 'chocolat, glace vanille', prix: e(12) },
    { nom: 'Affogato comme un tiramisu', prix: e(11), phare: true },
  ] },
];
export const boissons = ['vins nature et biodynamiques', 'bières en canette (Surréaliste, Borinage, iLLeGaaL)', 'cocktails', 'kombucha frais'];

export const equipe = [{ nom: 'Antoine Noel', role: 'Chef', note: 'passé par le Comptoir de l’Eau Vive' }];
export const salle = ['une longue banquette en bois', 'des chaises d’écolier', 'un bardage de menuisier rétroéclairé', 'une cuisine ouverte sur la salle', 'une terrasse ombragée'];
export const presse = [
  { media: 'Le Vif Weekend', date: '10 septembre 2026', titre: 'Le bistrot de quartier qu’on aimerait avoir en bas de chez soi', detail: '4 étoiles sur 5', url: 'https://weekend.levif.be/culinaire/critique-restaurant-chez-rouge/' },
  { media: 'Moustique', date: '25 septembre 2026', titre: 'Ce bistrot de quartier qui fait voyager dans l’assiette', detail: 'Éric Boschman', url: 'https://www.moustique.be/tendances/2026/09/25/chez-rouge-a-namur-ce-bistrot-de-quartier-qui-fait-voyager-dans-lassiette-L274E5UQNVBGHE432SYRWB6DNU/' },
  { media: 'Gault&Millau Belgique', date: '', titre: 'H!P of the Year 2027 Wallonie', detail: 'mentions New et Terrace', url: 'https://www.gaultmillau.be/en/hip/chez-rouge-namur' },
];
