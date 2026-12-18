// Tout le contenu du gabarit « Velours » vit ici. Source : data/restaurants/le-darville/dossier.md et donnees.json.
// Une donnée, un drapeau : `placeholder: true` ne vaut que pour le champ qu'il accompagne. Toute sous-donnée non prouvée
// par le dossier porte son propre drapeau et une marque visible là où elle s'affiche.

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; placeholder: boolean; descriptionPlaceholder?: boolean }
export interface Categorie { categorie: string; plats: Plat[] }
export interface Menu { nom: string; prix: string; description: string; placeholder: boolean; detail?: string }
export interface Membre { nom: string; role: string; photo?: string; placeholder: boolean; rolePlaceholder?: boolean; bio?: string[]; bioPlaceholder?: boolean }
export interface Avis { texte: string; auteur: string; source: string; date: string; note?: number; placeholder: boolean; url?: string }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }
/** Chiffre monumental d'un chapitre : seulement des nombres prouvés par le dossier (preuve citée). */
export interface Chiffre { valeur: number; libelle: string; sousLibelle?: string; preuve: string; placeholder: false }
export interface Distinction { nom: string; detail: string; url: string; placeholder: boolean }
export interface Offre { nom: string; texte: string; textePlaceholder: boolean; photo: string; lien?: string }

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
  reservation: { outil: string; url: string; note: string };
  horaires: Horaire[];
  reseaux: Reseau[];
  carte: Categorie[];
  menus: Menu[];
  histoire: string[]; // un paragraphe par entrée
  equipe: Membre[];
  avis: Avis[];
  photos: Photo[];
  valeurs: string[];
  chiffres: { prix: Chiffre; hectares: Chiffre; metres: Chiffre; ans: Chiffre };
  distinctions: Distinction[];
  citation: Avis;
  barabas: { intro: string; offres: Offre[] };
  conges: string;
  carteNote: string;
  bonCadeau: { montants: string; texte: string; placeholder: boolean };
}

const photo = (src: string, alt: string, largeur: number, hauteur: number, placeholder = false): Photo => ({ src, alt, largeur, hauteur, placeholder });
const SOIR: Creneau = { ouverture: '19:00', fermeture: '21:00' }; // heures exactes inconnues (dossier) : illustratives, signalées sur la page Réserver
const MIDI: Creneau = { ouverture: '12:00', fermeture: '14:00' };

export const site: Restaurant = {
  slug: 'le-darville',
  nom: "Le D'Arville",
  baseline: 'Restaurant gastronomique dans une ferme en brique du 19e siècle, à Wierde.',
  description:
    "Le D'Arville, restaurant gastronomique à Wierde (Namur) : cuisine moderne du chef Olivier Bourguignon dans une ferme en brique du 19e siècle, terrasse sur jardin et point d'eau.",
  url: 'https://www.ledarville.be',
  typeCuisine: 'Cuisine moderne, inventive, de saison',
  adresse: { rue: "Rue d'Arville", numero: '94', cp: '5100', commune: 'Wierde (Namur)', pays: 'BE' },
  geo: { lat: 50.4124263, lon: 4.9586829 },
  telephone: '+32 81 46 23 65',
  email: { valeur: 'info@ledarville.be', placeholder: false },
  reservation: {
    outil: 'Zenchef',
    url: 'https://www.ledarville.be/reservation/',
    note: 'Pour une réservation de dernière minute ou de plus de 6 personnes, appelez-nous ou écrivez-nous.',
  },
  horaires: [
    { jour: 'lundi', creneaux: [], note: 'fermé' },
    { jour: 'mardi', creneaux: [], note: 'fermé' },
    { jour: 'mercredi', creneaux: [], note: 'fermé' },
    { jour: 'jeudi', creneaux: [SOIR] },
    { jour: 'vendredi', creneaux: [MIDI, SOIR] },
    { jour: 'samedi', creneaux: [MIDI, SOIR] },
    { jour: 'dimanche', creneaux: [MIDI] },
  ],
  conges: "Fermetures 2027 : du 1er au 6 janvier, du 26 avril au 5 mai, du 16 août au 1er septembre, du 20 au 31 décembre.",
  reseaux: [{ nom: 'Facebook', url: 'https://www.facebook.com/ledarville/' }, { nom: "La suite du D'Arville (Facebook)", url: 'https://www.facebook.com/LaSuiteDuDArville/' }],
  carteNote: "Carte de décembre 2026. Les menus et la carte suivent les saisons ; le chef peut les adapter.",
  carte: [
    {
      categorie: 'Les entrées',
      plats: [
        { nom: 'Noix de Saint-Jacques rôties', description: 'feuilleté, duxelles de champignons, émulsion de cèpes', prix: '30 €', placeholder: false },
        { nom: 'Quenelles de brochet', description: 'crabe royal, sauce Nantua', prix: '30 €', placeholder: false },
        { nom: 'Carpaccio de biche', description: 'texture de foie gras de canard, vinaigrette au jus de plume', prix: '30 €', placeholder: false },
        { nom: 'Noix de ris de veau croustillantes', description: 'wok de légumes, jus corsé au saté de Chine', prix: '30 €', placeholder: false },
        { nom: 'Escalope de foie gras de canard rôtie', description: "cerise Amarena, pain d'épices, jus corsé", prix: '30 €', placeholder: false },
      ],
    },
    {
      categorie: 'Les plats',
      plats: [
        { nom: 'Le homard en direct de notre vivier', description: 'servi en deux assiettes', prix: '70 €', placeholder: false },
        { nom: 'Maigre cuit sur la peau', description: 'blanc de poireau, sauce crème à la truffe, mousseline de pommes de terre au mascarpone', prix: '40 €', placeholder: false },
        { nom: 'Sole meunière', description: 'servie en filets, pommes de terre tournées, beurre citron et herbes fraîches', prix: '55 €', placeholder: false },
        { nom: 'Filet de bœuf au poivre concassé', description: 'crème à l\'armagnac, frites, salade gourmande', prix: '40 €', placeholder: false },
        { nom: 'Le lièvre en deux préparations', description: 'filet, purée de marrons, airelles, gratin de céleri rave ; cuisses à la royal, sauce arlequin', prix: '40 €', placeholder: false },
      ],
    },
    {
      categorie: 'Fromages et desserts',
      plats: [
        { nom: 'Le chariot de fromages affinés', description: 'fromages de nos régions, de France et d\'ailleurs, accord mets-vins, salade et petit pain', prix: '22 €', placeholder: false },
        { nom: 'Moelleux au chocolat des Caraïbes', description: "autour de l'ananas et du fruit de la passion", prix: null, placeholder: false },
        { nom: 'La dame blanche', description: 'tournée à la minute et chocolat croquant', prix: null, placeholder: false },
        { nom: 'Trompe l\'œil « By Noa »', description: 'le citron, glace au chocolat blanc Yvoir', prix: null, placeholder: false },
        { nom: 'Notre île flottante', description: "glace au lait d'amande", prix: null, placeholder: false },
      ],
    },
  ],
  menus: [
    { nom: 'Menu « Tendance de saison »', prix: '73 €', description: 'Mises en bouche, entrée au choix, plat au choix, dessert. Accord mets, vins et café : 40 € par personne en plus.', detail: "Menu d'actualité, décembre 2026", placeholder: false },
    { nom: 'Menu « Balade »', prix: '90 €', description: 'Mises en bouche, carpaccio de biche, Saint-Jacques, ris de veau, lièvre en deux préparations, dessert. Accord mets, vins et café : 50 € par personne en plus.', detail: 'Le menu long de la maison', placeholder: false },
    { nom: 'Menu « Bon Plan »', prix: '45 €', description: 'Décembre 2026, « le bon plan de fêtes » en 4 services : mises en bouche, homard, filet pur de marcassin, Paris-Brest.', detail: 'Jeudi soir, vendredi midi et samedi midi', placeholder: false },
  ],
  bonCadeau: { montants: '', texte: 'Un chèque cadeau est proposé par la maison ; renseignez-vous auprès du restaurant.', placeholder: false },
  histoire: [
    "Estelle et Olivier vous accueillent dans leur ferme en brique du 19e siècle, à Wierde, dans la commune de Namur : cadre contemporain, cuisine ouverte, terrasse sur jardin et point d'eau, parking privé.",
    "Après le restaurant est née la Villa Barabas, « la suite du D'Arville », à 200 mètres : chambres à thèmes, piscine chauffée, séminaires et cours de cuisine.",
    "Le couple a ensuite acquis la prairie qui sépare les deux maisons, plus de 5 hectares, et créé le gîte équestre « les filles d'à côté ».",
    "« Aujourd'hui, le D'Arville a 20 ans ! » annonçait l'affiche de la maison en février 2025.",
  ],
  equipe: [
    { nom: 'Olivier Bourguignon', role: 'Chef', photo: '/photos/chef-nb.webp', placeholder: false, bio: ["Signe une cuisine moderne, inventive et de saison. L'Avenir le disait en 2020 : « la très chic table campagnarde d'Olivier Bourguignon »."] },
    { nom: 'Estelle et Olivier', role: 'Propriétaires, accueil', photo: '/photos/estelle-olivier-nb.webp', placeholder: false, bio: ["Ils ont transformé la ferme en restaurant, puis créé la Villa Barabas."] },
    { nom: 'Julien Bouillé', role: 'Chef pâtissier', placeholder: false, rolePlaceholder: true }, // source secondaire (enprimeurclub), à confirmer
  ],
  citation: {
    texte: "La très chic table campagnarde d'Olivier Bourguignon",
    auteur: '',
    source: "L'Avenir, 7 juin 2020",
    url: 'https://www.lavenir.net/cnt/dmf20200606_01480883',
    date: '2020-06-07',
    placeholder: false,
  },
  avis: [], // aucun extrait d'avis accessible (dossier) : rien d'affiché
  chiffres: {
    prix: { valeur: 73, libelle: 'euros', sousLibelle: 'le menu « Tendance de saison », en quatre temps', preuve: 'donnees.json > menus', placeholder: false },
    hectares: { valeur: 5, libelle: 'hectares', sousLibelle: 'de prairie, plus la terrasse, le jardin et le point d\'eau', preuve: 'dossier.md > Identité (prairie de plus de 5 ha)', placeholder: false },
    metres: { valeur: 200, libelle: 'mètres', sousLibelle: "jusqu'à la Villa Barabas, la suite du D'Arville", preuve: 'dossier.md > Offre (à 200 m)', placeholder: false },
    ans: { valeur: 20, libelle: 'ans', sousLibelle: "« Aujourd'hui, le D'Arville a 20 ans ! », affiche de la maison, février 2025", preuve: 'dossier.md > Identité (affiche du site)', placeholder: false },
  },
  distinctions: [
    { nom: 'Guide MICHELIN', detail: 'Restaurant sélectionné, cuisine moderne, €€€', url: 'https://guide.michelin.com/be/fr/namur/wierde/restaurant/le-d-arville', placeholder: false },
  ],
  barabas: {
    intro: "À 200 mètres du restaurant, la Villa Barabas prolonge la maison : chambres à thèmes, piscine chauffée, séminaires et cours de cuisine.",
    offres: [
      { nom: 'Séminaires et cours de cuisine', texte: 'La Villa Barabas accueille séminaires et cours de cuisine, avec sa grande table en bois et sa cuisine ouverte.', textePlaceholder: false, photo: '/photos/offre-seminaires.webp' },
      { nom: 'Chambres et suites', texte: 'Des suites à thèmes, une piscine chauffée, un petit déjeuner à 18 € par personne et un room service jusqu\'à 23 h.', textePlaceholder: false, photo: '/photos/offre-chambres.webp' },
      { nom: 'Traiteur de fêtes', texte: 'À Noël et au Nouvel An, la maison propose ses menus de fêtes à emporter ; les menus d\'actualité sont présentés sur le site actuel.', textePlaceholder: true, photo: '/photos/offre-traiteur.webp' },
    ],
  },
  photos: [
    photo('/photos/hero-facade.webp', "Façade de la ferme en brique du 19e siècle couverte de vigne vierge, rue d'Arville", 1800, 1013),
    photo('/photos/hero-facade-960.webp', "Façade de la ferme en brique du 19e siècle couverte de vigne vierge, rue d'Arville", 960, 540),
    photo('/photos/chap-plat-1200.webp', 'Assiette noire dressée, fleurs comestibles, vue du dessus', 1200, 1200),
    photo('/photos/chap-terrasse-1200.webp', "Terrasse au bord du point d'eau, ferme en arrière-plan", 1200, 1200),
    photo('/photos/chap-barabas-1200.webp', 'Piscine de la Villa Barabas avec cascade', 1200, 1200),
    photo('/photos/chap-salle-1200.webp', 'Salle du restaurant, tables dressées, décor contemporain bois et couleurs', 1200, 1200),
    photo('/photos/chef-nb.webp', "Le chef Olivier Bourguignon devant l'entrée du restaurant, portrait en noir et blanc", 1000, 1498),
    photo('/photos/chef-nb-700.webp', "Le chef Olivier Bourguignon devant l'entrée du restaurant, portrait en noir et blanc", 700, 1049),
    photo('/photos/estelle-olivier-nb.webp', 'Estelle et Olivier souriants, en noir et blanc', 800, 800),
    photo('/photos/gal-poele-nb.webp', 'Plat en finition dans une poêle noire, geste du cuisinier', 900, 1200),
    photo('/photos/gal-table-nb.webp', 'Détail de table en terrasse : verres, huile, moulin à poivre', 900, 599),
    photo('/photos/gal-terrasse-nb.webp', "Tables dressées sur la terrasse, côté point d'eau", 900, 506),
    photo('/photos/gal-dessert-nb.webp', 'Dessert au chocolat sur une bûche de bois, fraises', 900, 600),
    photo('/photos/gal-brique-nb.webp', 'Table dressée devant un mur de briques', 900, 1200),
    photo('/photos/plat-assiette.webp', 'Assiette noire dressée, fleurs comestibles', 800, 1100),
    photo('/photos/plat-dressage.webp', "Dressage d'un plat, sauce versée à la cuillère", 800, 1200),
    photo('/photos/plat-dessert.webp', 'Dessert au chocolat sur bûche de bois, fraises, couverts dorés', 900, 600),
    photo('/photos/offre-seminaires.webp', 'Grande table en bois et cuisine ouverte de la Villa Barabas', 1140, 759),
    photo('/photos/offre-chambres.webp', 'Chambre à thème de la Villa Barabas, murs bleu et rouge', 1140, 759),
    photo('/photos/offre-traiteur.webp', 'Deux petites préparations, velouté et bouchée, sur planche de bois', 1140, 760),
    photo('/photos/terrasse-tente.webp', 'Terrasse en bois sous grande tente blanche', 1140, 759),
    photo('/photos/salle-bleue.webp', 'Salle avec bandeau bleu ondulé et mur de bois, tables dressées', 1140, 760),
  ],
  valeurs: ["Produits sélectionnés « d'ici et d'ailleurs »", 'Fromage de la vallée du Sanson', "Chocolat blanc d'Yvoir"],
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
  h.creneaux.length ? h.creneaux.map((c) => `${c.ouverture} à ${c.fermeture}`).join(', ') : h.note || 'fermé';

/** Lignes d'horaires de la carte de clôture et du pied de page : calculées depuis `horaires`, jamais écrites en dur. */
export function horairesResume(r: Restaurant = site): { libelle: string; valeur: string }[] {
  const liste = (js: string[]) => (js.length > 1 ? `${js.slice(0, -1).join(', ')} et ${js[js.length - 1]}` : js[0] ?? '');
  const soirs = r.horaires.filter((h) => h.creneaux.some((c) => c.ouverture >= '17:00')).map((h) => h.jour);
  const midis = r.horaires.filter((h) => h.creneaux.some((c) => c.ouverture < '15:00')).map((h) => h.jour);
  const fermes = r.horaires.filter((h) => !h.creneaux.length).map((h) => h.jour);
  return [
    { libelle: 'Le soir', valeur: liste(soirs) },
    { libelle: 'Le midi', valeur: liste(midis) },
    { libelle: 'Fermé', valeur: fermes.length > 2 ? `du ${fermes[0]} au ${fermes[fermes.length - 1]}` : liste(fermes) },
  ];
}

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;
