// Contenu de Côté Meuse (sources : data/restaurants/cote-meuse/donnees.json + dossier.md, recherche du 30/11/2026).
// Hypothèses de la variante awwwards :
// - Heures d'ouverture inconnues : jeudi au samedi soir et dimanche midi (site actuel). Les plages horaires affichées
//   (18 h à 22 h, 12 h à 15 h) sont ILLUSTRATIVES (placeholder: true), à confirmer par le client.
// - Le menu du midi du jeudi au samedi évoqué par Paris Match (2024) n'est pas repris (à confirmer).
// - Aucun prix à l'unité n'est publié par le client : seuls le menu 3 services (48 €) et le réveillon (68 €) sont affichés.
// - Aucun avis, note, distinction inventés ; notes TripAdvisor / Tablebooker du dossier non reprises (non vérifiées).
// - Coordonnées GPS inconnues : plan en lien externe par recherche d'adresse.
// - Ancien nom du bateau (La Cuisine du BelRive, 2016) non repris : source à confirmer.
const NB = '\u00a0';

export const site = {
  name: 'Côté Meuse',
  baseline: 'Vous faire plaisir et prendre du plaisir.',
  description:
    'Côté Meuse, restaurant sur le bateau BelRive, au pied de l’Enjambée à Namur : menu 3 services à 48 €, terrasse sur la Meuse, salles privatisables.',
  url: 'https://kyw-test-restaurant.vercel.app',
  telephone: '081/61 57 95',
  telephoneHref: '+3281615795',
  email: 'info@cotemeuse.com',
  reservationUrl: 'https://www.cotemeuse.com/reservations',
  facebook: 'https://www.facebook.com/CoteMeuseduBelrive',
  instagram: 'https://www.instagram.com/cote_meuse_restaurant/',
  linkedin: 'https://www.linkedin.com/company/93822725/',
  siteClient: 'https://www.cotemeuse.com',
  credit: 'Photos : Côté Meuse',
};

export const adresse = { rue: 'Quai des Chasseurs Ardennais', numero: '3', cp: '5000', commune: 'Namur' };
export const planUrl =
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Quai des Chasseurs Ardennais 3, 5000 Namur');

/** Horaires : jours réels (site actuel), plages horaires illustratives. */
export const horaires = [
  { jours: 'Lundi, mardi, mercredi', detail: 'Fermé', placeholder: false },
  { jours: 'Jeudi, vendredi, samedi', detail: `Le soir, de 18${NB}h à 22${NB}h`, placeholder: true },
  { jours: 'Dimanche', detail: `Le midi, de 12${NB}h à 15${NB}h`, placeholder: true },
] as const;

export const menu = {
  nom: 'Menu 3 services',
  prix: `48${NB}€`,
  detail: 'Entrée, plat, dessert. Prix TTC. Servi à l’ensemble de la table à partir de 6 couverts.',
};

export const reveillon = {
  nom: 'Réveillon du 31 décembre 2026',
  prix: `68${NB}€ par personne`,
  intro: '4 services, sélection de vins, prosecco et champagne proposée.',
  services: [
    { titre: 'Mises en bouche', texte: 'Bonbon de saumon fumé et chair de crabe, feuilleté aux crevettes grises, tartare de veau, avocat, citron confit et tomates séchées.' },
    { titre: 'Foie gras', texte: 'Terrine de foie gras au gros sel et poivre du Sichuan, chutney de figues, pain brioché.' },
    { titre: 'Homard', texte: 'Ravioles de homard, crémeux de céleri-rave, coulis de crustacés.' },
    { titre: 'Volaille', texte: 'Volaille de nos Ardennes, mousseline de butternut, sauce aux morilles et vin jaune, coulis de cresson, millefeuille de pommes de terre.' },
    { titre: 'Dessert', texte: 'Dôme exotique, vanille, fruit de la passion, chocolat.' },
  ],
};

export type Plat = { nom: string; description: string; placeholder?: boolean };
export const carte: { categorie: string; plats: Plat[] }[] = [
  {
    categorie: 'Entrées',
    plats: [
      { nom: 'Carpaccio de saumon mariné', description: 'Baies roses, oignons rouges pickles, crème aigrelette' },
      { nom: 'Tartare de bœuf', description: 'Coulis de roquette, copeaux de foie gras' },
    ],
  },
  {
    categorie: 'Plats',
    plats: [
      { nom: 'Rouget-barbet', description: 'Légumes du soleil, coulis de poivrons, beurre blanc aux herbelettes' },
      { nom: 'Veau de lait', description: 'Légumes de saison, jus à la sauge, pomme de terre sarladaise' },
    ],
  },
  {
    categorie: 'Desserts',
    plats: [
      { nom: 'Nage de melons', description: 'Sorbet citron vert et menthe fraîche' },
      { nom: 'Vacherin glacé', description: 'Meringue et fruits rouges' },
    ],
  },
];

/** Les trois ponts du BelRive (faits du site actuel). */
export const ponts = [
  { cle: 'superieur', nom: 'Pont supérieur', role: 'La terrasse', fait: 'Sous la toile tendue ou les parasols, face à la Meuse et à la passerelle de l’Enjambée.' },
  { cle: 'intermediaire', nom: 'Pont intermédiaire', role: 'Le restaurant', fait: `Plus de 44${NB}couverts à table, derrière les baies vitrées sur la Meuse.` },
  { cle: 'inferieur', nom: 'Pont inférieur', role: 'La salle de réunion', fait: `Une longue table pour 24${NB}personnes, à privatiser.` },
] as const;

export const chef = {
  nom: 'Alexandre Reyns',
  role: 'Chef',
  citation:
    'Je suis passionné par l’authenticité des produits. Mes expériences dans de grandes maisons namuroises et bruxelloises me permettent de préserver la nature des aliments et de ne pas les dénaturer.',
  source: 'site de Côté Meuse',
};

export const acces = {
  parking: `Interparking Confluence, 670${NB}places, tout proche. Au niveau -1, suivre « sortir Meuse ».`,
  pied: 'Le bateau est amarré au pied de l’Enjambée.',
};
