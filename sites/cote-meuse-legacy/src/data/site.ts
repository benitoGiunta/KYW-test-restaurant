// Données de Côté Meuse : tout vient de data/restaurants/cote-meuse (donnees.json, dossier.md, site-actuel/).
// Rien d'inventé : les heures précises, les prix à la carte et les avis sont absents du dossier, donc non affichés.
export const resto = {
  nom: 'Côté Meuse',
  baseline: 'Restaurant sur le bateau BelRive, à Namur',
  depuis: '2023',
  chef: 'Alexandre Reyns',
  citationChef: 'Je suis passionné par l’authenticité des produits. Mes expériences dans de grandes maisons namuroises et bruxelloises me permettent de préserver la nature des aliments et de ne pas les dénaturer.',
  adresse: { rue: 'Quai des Chasseurs Ardennais 3', ville: '5000 Namur' },
  traiteur: { nom: 'Traiteur Côté Meuse', adresse: 'Rue des Combattants 71, 5300 Sclayn (Andenne)', note: 'Cuisine centrale et siège social' },
  tel: '081/61 57 95',
  telHref: 'tel:+3281615795',
  email: 'info@cotemeuse.com',
  facebook: 'https://www.facebook.com/CoteMeuseduBelrive',
  instagram: 'https://www.instagram.com/cote_meuse_restaurant/',
  linkedin: 'https://www.linkedin.com/company/93822725/',
  siteOrigine: 'https://www.cotemeuse.com',
  menuPrix: '48 €',
  couvertsTable: 6,
};

export const photos = {
  quai: { src: 'photos/quai-1920.webp', set: 'quai', w: 1920, h: 1078, alt: 'Le bateau BelRive à quai sur la Meuse, devant la Citadelle de Namur' },
  salle: { src: 'photos/salle-1920.webp', set: 'salle', w: 1920, h: 1080, alt: 'La salle du restaurant, pont intermédiaire, tables dressées et baies vitrées sur la Meuse' },
  table: { src: 'photos/table-1920.webp', set: 'table', w: 1080, h: 683, alt: 'Une table dressée sur la terrasse, verres et couverts' },
  pont: { src: 'photos/pont-1920.webp', set: 'pont', w: 1920, h: 1080, alt: 'Le pont supérieur, terrasse sous toile tendue et tables hautes' },
  vue: { src: 'photos/vue-1920.webp', set: 'vue', w: 1920, h: 1080, alt: 'Tables blanches du pont avec vue sur la Meuse et Namur' },
  spritz: { src: 'photos/spritz-1200.webp', set: 'spritz', w: 1200, h: 900, alt: 'Deux cocktails sur une table de terrasse, bord de Meuse flou' },
  reunion: { src: 'photos/reunion-1920.webp', set: 'reunion', w: 1920, h: 1080, alt: 'Salle de réunion du pont inférieur, longue table dressée' },
  parasols: { src: 'photos/parasols-1920.webp', set: 'parasols', w: 1350, h: 1080, alt: 'La terrasse animée sous les parasols, passerelle de l’Enjambée au fond' },
  feux: { src: 'photos/feux-1920.webp', set: 'feux', w: 1300, h: 1300, alt: 'Feux d’artifice sur la Meuse, Namur de nuit' },
};

export const carte = [
  { cat: 'Entrées', plats: [
    { nom: 'Carpaccio de saumon mariné', desc: 'Baies roses, oignons rouges pickles, crème aigrelette' },
    { nom: 'Tartare de bœuf', desc: 'Coulis de roquette, copeaux de foie gras' } ] },
  { cat: 'Plats', plats: [
    { nom: 'Rouget-barbet', desc: 'Légumes du soleil, coulis de poivrons, beurre blanc aux herbelettes' },
    { nom: 'Veau de lait', desc: 'Légumes de saison, jus à la sauge, pomme de terre sarladaise' } ] },
  { cat: 'Desserts', plats: [
    { nom: 'Nage de melons', desc: 'Sorbet citron vert et menthe fraîche' },
    { nom: 'Vacherin glacé', desc: 'Meringue et fruits rouges' } ] },
];

export const reveillon = {
  date: '31 décembre 2026', prix: '68 € par personne',
  // Les mises en bouche ouvrent le menu sans être comptées : les 4 services sont les 4 plats numérotés.
  prelude: { nom: 'Mises en bouche', desc: 'Bonbon de saumon fumé et chair de crabe ; feuilleté aux crevettes grises ; tartare de veau, avocat, citron confit et tomates séchées' },
  services: [
    { nom: 'Terrine de foie gras', desc: 'Gros sel, poivre du Sichuan, chutney de figues, pain brioché' },
    { nom: 'Ravioles de homard', desc: 'Crémeux de céleri-rave, coulis de crustacés' },
    { nom: 'Volaille de nos Ardennes', desc: 'Mousseline de butternut, sauce aux morilles et vin jaune, coulis de cresson, millefeuille de pommes de terre' },
    { nom: 'Dôme exotique', desc: 'Vanille, fruit de la passion, chocolat' },
  ],
  note: 'Sélection de vins, prosecco et champagne proposée.',
};

export const ponts = [
  { nom: 'Pont inférieur', role: 'Salle de réunion', chiffre: '24', unite: 'personnes autour d’une grande table', desc: 'Réunion, repas ou exposition. Privatisable seule, indépendante du restaurant.' },
  { nom: 'Pont intermédiaire', role: 'Restaurant', chiffre: '44+', unite: 'couverts à table', desc: 'Le restaurant, à privatiser entier. Le chef Alex adapte son menu à l’événement.' },
  { nom: 'Pont supérieur', role: 'Terrasse', chiffre: '', unite: 'grande capacité', desc: 'Au soleil, pour l’apéritif par exemple.' },
];

// Jours du site d'origine : « du jeudi au samedi le soir et le dimanche midi ». Heures précises absentes.
export const horaires = [
  { jour: 'Lundi', etat: null }, { jour: 'Mardi', etat: null }, { jour: 'Mercredi', etat: null },
  { jour: 'Jeudi', etat: 'soir' }, { jour: 'Vendredi', etat: 'soir' }, { jour: 'Samedi', etat: 'soir' }, { jour: 'Dimanche', etat: 'midi' },
];

export const nav = [
  { href: '', label: 'Accueil' },
  { href: 'carte/', label: 'La carte' },
  { href: 'reveillon/', label: 'Réveillon 31/12' },
  { href: 'terrasse-et-interieur/', label: 'Terrasse et salle' },
  { href: 'groupe-event-traiteur/', label: 'Groupes et traiteur' },
  { href: 'contact/', label: 'Contact et accès' },
];
