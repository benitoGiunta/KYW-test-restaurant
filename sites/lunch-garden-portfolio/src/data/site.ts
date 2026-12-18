// Tout le contenu du site vit ici. Source : data/restaurants/<slug>/donnees.json et photos/index.json.
// Les trous des données réelles sont comblés par des données fictives marquées `placeholder: true` :
// un gabarit les affiche, la revue les signale, le client les remplace.

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; placeholder: boolean; vege?: boolean }
export interface Categorie { categorie: string; intro?: string; plats: Plat[] }
export interface Menu { nom: string; prix: string; description: string; placeholder: boolean }
export interface Membre { nom: string; role: string; photo?: string; placeholder: boolean }
export interface Avis { texte: string; auteur: string; source: string; date: string; note?: number; placeholder: boolean }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }

export interface Restaurant {
  slug: string;
  nom: string;
  baseline: string;
  description: string; // meta description par défaut (50 à 160 caractères)
  url: string; // site actuel du client
  typeCuisine: string; // schema.org servesCuisine
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string };
  geo: { lat: number; lon: number };
  telephone: string; // format international
  email: { valeur: string; placeholder: boolean };
  reservation: null; // pas de réservation en ligne pour les familles (site actuel)
  groupes: { url: string; seuil: number; remise: string };
  fetes: string; // horaires des jours de fête, tels que publiés par le site actuel
  equipements: string[];
  horaires: Horaire[];
  reseaux: Reseau[];
  carte: Categorie[];
  menus: Menu[];
  histoire: string[]; // un paragraphe par entrée
  equipe: Membre[];
  avis: Avis[];
  photos: Photo[];
  valeurs: string[];
}

const photo = (src: string, alt: string, largeur: number, hauteur: number): Photo => ({ src, alt, largeur, hauteur, placeholder: false });

const fh = (t: string) => t.replace(/^0/, '').replace(':', 'h');
/** Photo du dossier (data/restaurants/lunch-garden/photos/), recadrée en WebP dans public/photos/. Alt d'après le champ `sujet` de photos/index.json. */
const p = (nom: string, alt: string, largeur = 1600, hauteur = 1067): Photo => ({ src: `/photos/${nom}.webp`, alt, largeur, hauteur, placeholder: false });
const tousLesJours = (c: Creneau[]): Horaire[] =>
  (['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as Jour[]).map((jour) => ({ jour, creneaux: c }));

export const site: Restaurant = {
  slug: 'lunch-garden',
  nom: 'Lunch Garden',
  baseline: "C'est là qu'on se retrouve. Brasserie belge, familiale et accessible, ouverte tous les jours à Jambes.",
  description:
    'Lunch Garden Jambes : brasserie familiale belge ouverte 7 jours sur 7 de 8h30 à 21h30. Classiques belges, buffet de salades et de desserts, menu enfant, parking gratuit.',
  url: 'https://www.lunchgarden.be',
  typeCuisine: 'Brasserie belge familiale, self-service',
  adresse: { rue: 'Avenue Prince de Liège', numero: '57', cp: '5100', commune: 'Jambes', pays: 'BE' },
  geo: { lat: 50.4633, lon: 4.88917 },
  telephone: '+32 490 47 59 25',
  email: { valeur: 'info@lunchgarden.be', placeholder: false },
  reservation: null,
  groupes: { url: 'https://www.lunchgarden.be/nl/groepen', seuil: 15, remise: '10 %' },
  fetes: '24 et 31 décembre : 8h30 à 15h30 · 25 décembre : fermé · 1er janvier : 11h à 20h',
  equipements: ['Parking gratuit', 'Wifi', 'Accès PMR', 'Aire de jeux', 'Adapté aux enfants', 'Vente à emporter'],
  horaires: tousLesJours([{ ouverture: '08:30', fermeture: '21:30' }]),
  reseaux: [
    { nom: 'Facebook', url: 'https://www.facebook.com/lunchgarden.be' },
    { nom: 'Instagram', url: 'https://www.instagram.com/lunch.garden/' },
    { nom: 'LinkedIn', url: 'https://www.linkedin.com/company/lunch-garden' },
    { nom: 'YouTube', url: 'https://www.youtube.com/channel/UC4-leXEj86BzNwqRv0gkiNA' },
  ],
  carte: [
    {
      categorie: 'Petit-déjeuner',
      intro: 'Votre journée commence par un « Goedemorgen » : à emporter ou en formule complète.',
      plats: [
        { nom: 'Express Deal', description: 'biscuit de petit-déjeuner et boisson chaude', prix: null, placeholder: false },
        { nom: 'Breakfast Deal', description: 'biscuit, boisson chaude, petit pain, beurre, une garniture au choix', prix: null, placeholder: false },
        { nom: 'Breakfast Combo', description: 'biscuit, boisson chaude, petit pain, beurre, deux garnitures, jus de fruit, yaourt', prix: null, placeholder: false },
        { nom: 'Verwenontbijt (petit-déjeuner gourmand) avec bulles', description: 'buffet à volonté, le dimanche (selon restaurant) ; enfants jusqu\u2019à 12 ans : 6,99 €', prix: '18,99 €', placeholder: false },
      ],
    },
    {
      categorie: 'Tea Time',
      intro: 'Un moment de douceur tout l\u2019après-midi, avec un café pour un petit prix.',
      plats: [
        { nom: 'Pannenkoeken (crêpes)', description: 'crêpes maison : sucre, miel, chocolat, confiture, pâte de spéculoos, chantilly, fraises belges en saison', prix: null, placeholder: false, vege: true },
        { nom: 'Buffet de desserts', description: 'mousses maison, dont l\u2019emblématique mousse au chocolat, pâtisseries et tartelettes', prix: null, placeholder: false, vege: true },
      ],
    },
    {
      categorie: 'Lunch et dîner',
      intro: 'Plats préparés dans la journée, servis avec légumes chauds et frites, pâtes ou purée à volonté.',
      plats: [
        { nom: 'Scampi diabolique', description: 'le mardi, dès 17h', prix: '9,99 €', placeholder: false },
        { nom: 'Rumsteak blanc-bleu belge', description: 'sauce au choix', prix: null, placeholder: false },
        { nom: 'Rôti d\u2019Orloff au Maredsous', description: '', prix: null, placeholder: false },
        { nom: 'Pâtes sauce truffe et parmesan', description: '', prix: null, placeholder: false, vege: true },
        { nom: 'Burger de bœuf au Maredsous', description: 'sauce andalouse, coleslaw', prix: null, placeholder: false },
        { nom: 'Spaghetti bolognaise', description: '', prix: null, placeholder: false },
        { nom: 'Wok aux scampis ou au tofu', description: 'selon l\u2019offre du restaurant', prix: null, placeholder: false },
        { nom: 'Salad bar', description: 'buffet de salades (selon restaurant)', prix: null, placeholder: false, vege: true },
        { nom: 'Salade au chèvre et aux pommes', description: '', prix: null, placeholder: false, vege: true },
      ],
    },
    {
      categorie: 'Classiques belges',
      intro: 'Les valeurs sûres de la maison.',
      plats: [
        { nom: 'Vol-au-vent', description: '', prix: null, placeholder: false },
        { nom: 'Boulettes sauce tomate', description: '', prix: null, placeholder: false },
        { nom: 'Rouleaux de jambon aux chicons', description: '', prix: null, placeholder: false },
        { nom: 'Steak de mer, sauce tartare', description: '', prix: null, placeholder: false },
        { nom: 'Moules', description: 'en saison', prix: null, placeholder: false },
      ],
    },
    {
      categorie: 'Kids',
      intro: 'Menu enfant jusqu\u2019à 12 ans : un plat, des légumes, un accompagnement à volonté et un dessert.',
      plats: [
        { nom: 'Kids Menu', description: 'boulettes, vol-au-vent, spaghetti, filet de poulet, hamburger, bâtonnets de poisson ou nuggets', prix: '6,99 €', placeholder: false },
      ],
    },
  ],
  menus: [
    { nom: 'Kids Menu', prix: '6,99 €', description: 'Jusqu\u2019à 12 ans : un plat, des légumes, un accompagnement à volonté et un dessert.', placeholder: false },
    { nom: 'Dinsdag Deal (le deal du mardi)', prix: '9,99 €', description: 'Scampi diabolique, chaque mardi à partir de 17h.', placeholder: false },
    { nom: 'Student Deal', prix: '9,99 €', description: 'Un plat et une boisson pour les moins de 28 ans, sur présentation de la carte étudiant.', placeholder: false },
    { nom: 'Voordeelmenu (formule menu)', prix: '+ 3 € ou + 6 €', description: 'Transformez tout plat principal en menu : + 3 € pour le salad bar ou le dessert, + 6 € pour les deux.', placeholder: false },
    { nom: 'Kids Avonden (soirées kids)', prix: '3,50 €', description: 'Le menu enfant à 3,50 € au lieu de 6,99 €, chaque mercredi et dimanche dès 17h, par tranche d\u2019achat de 15 €.', placeholder: false },
  ],
  histoire: [
    "Lunch Garden, c'est une chaîne belge de brasseries familiales : une quarantaine de restaurants dans le pays, ouverts sept jours sur sept, avec une promesse simple, « belge, local et accessible ».",
    'La maison naît en 1966 sous le nom de Resto GB et prend le nom de Lunch Garden en 1993 (source : Wikipédia, à confirmer).',
    "À Jambes, avenue Prince de Liège, le restaurant ouvre chaque jour de 8h30 à 21h30, dimanches compris (horaires réduits ou fermeture certains jours de fête, voir plus bas). Parking gratuit, wifi, accès PMR et une aire de jeux pour les petits.",
  ],
  equipe: [],
  avis: [],
  photos: [
    p('salle-animee', 'La salle du restaurant, animée, aux heures de repas'),
    p('dessert-mousse', 'Mousse au chocolat et salade sur un plateau'),
    p('cafe-patisserie', 'Café et pâtisserie, avec la carte client'),
    p('equipe-caisse', "Membres de l'équipe souriants à la caisse"),
    p('amis-selfie', 'Amis attablés qui se prennent en photo'),
    p('famille-enfants', 'Une famille à table avec ses enfants'),
    p('groupe-table-ronde', 'Un groupe autour d\u2019une table ronde, vu du dessus, avec moules et salades'),
    p('equipe-buffet', 'Une membre de l\u2019équipe au buffet de desserts'),
    p('couple-moules', 'Un couple devant des moules et une bière'),
    p('equipe-accueil', 'Des membres de l\u2019équipe à une table, à l\u2019accueil des clients'),
    p('cuisine-ouverte', 'La cuisine ouverte et le comptoir chaud, avec l\u2019équipe'),
    p('amis-rire', 'Des amis qui rient à table'),
    p('enfants-menu-kids', 'Des enfants avec leur menu kids'),
    p('famille-fenetre', 'Une famille à table près de la fenêtre'),
    p('enfants-rire', 'Des enfants qui rient à table'),
    p('enfants-jouent', 'Des enfants qui jouent à table'),
    p('plat-scampi', 'Scampis diaboliques dans une assiette', 1600, 1311),
    p('plat-steak-frites', 'Steak frites', 1600, 1311),
    p('plat-salade', 'Une salade composée', 1600, 1311),
    p('plat-pates', 'Un plat de pâtes', 1600, 1311),
    p('plat-saumon', 'Saumon et purée', 1600, 1311),
    p('plat-stoverij', 'Un ragoût de gibier (stoverij)', 1600, 1311),
    p('plat-vol-au-vent', 'Un vol-au-vent', 1600, 1311),
    p('plat-boulettes', 'Boulettes sauce tomate et frites', 1600, 1066),
    p('enfant-pannenkoek', 'Un enfant devant sa crêpe', 1600, 2400),
    p('plat-moules', 'Moules frites', 1600, 2399),
  ],
  valeurs: ['Respect', 'Esprit d\u2019entreprise', 'Travail d\u2019équipe', 'Engagement', 'Évolution', 'Qualité'],
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas : un gabarit ne doit pas pointer dans le vide). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

/** Adresse sur une ligne. */
export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;

/** Horaires lisibles : '12:00 à 14:00, 19:00 à 21:00' ou la note. */
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((c) => `${fh(c.ouverture)} à ${fh(c.fermeture)}`).join(', ') : h.note || 'fermé';

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

// ---------------------------------------------------------------------------------------------
// Contenu propre au gabarit « Guinguette », adapté à Lunch Garden. Tout ce qui n'est pas prouvé par
// dossier.md porte `placeholder: true` et une marque visible là où il s'affiche.
// ---------------------------------------------------------------------------------------------

export type ObjetId = 'frites' | 'fourchette' | 'verre' | 'parasol' | 'bouteille' | 'citron';
export interface Objet { id: ObjetId; label: string; x: number; y: number; r: number; taille: number; mobile: boolean; mx?: number }
export interface Tirage { src: string; alt: string; x: number; y: number; r: number; legende: string; placeholder: boolean }
export interface AvisExemple { texte: string; note: number; r: number; placeholder: true }
export interface Picto { categorie: string; picto: ObjetId }

export const guinguette = {
  /** Titre du hero ; slogan = traduction de la baseline du client (« Daar vinden we elkaar »). */
  heroTitre: ['À table,', 'en famille'],
  slogan: { texte: "c'est là qu'on se retrouve", placeholder: false },
  objets: [
    { id: 'parasol', label: 'Parasol dessiné au trait', x: 6, y: 10, r: -12, taille: 150, mobile: true, mx: 4 },
    { id: 'verre', label: 'Verre à pied dessiné au trait', x: 84, y: 8, r: 10, taille: 110, mobile: false },
    { id: 'frites', label: 'Cornet de frites dessiné au trait', x: 10, y: 66, r: 8, taille: 130, mobile: true, mx: 40 },
    { id: 'fourchette', label: 'Fourchette dessinée au trait', x: 30, y: 78, r: -40, taille: 120, mobile: false },
    { id: 'bouteille', label: 'Bouteille dessinée au trait', x: 80, y: 60, r: 14, taille: 140, mobile: true, mx: 74 },
    { id: 'citron', label: 'Citron coupé dessiné au trait', x: 62, y: 82, r: -6, taille: 90, mobile: false },
  ] as Objet[],
  /** La table : 12 tirages à cadre blanc (photos du site client, légendes d'après le sujet de la photo). */
  tirages: [
    { src: '/photos/salle-animee.webp', alt: 'La salle du restaurant, animée', x: 3, y: 3, r: -7, legende: 'La salle', placeholder: false },
    { src: '/photos/plat-boulettes.webp', alt: 'Boulettes sauce tomate et frites', x: 19, y: 1, r: 5, legende: 'Boulettes et frites', placeholder: false },
    { src: '/photos/enfants-rire.webp', alt: 'Des enfants qui rient à table', x: 35, y: 4, r: -3, legende: 'Les petits', placeholder: false },
    { src: '/photos/plat-steak-frites.webp', alt: 'Steak frites', x: 51, y: 2, r: 6, legende: 'Steak frites', placeholder: false },
    { src: '/photos/amis-rire.webp', alt: 'Des amis qui rient à table', x: 83, y: 2, r: -5, legende: 'Entre amis', placeholder: false },
    { src: '/photos/plat-moules.webp', alt: 'Moules frites', x: 3, y: 66, r: 6, legende: 'Moules frites', placeholder: false },
    { src: '/photos/dessert-mousse.webp', alt: 'Mousse au chocolat et salade sur un plateau', x: 19, y: 64, r: -8, legende: 'La mousse', placeholder: false },
    { src: '/photos/famille-enfants.webp', alt: 'Une famille à table avec ses enfants', x: 35, y: 67, r: 4, legende: 'En famille', placeholder: false },
    { src: '/photos/plat-scampi.webp', alt: 'Scampis diaboliques dans une assiette', x: 67, y: 63, r: -6, legende: 'Scampi diabolique', placeholder: false },
    { src: '/photos/couple-moules.webp', alt: 'Un couple devant des moules et une bière', x: 83, y: 66, r: 7, legende: 'Moules et bière', placeholder: false },
    { src: '/photos/equipe-buffet.webp', alt: "Une membre de l'équipe au buffet de desserts", x: 51, y: 65, r: 3, legende: 'Le buffet de desserts', placeholder: false },
    { src: '/photos/plat-vol-au-vent.webp', alt: 'Un vol-au-vent', x: 67, y: 4, r: -4, legende: 'Vol-au-vent', placeholder: false },
  ] as Tirage[],
  pictos: [
    { categorie: 'Petit-déjeuner', picto: 'verre' },
    { categorie: 'Tea Time', picto: 'parasol' },
    { categorie: 'Lunch', picto: 'fourchette' },
    { categorie: 'Classiques', picto: 'frites' },
    { categorie: 'Kids', picto: 'citron' },
  ] as Picto[],
  carteExemple: [] as Categorie[],
  /** Avis d'exemple : le dossier ne donne aucun avis citable (Google inconnu). Étiquetés « Exemple d'avis » à l'écran. */
  avisExemples: [
    { texte: 'Les enfants ont leur menu, nous notre rumsteak, et personne ne repart le ventre vide.', note: 4, r: -4, placeholder: true },
    { texte: 'Le dimanche matin, on a pris le temps : buffet, bulles et petits pains chauds.', note: 4, r: 3, placeholder: true },
    { texte: 'On y retrouve les copains après les cours, le Student Deal fait le reste.', note: 4, r: -2, placeholder: true },
  ] as AvisExemple[],
  /** Groupes : seuil, remise et formulaire sont sourcés (dossier.md) ; le reste de la page est descriptif. */
  groupes: {
    points: ['Dès 15 personnes', '10 % de remise', 'Facturation possible', 'Formulaire en ligne'],
  },
  kids: {
    points: ['Menu enfant jusqu\u2019à 12 ans', 'Aire de jeux au restaurant', 'Carte d\u2019épargne « Lunchies »', 'Soirées kids le mercredi et le dimanche'],
  },
  manifeste: {
    titre: ['Belge, local', 'et accessible'],
    motItalique: 'accessible',
    texte: 'Respect, esprit d\u2019équipe, qualité : les valeurs de la maison tiennent en quelques mots, et dans l\u2019assiette, de bons classiques belges pour toute la tablée.',
  },
  finale: 'À table !',
};

/** Vrai si l'heure donnée (HH:MM) est dans un créneau. */
export const estOuvert = (h: Horaire, hhmm: string) => h.creneaux.some((c) => c.ouverture <= hhmm && hhmm < c.fermeture);
