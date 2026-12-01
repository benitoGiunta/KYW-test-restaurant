// Contenu des Terrasses du Prince (donnees.json + dossier.md du 30/11/2026).
// Hypothèses : (1) adresse du restaurant = Avenue des Combattants 95, 5030 Gembloux (et non le siège BCE de Namur) ;
// (2) téléphone et e-mail du site client (pas ceux de restaurants.json) ; (3) horaires du site : cuisine 12 h à 14 h 30 et
// 18 h 30 à 22 h, fermé le samedi midi, autres fermetures à confirmer ; (4) chef 2026 à confirmer (presse de 2022 seulement) ;
// (5) aucune donnée fictive dans cette phase : tout `placeholder` serait marqué ici (aucun pour l'instant).
export const site = {
  nom: 'Les Terrasses du Prince',
  baseline: 'Plaisirs raffinés et convivialité',
  typeCuisine: 'Brasserie contemporaine',
  description: 'Brasserie contemporaine à l’entrée de Gembloux : cuisine de brasserie soignée, terrasse, lunch en semaine et carte le soir. Réservation en ligne.',
  adresse: { rue: 'Avenue des Combattants', numero: '95', cp: '5030', commune: 'Gembloux', pays: 'BE' },
  geo: { lat: 50.5565702, lon: 4.7031057 },
  telephone: '081 877 008',
  telephoneHref: 'tel:+3281877008',
  email: 'resto@lesterrassesduprince.be',
  reservationUrl: 'https://embed.tablebooker.be/01253920/fr/light',
  facebook: 'https://www.facebook.com/LesTerrassesduPrince/',
  instagram: 'https://www.instagram.com/lesterrassesduprince/',
  plan: 'https://www.openstreetmap.org/?mlat=50.5565702&mlon=4.7031057#map=17/50.5565702/4.7031057',
  creditPhotos: 'photos : Les Terrasses du Prince',
};

/** Les deux services de la journée : l'ancre du concept. Heures en décimales pour la frise. */
export const services = [
  { id: 'midi', nom: 'Midi', debut: '12:00', fin: '14:30', texte: '12 h à 14 h 30', h0: 12, h1: 14.5, note: 'Fermé le samedi midi.' },
  { id: 'soir', nom: 'Soir', debut: '18:30', fin: '22:00', texte: '18 h 30 à 22 h', h0: 18.5, h1: 22, note: 'Tous les jours.' },
];
export const joursSchema = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const jours = [
  { jour: 'Lundi', midi: true }, { jour: 'Mardi', midi: true }, { jour: 'Mercredi', midi: true }, { jour: 'Jeudi', midi: true },
  { jour: 'Vendredi', midi: true }, { jour: 'Samedi', midi: false }, { jour: 'Dimanche', midi: true },
];

export const equipe = [
  { nom: 'Jean-François Beguin', role: 'Co-propriétaire', source: 'DH Gourmandiz, 26 mars 2022' },
  { nom: 'Olivier Libois', role: 'Co-propriétaire', source: 'DH Gourmandiz, 26 mars 2022' },
  { nom: 'Pierre Résimont', role: 'Chef doublement étoilé de L’Eau Vive, signe la carte depuis février 2022', source: 'Paris Match Belgique, 5 mai 2022 (à confirmer pour 2026)' },
  { nom: 'Jonas Tasseroul', role: 'En cuisine', source: 'DH Gourmandiz, 26 mars 2022 (à confirmer pour 2026)' },
];

export const presse = [
  { media: 'DH Gourmandiz', titre: 'Les Terrasses du Prince : un rendez-vous royal à Gembloux', date: '26 mars 2022', url: 'https://gourmandiz.dhnet.be/au-resto/18109/les-terrasses-du-prince-un-rendez-vous-royal-a-gembloux' },
  { media: 'Paris Match Belgique', titre: 'Les Terrasses du Prince à Gembloux : cuisine rigoureuse, accessible et conviviale', date: '5 mai 2022', url: 'https://www.parismatch.be/lifestyle/food/2022/05/05/les-terrasses-du-prince-a-gembloux-cuisine-rigoureuse-accessible-et-conviviale-UYQNZ2FZHVFUDPOUJPW3LE466M/' },
];

/** Extraits publiés sur resto.be (JSON-LD de la fiche), cités tels quels. */
export const avis = {
  note: '9,1/10', nombre: '1 410', source: 'resto.be',
  extraits: [
    { texte: 'Une magnifique adresse avec des produits de qualité.', date: '6 août 2025' },
    { texte: 'Le service est agréable, dans la bonne humeur. On mange toujours très bien et j’adore l’apéro maison.', date: '4 août 2025' },
    { texte: 'Le personnel très aimable, les plats succulents, très beau cadre ! Dommage que le temps ne permettait pas de profiter de la belle terrasse.', date: '30 juillet 2025' },
  ],
};

/** Produits cités sur la carte avec leur origine. */
export const provenances = ['Saumon fumé de Gembloux', 'Petits gris de Namur', 'Bière Bertinchamps', 'Fromage de Chimay', 'Liqueur de Biercée'];

/** Sélection du soir, reprise de la carte (noms et prix exacts). */
export const soirSelection = ['Tartare de bœuf du Prince', 'Boulets à la liégeoise « maison » à la Bertinchamps brune', 'La bouchée à la reine des Terrasses', 'Les solettes meunière', 'Entrecôte de bœuf Angus 300 g', 'Foie gras de canard « maison »'];
