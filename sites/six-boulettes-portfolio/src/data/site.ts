// Tout le contenu du site « 6Boulettes » vit ici. Source : data/restaurants/six-boulettes/ (donnees.json, dossier.md,
// photos/index.json). Règle : rien d'inventé. Ce que le dossier ne prouve pas est `null`, absent, ou marqué
// `placeholder: true` (le composant affiche alors « exemple » / « illustratif »).
//
// Hypothèses : la définition humoristique du nom (section « définition » de l'accueil) est illustrative ; les
// compositions des sept bols sont lues sur les photos du site (pas de texte de carte) ; aucun avis ni équipe détaillée
// (le dossier n'en cite aucun) : sections retirées ; pas d'outil de réservation (téléphone, SMS, WhatsApp).

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; etiquette?: string; placeholder: boolean; badges?: ('végé' | 'épicé' | 'signature')[] }
export interface Categorie { categorie: string; chapeau?: string; plats: Plat[] }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }
export interface Couche { numero: string; nom: string; detail: string }
export interface Etape { titre: string; texte: string }

export interface Restaurant {
  slug: string;
  nom: string;
  nomLignes: [string, string]; // le nom sur deux registres (contour puis plein)
  baseline: string;
  description: string; // meta description par défaut (50 à 160 caractères)
  url: string; // site actuel du client
  typeCuisine: string; // schema.org servesCuisine
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string; repere: string };
  telephone: string; // format international
  email: string;
  commande: { sms: boolean; whatsapp: boolean; groupe: string; livraison: string; evenement: string };
  horaires: Horaire[];
  horairesResume: string; // repli sans JavaScript de la pastille d'état
  reseaux: Reseau[];
  paiements: string[];
  definition: { mot: string; prononciation: string; nature: string; sens: string[]; placeholder: boolean };
  signature: { nom: string; couches: Couche[]; prix: string; prixLabel: string; placeholder: boolean };
  carte: Categorie[]; // la carte complète (page « La carte »)
  bols: Plat[]; // les sept bols « tout choisi » (accueil)
  maison: Categorie; // préparations sous vide
  etapes: { composer: Etape[]; recuperer: Etape[] };
  histoire: string[]; // un paragraphe par entrée
  photos: Photo[];
  galerie: string[]; // 8 chemins de photos, dans l'ordre de la bande
  valeurs: string[];
  adieu: string; // mot d'adieu géant du pied de page
  colophon: string;
}

const photo = (src: string, alt: string, largeur: number, hauteur: number, placeholder = false): Photo => ({ src, alt, largeur, hauteur, placeholder });
/** Prix « 12,60 € » avec espace insécable. */
const e = (n: string) => `${n} €`;
const plat = (nom: string, description: string, prix: string | null, extra: Partial<Plat> = {}): Plat => ({ nom, description, prix: prix ? e(prix) : null, placeholder: false, ...extra });
const inclus = (nom: string, description: string, extra: Partial<Plat> = {}): Plat => ({ nom, description, prix: null, etiquette: 'inclus', placeholder: false, ...extra });
const ouvert: Creneau[] = [{ ouverture: '11:45', fermeture: '14:00' }, { ouverture: '17:45', fermeture: '20:00' }];

export const site: Restaurant = {
  slug: 'six-boulettes',
  nom: '6Boulettes',
  nomLignes: ['6', 'Boulettes'],
  baseline: 'Fast-food artisanal : une boulette maison, un légume, un féculent, une sauce. À emporter, avenue Albert 1er à Namur.',
  description: '6Boulettes, fast-food artisanal à Namur : composez votre plat de mini-boulettes maison en quatre étapes, à emporter, du lundi au vendredi midi et soir.',
  url: 'https://6boulettes.be',
  typeCuisine: 'Fast-food artisanal, boulettes',
  adresse: { rue: 'Avenue Albert 1er', numero: '71', cp: '5000', commune: 'Namur', pays: 'BE', repere: 'Retrait au comptoir' },
  telephone: '+32 496 49 07 89',
  email: 'info@6boulettes.be',
  commande: {
    sms: true,
    whatsapp: true,
    groupe: 'Dès 5 personnes, à commander à l’avance : avant 11 h 45 pour le midi, avant 17 h 45 pour le soir. Les prénoms sont inscrits sur les emballages.',
    livraison: 'TakeAway et Uber Eats, dans un rayon d’environ 2,5 km. Les plateformes prélèvent environ 30 % : les tarifs y sont légèrement adaptés.',
    evenement: 'Un comptoir mobile pour vos événements, à partir de 75 personnes.',
  },
  horaires: [
    { jour: 'lundi', creneaux: ouvert },
    { jour: 'mardi', creneaux: ouvert },
    { jour: 'mercredi', creneaux: ouvert },
    { jour: 'jeudi', creneaux: ouvert },
    { jour: 'vendredi', creneaux: ouvert },
    { jour: 'samedi', creneaux: [], note: 'fermé' },
    { jour: 'dimanche', creneaux: [], note: 'fermé' },
  ],
  horairesResume: 'Midi et soir, du lundi au vendredi',
  reseaux: [{ nom: 'Facebook', url: 'https://www.facebook.com/6boulettesNamur' }],
  paiements: ['Espèces', 'Visa', 'Mastercard', 'Bancontact', 'Payconiq', 'Chèques-repas'],
  definition: {
    mot: 'boulette',
    prononciation: '[bu.lɛt]',
    nature: 'n. f.',
    sens: [
      'Petite boule de viande, de poisson ou de légumes, hachée, assaisonnée et cuite. Chez 6Boulettes : six recettes maison, bœuf-veau-porc, poulet, agneau, poisson, scampis ou végétarienne.',
      'Par extension : un plat complet de plus de 600 g, composé en quatre étapes (la boulette, le légume, le féculent, la sauce), rapide au service, jamais dans l’assiette.',
    ],
    placeholder: true,
  },
  signature: {
    nom: 'Le plat 6Boulettes',
    couches: [
      { numero: '01', nom: 'Le contenant', detail: 'se réchauffe tel quel' },
      { numero: '02', nom: 'Le féculent', detail: 'pommes de terre, riz, pâtes ou semoule' },
      { numero: '03', nom: 'Le légume', detail: 'courgettes, carottes, haricots ou champignons' },
      { numero: '04', nom: 'Les boulettes', detail: 'six recettes maison' },
      { numero: '05', nom: 'La sauce', detail: 'tomates, liégeoise, vin blanc, AEKI' },
    ],
    prix: e('12,60'),
    prixLabel: 'le plat complet, plus de 600 g (boulettes bœuf-veau-porc ou poulet)',
    placeholder: false,
  },
  bols: [
    plat('Sun Bowl', 'Salade colorée et boulettes claires', '12,60'),
    plat('Italian Bowl', 'Pâtes, courgettes, boulettes en sauce tomate', '12,60'),
    plat('Manneken Bowl', 'Pommes de terre, boulettes en sauce brune', '12,60', { badges: ['signature'] }),
    plat('VG Bowl', 'Boulettes végétariennes, haricots fins, riz', '13,60', { badges: ['végé'] }),
    plat('Couscous Bowl', 'Semoule, légumes, boulettes en sauce tomate', '15,60'),
    plat('Fish Bowl', 'Riz, boulettes de poisson en sauce orangée', '16,60'),
    plat('Sea Bowl', 'Pâtes, courgettes, boulettes en sauce', '16,60'),
  ],
  carte: [
    {
      categorie: 'Les sept bols',
      chapeau: 'Pour ne pas avoir à choisir : les classiques de la maison, déjà composés. Compositions d’après les photos du restaurant.',
      plats: [
        plat('Sun Bowl', 'Salade colorée et boulettes claires', '12,60'),
        plat('Italian Bowl', 'Pâtes, courgettes, boulettes en sauce tomate', '12,60'),
        plat('Manneken Bowl', 'Pommes de terre, boulettes en sauce brune', '12,60'),
        plat('VG Bowl', 'Boulettes végétariennes, haricots fins, riz', '13,60', { badges: ['végé'] }),
        plat('Couscous Bowl', 'Semoule, légumes, boulettes en sauce tomate', '15,60'),
        plat('Fish Bowl', 'Riz, boulettes de poisson en sauce orangée', '16,60'),
        plat('Sea Bowl', 'Pâtes, courgettes, boulettes en sauce', '16,60'),
      ],
    },
    {
      categorie: '1. La boulette',
      chapeau: 'Le prix du plat complet (plus de 600 g) dépend de la boulette. Légume, féculent et sauce sont inclus.',
      plats: [
        plat('Bœuf-veau-porc', 'Boulettes B.V.P., hachées sur place', '12,60'),
        plat('Poulet', 'Boulettes de poulet', '12,60'),
        plat('Végétarienne', 'Boulettes V.G.', '13,60', { badges: ['végé'] }),
        plat('Agneau', 'Boulettes d’agneau', '15,60'),
        plat('Poisson', 'Boulettes de poisson, préparées par la maison', '16,60'),
        plat('Scampis', 'Boulettes de scampis, préparées par la maison', '16,60'),
        plat('Marcassin', 'La suggestion du moment, nouveauté', '16,60', { badges: ['signature'] }),
        plat('La Ciboulette', 'Le supplément', '3,20', { prix: `+${e('3,20')}` }),
      ],
    },
    {
      categorie: '2. La sauce',
      plats: [
        inclus('Duo de tomates', 'Tomates fraîches et séchées'),
        inclus('Liégeoise', 'La sauce brune de la maison'),
        inclus('Vin blanc', 'Et crustacés'),
        inclus('AEKI', 'Soja et crème'),
        inclus('Grand Veneur', 'La suggestion du moment, nouveauté', { badges: ['signature'] }),
      ],
    },
    {
      categorie: '3. Le féculent',
      plats: [
        inclus('Pommes de terre', 'En dés'),
        inclus('Riz', 'Nature'),
        inclus('Pâtes', 'Penne'),
        inclus('Semoule', 'Nature'),
      ],
    },
    {
      categorie: '4. Le légume',
      plats: [
        inclus('Courgettes', 'Rôties'),
        inclus('Carottes jaunes', 'Du moment'),
        inclus('Haricots fins', 'Nature'),
        inclus('Champignons blonds', 'Poêlés'),
      ],
    },
    {
      categorie: 'Desserts maison',
      chapeau: 'Préparés dans l’atelier, en dehors des heures d’ouverture du comptoir.',
      plats: [
        plat('Royal aux chocolats', 'Le dessert au chocolat', '4,50'),
        plat('Boules de neige', 'Boules coco', '3,90'),
        plat('Truffe au chocolat noir', 'Chocolat noir', '3,90'),
        plat('Tiramisu au spéculoos', 'En barquette', '3,90'),
        plat('Cheese cake à la poire', 'En barquette', '3,90'),
        plat('Pavlova au chocolat', 'Meringue et chocolat', '3,90'),
        plat('Potage du moment', 'En pot', '3,90'),
      ],
    },
    {
      categorie: 'Boissons, 33 cl',
      plats: [
        plat('Eau plate', '33 cl', '1,20'),
        plat('Jus de pomme', '33 cl', '1,50'),
        plat('Jus multi fruit', '33 cl', '1,50'),
        plat('Ice Tea', 'Pétillant, pétillant zéro ou pêche', '1,90'),
        plat('Coca-Cola', 'Ou zéro', '1,90'),
        plat('Fanta orange', '33 cl', '1,90'),
        plat('Schweppes agrumes', '33 cl', '2,20'),
        plat('Jupiler', '33 cl', '2,90'),
        plat('Red Bull', '33 cl', '2,90'),
      ],
    },
  ],
  maison: {
    categorie: 'À la maison',
    chapeau: 'Boulettes et sauces sous vide, par 200 g, sur commande avec délai. Conservation de 8 jours minimum au réfrigérateur.',
    plats: [
      plat('Boulettes B.V.P.', 'Par 200 g', '4,50'),
      plat('Boulettes de poulet', 'Par 200 g', '4,50'),
      plat('Boulettes végétariennes', 'Par 200 g', '6,00', { badges: ['végé'] }),
      plat('Boulettes d’agneau', 'Par 200 g', '8,50'),
      plat('Boulettes de poisson', 'Par 200 g', '9,50'),
      plat('Boulettes de scampis', 'Par 200 g', '9,50'),
      plat('Sauce liégeoise', 'Par 200 g', '1,70'),
      plat('Sauce AEKI', 'Soja et crème, par 200 g', '1,50'),
      plat('Sauce duo de tomates', 'Fraîches et séchées, par 200 g', '2,10'),
      plat('Sauce vin blanc', 'Et crustacés, par 200 g', '2,50'),
    ],
  },
  etapes: {
    composer: [
      { titre: 'La boulette', texte: 'Bœuf-veau-porc, poulet, agneau, poisson, scampis ou végétarienne.' },
      { titre: 'Le légume', texte: 'Courgettes, carottes jaunes, haricots fins ou champignons blonds.' },
      { titre: 'Le féculent', texte: 'Pommes de terre, riz, pâtes ou semoule.' },
      { titre: 'La sauce', texte: 'Duo de tomates, liégeoise, vin blanc ou AEKI.' },
    ],
    recuperer: [
      { titre: 'Commandez', texte: 'Au comptoir, par téléphone, SMS ou WhatsApp, ou sur TakeAway et Uber Eats.' },
      { titre: 'Emportez', texte: 'Le plat est servi dans son contenant, avenue Albert 1er.' },
      { titre: 'Réchauffez', texte: 'Directement dans le contenant d’origine, quand vous voulez.' },
    ],
  },
  histoire: [
    'Le concept 6Boulettes a été imaginé par les frères Marteleur : un fast-food artisanal où la rapidité concerne le service, pas la préparation.',
    'Les viandes sont travaillées et hachées sur place ; les poissons et les scampis sont préparés par la maison. Les cuissons se font à l’huile d’olive, à la poêle ou au four.',
    'Le principe tient en quatre étapes : une boulette parmi six recettes, un légume, un féculent, une sauce. Des centaines de combinaisons, pour un plat complet de plus de 600 g que l’on réchauffe dans son contenant.',
    'Les desserts sont faits maison, dans l’atelier, en dehors des heures d’ouverture du comptoir.',
  ],
  photos: [
    photo('/photos/bols-vue-dessus.webp', 'Six bols de mini-boulettes avec féculents et sauces, vue de dessus', 1024, 1024),
    photo('/photos/bols-bandeau.webp', 'Bols de boulettes, couscous et tomate, cadrage panoramique 1024x576', 1024, 576),
    photo('/photos/freres-marteleur.webp', 'Portrait stylisé noir et blanc légendé « Stéphane & Mickaël vous accueillent avec grand plaisir »', 600, 600, true),
    photo('/photos/manneken-bowl.webp', 'Manneken bowl : pommes de terre et boulettes en sauce brune', 960, 960),
    photo('/photos/vg-bowl.webp', 'VG bowl : boulettes végétariennes, haricots fins, riz', 960, 960),
    photo('/photos/couscous-bowl.webp', 'Couscous bowl : semoule, légumes, boulettes en sauce tomate', 960, 960),
    photo('/photos/fish-bowl.webp', 'Fish bowl : riz, boulettes en sauce orangée', 960, 960),
    photo('/photos/italian-bowl.webp', 'Italian bowl : pâtes, courgettes, boulettes en sauce tomate', 960, 960),
    photo('/photos/sea-bowl.webp', 'Sea bowl : pâtes, courgettes, boulettes en sauce', 960, 960),
    photo('/photos/sun-bowl.webp', 'Sun bowl : salade colorée et boulettes claires', 960, 960),
    photo('/photos/boulettes-citron.webp', 'Bol de mini-boulettes dorées avec citron', 960, 960),
    photo('/photos/boulettes-menthe.webp', 'Bol de mini-boulettes aux herbes et menthe', 960, 960),
    photo('/photos/boulettes-laquees.webp', 'Mini-boulettes laquées parsemées de graines', 960, 960),
    photo('/photos/boulettes-rondes.webp', 'Bol de mini-boulettes rondes aux herbes', 960, 960),
    photo('/photos/boulettes-basilic.webp', 'Bol de mini-boulettes au basilic et fromage râpé', 960, 960),
    photo('/photos/boulettes-aneth.webp', 'Mini-boulettes à l’aneth et au citron', 960, 960),
    photo('/photos/brochette-boulettes.webp', 'Brochette de mini-boulettes sur planche, ciboulette', 960, 960),
    photo('/photos/sauce-tomate.webp', 'Bol de sauce tomate rouge, feuille de laurier', 960, 960),
    photo('/photos/sauce-creme.webp', 'Bol de sauce crémeuse claire', 960, 960),
    photo('/photos/sauce-orangee.webp', 'Bol de sauce orangée, crevettes en fond', 960, 960),
    photo('/photos/sauce-brune.webp', 'Bol de sauce brune, cognac et baies rouges en décor', 960, 960),
    photo('/photos/haricots-fins.webp', 'Haricots fins dans un bol', 960, 960),
    photo('/photos/courgettes.webp', 'Courgettes rôties dans un bol', 960, 960),
    photo('/photos/champignons.webp', 'Champignons poêlés dans un bol', 960, 960),
    photo('/photos/semoule.webp', 'Semoule dans un bol', 960, 960),
    photo('/photos/riz.webp', 'Riz dans un bol', 960, 960),
    photo('/photos/pates.webp', 'Pâtes (penne) dans un bol', 960, 960),
    photo('/photos/pommes-de-terre.webp', 'Dés de pommes de terre dorés dans un bol', 960, 960),
    photo('/photos/desserts-assortiment.webp', 'Assortiment de desserts en barquettes et boules, panoramique', 1536, 1024),
    photo('/photos/dessert-truffes.webp', 'Truffes au chocolat sur plateau doré', 960, 960),
    photo('/photos/dessert-boules-de-neige.webp', 'Boules coco sur plateau doré, noisettes', 960, 960),
    photo('/photos/dessert-tiramisu-speculoos.webp', 'Tiramisu au spéculoos en barquette', 960, 960),
    photo('/photos/dessert-cheesecake-poire.webp', 'Cheese cake à la poire en barquette', 960, 960),
    photo('/photos/dessert-chocolat-grains.webp', 'Dessert chocolaté en barquette avec grains', 960, 960),
    photo('/photos/dessert-chocolat.webp', 'Dessert chocolaté en barquette', 960, 960),
    photo('/photos/potage.webp', 'Potage en pot kraft avec légumes frais en décor', 960, 960),
    photo('/photos/bon-cadeau.webp', 'Visuel « Chèque cadeau 6boulettes » avec bol de boulettes', 960, 960),
    photo('/photos/boulettes-sous-vide.webp', 'Boulettes conditionnées sous vide', 960, 960),
    photo('/photos/retrait-comptoir.webp', 'Scène de retrait au comptoir : cuisinier et cliente avec sac', 1600, 900, true),
    photo('/photos/evenement-comptoir-mobile.webp', 'Comptoir mobile devant une camionnette lors d’un événement', 1600, 900, true),
  ],
  galerie: [
    '/photos/bols-vue-dessus.webp',
    '/photos/manneken-bowl.webp',
    '/photos/boulettes-laquees.webp',
    '/photos/couscous-bowl.webp',
    '/photos/boulettes-basilic.webp',
    '/photos/dessert-tiramisu-speculoos.webp',
    '/photos/fish-bowl.webp',
    '/photos/dessert-cheesecake-poire.webp',
  ],
  valeurs: [
    'Viandes travaillées et hachées sur place',
    'Boulettes, sauces, légumes et desserts faits maison',
    'Cuissons à l’huile d’olive, à la poêle ou au four',
    'Plat réchauffable dans son contenant d’origine',
    'Frais de livraison expliqués en toute transparence',
  ],
  adieu: 'Bon appétit !',
  colophon: 'Caractère Archivo (Google Fonts, licence OFL). Visuels : 6Boulettes (certains au rendu retouché ou généré, à confirmer). Couches du plat dessinées par KYW.',
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas : un gabarit ne doit pas pointer dans le vide). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

/** Adresse sur une ligne. */
export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;

/** Horaires lisibles : '11:45 à 14:00, 17:45 à 20:00' ou la note. */
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((c) => `${c.ouverture} à ${c.fermeture}`).join(', ') : h.note || 'fermé';

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;
export const smsHref = (r: Restaurant = site) => `sms:${r.telephone.replace(/\s+/g, '')}`;
export const waHref = (r: Restaurant = site) => `https://wa.me/${r.telephone.replace(/[^\d]/g, '')}`;

/** Jour abrégé en 3 lettres pour les cartes d'horaires. */
export const jourCourt = (j: Jour) => ({ lundi: 'Lun', mardi: 'Mar', mercredi: 'Mer', jeudi: 'Jeu', vendredi: 'Ven', samedi: 'Sam', dimanche: 'Dim' })[j];
