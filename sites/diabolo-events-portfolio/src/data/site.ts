// Tout le contenu du site vit ici. Source : data/restaurants/diabolo-events/ (donnees.json, dossier.md, site-actuel/).
// Enseigne publique : La Piste Mettet (restaurant éphémère de raclette, tour du circuit de Mettet). Diabolo Events est la
// société (BCE 0741705847, siège à Namur) ; le lien juridique exact avec La Piste reste à confirmer (dossier.md).
// Hypothèses (toutes marquées `placeholder: true` ou « exemple ») : formules « entreprises » (formats), rôle des
// fournisseurs en dehors de ce que dit la carte, plan schématique. Aucun avis, aucune note, aucune équipe : non prouvés.

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM' ; fermeture '' = service sans heure de fin connue
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; placeholder: boolean; badges?: ('végé' | 'épicé' | 'signature')[] }
export interface Categorie { categorie: string; virage: string; plats: Plat[] }
export interface Menu { nom: string; prix: string; description: string; seuil: string; placeholder: boolean }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }
export interface Couche { numero: string; nom: string; detail: string }
export interface Etape { titre: string; texte: string }
export interface Critere { numero: string; titre: string; texte: string }
export interface Fournisseur { nom: string; lieu: string; produit: string }

export interface Restaurant {
  slug: string;
  nom: string;
  nomLignes: [string, string];
  baseline: string;
  accroche: string;
  description: string;
  url: string;
  typeCuisine: string;
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string; repere: string };
  geo: { lat: number; lon: number } | null;
  telephone: string;
  email: { valeur: string; placeholder: boolean };
  reservation: { outil: string; url: string };
  saison: { debut: string; fin: string; texte: string; ouverture: string };
  horaires: Horaire[];
  horairesResume: string;
  reseaux: Reseau[];
  reglement: { titre: string; intro: string; criteres: Critere[]; podium: string };
  signature: { nom: string; couches: Couche[]; prix: string; prixLabel: string; placeholder: boolean };
  carte: Categorie[];
  arretStand: { titre: string; texte: string; lignes: { nom: string; prix: string }[] };
  menus: Menu[];
  qualifs: { titre: string; texte: string; prix: string; prixSurPlace: string; condition: string; etapes: Etape[]; partenaire: string };
  etapes: { soiree: Etape[] };
  entreprises: { titre: string; texte: string; capacite: string; formats: Etape[]; formatsPlaceholder: boolean };
  histoire: string[];
  fournisseurs: Fournisseur[];
  photos: Photo[];
  galerie: string[];
  valeurs: string[];
  adieu: string;
  colophon: string;
}

const photo = (src: string, alt: string, largeur: number, hauteur: number): Photo => ({ src, alt, largeur, hauteur, placeholder: false });

export const site: Restaurant = {
  slug: 'diabolo-events',
  nom: 'La Piste Mettet',
  nomLignes: ['La Piste', 'Mettet'],
  baseline: 'Le Grand Prix de la Raclette : à table, prêts, raclez. Restaurant éphémère au 2e étage de la tour du circuit de Mettet.',
  accroche: 'À table. Prêts. Raclez.',
  description: 'La Piste Mettet, restaurant éphémère de raclette à volonté au circuit de Mettet : chaque table devient une écurie, du 19 novembre 2026 au 7 février 2027.',
  url: 'https://lapiste-bistro.be',
  typeCuisine: 'Raclette à volonté, cuisine de brasserie',
  adresse: { rue: 'Rue Saint-Donat', numero: '6', cp: '5640', commune: 'Mettet', pays: 'BE', repere: '2e étage de la tour du circuit Jules Tacheny, ascenseur' },
  geo: null,
  telephone: '+32 499 47 94 95',
  email: { valeur: 'info@lapiste-bistro.be', placeholder: false },
  reservation: { outil: 'le formulaire d’inscription', url: 'https://lapiste-bistro.be/#inscription' },
  saison: { debut: '2026-11-19', fin: '2027-02-07', texte: 'Saison du 19 novembre 2026 au 7 février 2027', ouverture: 'Soirée d’ouverture le jeudi 19 novembre 2026' },
  horaires: [
    { jour: 'lundi', creneaux: [], note: 'fermé' },
    { jour: 'mardi', creneaux: [], note: 'fermé' },
    { jour: 'mercredi', creneaux: [], note: 'fermé' },
    { jour: 'jeudi', creneaux: [{ ouverture: '18:00', fermeture: '' }] },
    { jour: 'vendredi', creneaux: [{ ouverture: '18:00', fermeture: '' }] },
    { jour: 'samedi', creneaux: [{ ouverture: '18:00', fermeture: '' }] },
    { jour: 'dimanche', creneaux: [{ ouverture: '18:00', fermeture: '' }] },
  ],
  horairesResume: 'Du jeudi au dimanche dès 18 h, jusqu’au 7 février',
  reseaux: [{ nom: 'Instagram', url: 'https://www.instagram.com/lapiste.brasserie/' }],
  reglement: {
    titre: 'Formez votre écurie. La raclette, c’est juste le carburant.',
    intro: 'Chez nous, chaque table devient une écurie. Les commissaires de piste passent à chaque table, un classement se construit pendant la soirée et, à la fin, une écurie monte sur la première marche du podium.',
    criteres: [
      { numero: '01', titre: 'La façon de racler', texte: 'Le geste, la régularité, la tranche bien nappée.' },
      { numero: '02', titre: 'La bonne humeur', texte: 'L’ambiance de la tablée compte autant que l’assiette.' },
      { numero: '03', titre: 'Le nom d’écurie', texte: 'Le plus drôle, le plus soigné, le plus inattendu.' },
    ],
    podium: 'Chaque soir, une écurie monte sur la première marche.',
  },
  signature: {
    nom: 'La Chicane, raclette à volonté',
    couches: [
      { numero: '01', nom: 'L’assiette', detail: 'celle de la tablée' },
      { numero: '02', nom: 'Les grenailles', detail: 'rôties à l’huile et à l’ail' },
      { numero: '03', nom: 'Les charcuteries', detail: 'en plateau, pour toute la table' },
      { numero: '04', nom: 'Le fromage', detail: 'Jura, Morbier ou fumé, de chez Maître Corbeau' },
      { numero: '05', nom: 'Le dernier virage', detail: 'la raclette qui coule, à volonté' },
    ],
    prix: '25 €',
    prixLabel: 'La Chicane au Jura (Morbier 29 €, fumé 33 €)',
    placeholder: false,
  },
  carte: [
  {
    "categorie": "Le tour de chauffe (entrées)",
    "virage": "Virage 1, échauffement des papilles",
    "plats": [
      {
        "nom": "L’Escargot turbo",
        "description": "6 escargots au beurre d’ail persillé, mouillettes grillées",
        "prix": "15 €",
        "placeholder": false
      },
      {
        "nom": "Rodéo sur 2 roues",
        "description": "Soupe à l’oignon longuement mijotée, gratinée au fromage à raclette",
        "prix": "10 €",
        "placeholder": false
      },
      {
        "nom": "La Croquette en solo",
        "description": "Croquette de crevettes grises, citron, persil frit & rémoulade",
        "prix": "15 €",
        "placeholder": false
      },
      {
        "nom": "Concerto pour pilotes",
        "description": "Foie gras, figues & pain perdu",
        "prix": "19,5 €",
        "placeholder": false
      }
    ]
  },
  {
    "categorie": "La course (raclettes)",
    "virage": "Virage 2, l’épreuve reine",
    "plats": [
      {
        "nom": "La Chicane au Jura",
        "description": "Servie avec plateau de charcuteries et grenailles rôties à l’huile et à l’ail ; fromages de chez Maître Corbeau (Bouge)",
        "prix": "25 €",
        "placeholder": false,
        "badges": [
          "signature"
        ]
      },
      {
        "nom": "La Chicane au Morbier",
        "description": "Même service que ci-dessus : plateau de charcuteries et grenailles rôties",
        "prix": "29 €",
        "placeholder": false
      },
      {
        "nom": "La Chicane au Fumé",
        "description": "Même service que ci-dessus : plateau de charcuteries et grenailles rôties",
        "prix": "33 €",
        "placeholder": false
      }
    ]
  },
  {
    "categorie": "L’échappée (viandes)",
    "virage": "Virage 3, pour ceux qui doublent la raclette",
    "plats": [
      {
        "nom": "L’Entrecôte Aubrac",
        "description": "Entrecôte de bœuf Aubrac grillée, grenailles & salade composée",
        "prix": "35 €",
        "placeholder": false
      },
      {
        "nom": "L’Escalope en glissade",
        "description": "Escalope de poulet panée maison, fromage à raclette fondu, grenailles & salade composée",
        "prix": "24 €",
        "placeholder": false
      }
    ]
  },
  {
    "categorie": "Le karting (enfants)",
    "virage": "Virage 4, pour les petits pilotes",
    "plats": [
      {
        "nom": "Le Baby Kart",
        "description": "Poulet croustillant, grenailles & salade",
        "prix": "15 €",
        "placeholder": false
      },
      {
        "nom": "La Raclette enfant -12 ans",
        "description": "Fromage, charcuterie & grenailles",
        "prix": "17 €",
        "placeholder": false
      }
    ]
  },
  {
    "categorie": "La ligne d’arrivée (desserts)",
    "virage": "Dernier virage, le sucré",
    "plats": [
      {
        "nom": "La Mousse du vainqueur",
        "description": "Mousse au chocolat noir Callebaut",
        "prix": "11 €",
        "placeholder": false
      },
      {
        "nom": "La Dame blanche du pilote",
        "description": "Glace vanille Fleur de Lait (Wépion), chocolat chaud & chantilly",
        "prix": "11 €",
        "placeholder": false
      },
      {
        "nom": "La Gaufre du chef",
        "description": "La gaufre, version du chef",
        "prix": "11 €",
        "placeholder": false
      },
      {
        "nom": "Le Nougat glacé",
        "description": "Le classique, bien froid",
        "prix": "11 €",
        "placeholder": false
      }
    ]
  }
],
  arretStand: { titre: 'Arrêt au stand', texte: 'Prix par personne.', lignes: [{ nom: 'Rab de grenailles', prix: '5 €' }, { nom: 'Rab de fromage', prix: '8 €' }, { nom: 'Rab de charcuteries', prix: '9 €' }] },
  menus: [
    { nom: 'La Grande Tablée', prix: '44 €', seuil: 'par pilote, dès 4', description: '2 services : raclette à volonté au fromage de votre choix, plateaux de charcuteries, grenailles, dessert au choix.', placeholder: false },
    { nom: 'Le Grand Prix', prix: '65 €', seuil: 'par pilote, dès 4', description: '4 services : bulle ou cocktail des montagnes, entrée au choix, raclette à volonté, charcuteries et grenailles, dessert et café.', placeholder: false },
    { nom: 'Le Podium', prix: '95 €', seuil: 'par pilote, dès 6', description: 'Le Grand Prix, plus les boissons à volonté pendant 3 h, le trophée de l’écurie et la photo encadrée remise à table.', placeholder: false },
  ],
  qualifs: {
    titre: 'D’abord les Qualifs. Ensuite la raclette.',
    texte: 'Avant de passer à table, descendez d’un étage chez Sim-Area : des simulateurs de course dans la même tour du circuit. Votre équipe fait ses qualifs avant le repas.',
    prix: '15 €',
    prixSurPlace: '20 € sur place',
    condition: 'Par pilote, dès 4 pilotes, payé en ligne à l’avance. 20 minutes de simulateur.',
    etapes: [
      { titre: 'Cochez les Qualifs', texte: 'En inscrivant votre équipe, cochez l’option « Qualifs ».' },
      { titre: 'Réglez en ligne', texte: 'Un lien de paiement vous est envoyé par e-mail : le prix de 15 € est réservé au paiement à l’avance.' },
      { titre: 'Sim-Area cale votre créneau', texte: 'Votre session est confirmée par e-mail, juste avant votre table.' },
    ],
    partenaire: 'Sim-Area',
  },
  etapes: {
    soiree: [
      { titre: 'Choisissez votre soirée', texte: 'Du jeudi au dimanche, du 19 novembre au 7 février.' },
      { titre: 'Formez votre écurie', texte: 'De 2 à 20 pilotes ; nommez votre écurie à l’inscription, elle vous attend sur votre table.' },
      { titre: 'Montez sur le podium', texte: 'Un classement se construit pendant la soirée, photo du podium à l’arrivée.' },
    ],
  },
  entreprises: {
    titre: 'Privatiser la piste',
    texte: 'La salle se privatise de 30 à 75 personnes, y compris hors des jours d’ouverture, sur devis.',
    capacite: '30 à 75 personnes',
    formats: [
      { titre: 'Soirée d’équipe', texte: 'Raclette à volonté et classement par écuries entre collègues.' },
      { titre: 'Qualifs puis table', texte: 'Un passage chez Sim-Area avant le repas : le chrono compte pour le classement de la soirée.' },
      { titre: 'Soirée sur mesure', texte: 'Date, formule et boissons à définir ensemble sur devis.' },
    ],
    formatsPlaceholder: true,
  },
  histoire: [
    'La Piste est un restaurant éphémère de raclette installé au 2e étage de la tour du circuit Jules Tacheny, à Mettet. Chaque hiver, le bistro de la tour devient le temps d’une saison le Grand Prix de la Raclette.',
    'Le principe est simple : chaque table, chaque groupe devient une écurie. Les commissaires de piste passent à chaque table, un classement se construit pendant la soirée et une écurie monte sur la première marche du podium, sous le contrôle du directeur de course.',
    'La tour a déjà vu passer l’Espace Diabolo, un bar-restaurant géré en 2020 par Diabolo Events, dont le nom de domaine renvoie aujourd’hui vers La Piste.',
  ],
  fournisseurs: [
    { nom: 'Maître Corbeau', lieu: 'Bouge', produit: 'Les fromages à raclette' },
    { nom: 'Fleur de Lait', lieu: 'Wépion', produit: 'La glace vanille de la dame blanche' },
    { nom: 'Callebaut', lieu: '', produit: 'Le chocolat noir de la mousse' },
  ],
  photos: [
    photo('/photos/raclette-table-vertical.webp', 'Raclette sur une table en bois, charcuteries et cocktails', 1200, 1800),
    photo('/photos/raclette-table-charcuteries.webp', 'Table de raclette, plateau de charcuteries, bouteille et verres', 1200, 1800),
    photo('/photos/table-trinquer.webp', 'Vue de dessus d’une tablée qui trinque, assiettes de charcuteries', 1800, 1200),
  ],
  galerie: ['/photos/table-trinquer.webp', '/photos/raclette-table-vertical.webp', '/photos/raclette-table-charcuteries.webp'],
  valeurs: ['Raclette à volonté', 'Fromages de Maître Corbeau, à Bouge', 'Glace de Fleur de Lait, à Wépion', 'Chocolat Callebaut', 'Une carte enfants'],
  adieu: 'Raclez !',
  colophon: 'Caractère Archivo (Google Fonts, licence OFL). Photos et logo : La Piste Mettet. Maquette réalisée pour Diabolo Events ; enseigne publique : La Piste Mettet. Pile de la raclette dessinée par KYW.',
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

/** Adresse sur une ligne. */
export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;

/** Horaires lisibles : « dès 18h » (sans fin connue), « 12:00 à 14:00 » ou la note. */
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((c) => (c.fermeture ? `${c.ouverture} à ${c.fermeture}` : `dès ${c.ouverture.replace(':', 'h')}`)).join(', ') : h.note || 'fermé';

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

/** Jour abrégé en 3 lettres pour les cartes d'horaires. */
export const jourCourt = (j: Jour) => ({ lundi: 'Lun', mardi: 'Mar', mercredi: 'Mer', jeudi: 'Jeu', vendredi: 'Ven', samedi: 'Sam', dimanche: 'Dim' })[j];

/** Les plats du bento de l'accueil : six plats, la signature d'abord. */
export const bentoAccueil = (): Plat[] => {
  const tous = site.carte.flatMap((c) => c.plats).filter((p) => p.prix);
  const pick = ['La Chicane au Jura', 'La Chicane au Fumé', 'L’Escargot turbo', 'L’Entrecôte Aubrac', 'La Dame blanche du pilote', 'Le Baby Kart'];
  return pick.map((n) => tous.find((p) => p.nom === n)!).filter(Boolean);
};
