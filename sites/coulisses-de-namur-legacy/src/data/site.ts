// Données du restaurant : source data/restaurants/coulisses-de-namur/donnees.json. Rien d'inventé ici.
// Hypothèse : le slug dit « namur » mais le restaurant est à Floreffe (dossier.md) ; le site parle de Floreffe.
const NB = ' ';
export const resto = {
  nom: 'Les Coulisses',
  adresse: { ligne: 'Rue Emile Lessire 1', ville: `5150${NB}Floreffe` },
  tel: '081/83.43.83',
  telHref: 'tel:+3281834383',
  telNoel: '0485/48.88.83',
  telNoelHref: 'tel:+32485488883',
  reserver: 'https://www.resto.be/restaurant/namur/5000-namur/45521-les-coulisses/',
  facebook: 'https://www.facebook.com/LesCoulissesNamur/',
  facebookLabel: 'Les Coulisses sur Facebook',
  plan: 'https://www.openstreetmap.org/?mlat=50.4272&mlon=4.7563#map=17/50.4272/4.7563',
  geo: { lat: 50.4272098, lon: 4.7562715 },
  depuis: '2010', // « Restaurant depuis 2010 » : visuel Noël du site
  services: [
    { nom: 'Midi', de: `12${NB}h${NB}00`, a: `13${NB}h${NB}30`, iso: ['12:00', '13:30'] },
    { nom: 'Soir', de: `18${NB}h${NB}30`, a: `21${NB}h${NB}30`, iso: ['18:30', '21:30'] },
  ],
  jours: [
    { nom: 'Lundi', ouvert: false }, { nom: 'Mardi', ouvert: true }, { nom: 'Mercredi', ouvert: true },
    { nom: 'Jeudi', ouvert: true }, { nom: 'Vendredi', ouvert: true }, { nom: 'Samedi', ouvert: true }, { nom: 'Dimanche', ouvert: false },
  ],
  feries: 'Les jours fériés, nous ouvrons le soir seulement, de 18 h 30 à 21 h 30.',
  paiement: `Espèces, Mastercard, Visa, Maestro`,
  facilites: 'Parking, terrasse et wifi sur place.',
  noel: {
    menus: [
      { nom: 'Menu de Noël, trois services', prix: `49${NB}€`, texte: 'Ravioles de homard sauce Nantua et/ou foie gras de canard, pain d’épices, chutney et/ou noix de Saint-Jacques snackées. Volaille jaune basse température, ou poisson du jour, ou biche de nos Ardennes. Coco-mangue-passion en bûche ou moelleux au chocolat Callebaut.' },
      { nom: 'Menu de Noël, quatre services', prix: `64${NB}€`, texte: 'Le menu en trois services avec une seconde entrée.' },
      { nom: 'Menu enfant de Noël', prix: `25${NB}€`, texte: 'Scampis tomate ou crème, ou croquette de fromage. Volaille jaune ou poisson du jour, légumes, purée. Moelleux au chocolat Callebaut.' },
    ],
  },
  nav: [
    { href: 'carte/', label: 'À la carte', id: 'carte' },
    { href: 'boissons-vins/', label: 'Boissons et vins', id: 'boissons' },
    { href: 'menus/', label: 'Menus', id: 'menus' },
    { href: 'photos/', label: 'Photos', id: 'photos' },
    { href: 'take-away-noel/', label: 'Take away, menu de Noël', id: 'noel' },
    { href: 'contact/', label: 'Contact', id: 'contact' },
  ],
};
export const photos: Record<string, { f: string; w: number; h: number; alt: string; pos?: string }> = {
  salle: { f: 'b6.jpg', w: 760, h: 263, alt: 'Le bar et la salle, vue large', pos: '50% 50%' },
  table: { f: 'lescoulisses-01.jpg', w: 400, h: 266, alt: 'Table dressée, lampes et orchidée, stores en bois' },
  comptoir: { f: 'lescoulisses-06.jpg', w: 440, h: 299, alt: 'La salle, le mur mauve, le comptoir et les tabourets' },
  terrasse: { f: '37.jpg', w: 400, h: 276, alt: 'La terrasse avec ses parasols Duvel et l’ardoise' },
  enseigne: { f: '36.jpg', w: 240, h: 276, alt: 'La terrasse, clients attablés, sous l’enseigne « Les Coulisses… More than a drink »' },
  rouge: { f: 'b2.jpg', w: 400, h: 295, alt: 'La salle, murs rouge et blanc, cubes rouges et crème, tableaux' },
  coin: { f: 'lescoulisses-02.jpg', w: 228, h: 340, alt: 'Un coin de salle, tableau et banquettes' },
  fenetre: { f: 'lescoulisses-03.jpg', w: 226, h: 340, alt: 'Une table dressée près de la fenêtre, lampes' },
  ardoise: { f: 'lescoulisses-04.jpg', w: 226, h: 340, alt: 'La salle, ardoise murale et verres' },
  ardoise2: { f: 'lescoulisses-08.jpg', w: 400, h: 266, alt: 'Détail de l’ardoise « Les Coulisses »' },
  chaises: { f: 'lescoulisses-09.jpg', w: 280, h: 299, alt: 'Une table et des chaises rouges, un tableau au mur' },
};
