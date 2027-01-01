// Faits : data/restaurants/les-potes-au-feu/donnees.json uniquement (normalisés : casse, œ, fr-BE).
export const site = {
  nom: 'Les Potes au Feu',
  baseline: 'Bistronomie',
  accroche: "L'histoire d'une rencontre, celle de deux Potes passionnés.",
  rue: 'Avenue de la Plante 4',
  cp: '5000',
  commune: 'Namur',
  geo: { lat: 50.4586737, lon: 4.8643452 },
  tel: '081 64 04 44',
  telLien: 'tel:+3281640444',
  reservation: 'https://bookings.zenchef.com/results?rid=379477',
  facebook: 'https://www.facebook.com/lespotesaufeu.bistronomie/',
  youtube: 'https://www.youtube.com/watch?v=dZtMOajOefE',
  michelin: {
    url: 'https://guide.michelin.com/fr/fr/namur/namur/restaurant/les-potes-au-feu',
    libelle: 'Guide MICHELIN Belgique 2026',
    citation: "Un restaurant décontracté qui swingue sur tous les plans. Le plaisir déborde de l'assiette\u00a0!",
  },
  chefs: ['Damien Gorjanec', 'François Schepens'],
  equipe: ['Sara', 'Jordan'],
};

export type Couleur = 'rouge' | 'bleu' | 'noir' | 'creme';
// Menu dégustation unique 4 services (du lundi au vendredi soir)
export const menu = {
  nom: 'Menu dégustation, 4 services',
  prix: '67 €',
  quand: 'du lundi au vendredi soir',
  temps: [
    { nom: 'Mises en bouche', couleur: 'creme' as Couleur, service: '' },
    { nom: 'Légumes racines, champignons, noix', couleur: 'noir' as Couleur, service: '1er service' },
    { nom: 'Saint-Jacques, butternut, passion', couleur: 'bleu' as Couleur, service: '2e service' },
    { nom: 'Bœuf confit, carottes, cromesquis de pomme de terre', couleur: 'rouge' as Couleur, service: '3e service' },
    { nom: 'Soufflé au caramel, chaï, poire', couleur: 'creme' as Couleur, service: '4e service' },
    { nom: 'Mignardise', couleur: 'noir' as Couleur, service: '' },
  ],
  supplements: [
    { nom: 'Fromage à la place du dessert', prix: '+7 €' },
    { nom: 'Fromage avant le dessert', prix: '+15 €' },
  ],
};
export const formules = [
  { nom: 'Formule 3 services', quand: 'mercredi et vendredi midi', prix: '52 €', texte: 'À choix multiples, inspirée des produits du moment.' },
  { nom: 'Lunch', quand: 'mercredi et vendredi midi', prix: '40 €', texte: "Entrée-plat ou plat-dessert. Selon l'envie des chefs, servi à l'ensemble de la table ; composition sur demande par téléphone." },
  { nom: 'Bon cadeau', quand: 'à offrir', prix: '50, 75, 100 ou 150 €', texte: 'Demande en ligne, retrait au restaurant.', lien: { url: 'https://www.lespotesaufeu.be/page/bon-cadeau-en-ligne.html', libelle: 'Demander un bon cadeau' } },
];
export const options = [
  { nom: 'Menu végétarien', texte: 'Sur demande.' },
  { nom: 'Allergies et intolérances', texte: 'À signaler lors de la réservation.' },
];
export const signatures = [
  'Tartare de bœuf aux tuiles',
  'Rosace de pommes, glace et tuile',
];
export const valeurs = [
  { titre: 'Fait maison', texte: 'Tout part de la cuisine des deux chefs.' },
  { titre: 'Produits des saisons', texte: 'Le menu unique suit le calendrier.' },
  { titre: 'Ancrage local', texte: 'Producteurs du coin, légumes cultivés localement.' },
  { titre: 'Rencontre et convivialité', texte: 'Une atmosphère décontractée, qui ne se la raconte pas.' },
  { titre: 'Les chefs à table', texte: 'Ils servent eux-mêmes leurs plats et expliquent leur démarche.' },
];

// Horaires
export const horaires = [
  { jour: 'Lundi', en: 'Monday', midi: null, soir: ['19:00', '21:00'] },
  { jour: 'Mardi', en: 'Tuesday', midi: null, soir: ['19:00', '21:00'] },
  { jour: 'Mercredi', en: 'Wednesday', midi: ['12:00', '14:00'], soir: ['19:00', '21:00'] },
  { jour: 'Jeudi', en: 'Thursday', midi: null, soir: ['19:00', '21:00'] },
  { jour: 'Vendredi', en: 'Friday', midi: ['12:00', '14:00'], soir: ['19:00', '21:00'] },
  { jour: 'Samedi', en: 'Saturday', midi: null, soir: null, note: 'Privatisation possible' },
  { jour: 'Dimanche', en: 'Sunday', midi: null, soir: null },
] as { jour: string; en: string; midi: string[] | null; soir: string[] | null; note?: string }[];
export const heure = (h: string) => { const [H, M] = h.split(':'); return M === '00' ? `${+H} h` : `${+H} h ${M}`; };
export const plage = (p: string[] | null) => (p ? `${heure(p[0])} – ${heure(p[1])}` : 'Fermé');
export const horairesLigne = 'Lundi au vendredi, 19 h – 21 h · midi le mercredi et le vendredi, 12 h – 14 h · samedi sur privatisation';
