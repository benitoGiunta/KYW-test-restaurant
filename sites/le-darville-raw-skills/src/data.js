// Faits tirés de data/restaurants/le-darville/donnees.json seulement (normalisés fr-BE, espaces insécables).
// Rien d'inventé : un champ inconnu reste null et son composant ne rend rien (R14).
const n = '\u00a0';
export const nom = 'Le D\u2019Arville';
export const baseline = 'Restaurant gastronomique';
export const adresse = { rue: 'Rue d\u2019Arville', numero: '94', cp: '5100', commune: 'Wierde', ville: 'Namur' };
export const geo = { lat: 50.4124263, lon: 4.9586829 };
export const tel = `081${n}46${n}23${n}65`;
export const telHref = 'tel:+3281462365';
export const email = 'info@ledarville.be';
export const reservation = 'https://www.ledarville.be/reservation/';
export const reseaux = { facebook: 'https://www.facebook.com/ledarville/', barabas: 'https://www.facebook.com/LaSuiteDuDArville/' };
export const michelin = 'https://guide.michelin.com/be/fr/namur/wierde/restaurant/le-d-arville';
export const presse = { media: 'L\u2019Avenir', titre: `5${n}bonnes adresses pour déjeuner à nouveau en terrasse`, date: '7 juin 2020', url: 'https://www.lavenir.net/cnt/dmf20200606_01480883' };

// Horaires : les jours diffèrent, donc un tableau (R15). Heures exactes inconnues : on dit seulement le service.
export const horaires = [
  { jour: 'Lundi', midi: false, soir: false },
  { jour: 'Mardi', midi: false, soir: false },
  { jour: 'Mercredi', midi: false, soir: false },
  { jour: 'Jeudi', midi: false, soir: true },
  { jour: 'Vendredi', midi: true, soir: true },
  { jour: 'Samedi', midi: true, soir: true },
  { jour: 'Dimanche', midi: true, soir: false },
];
export const horairesLigne = 'Jeudi soir, vendredi et samedi midi et soir, dimanche midi';

// Congés annoncés par le site du client (site-actuel/infos.json, dossier.md).
export const conges = [`1er au 6${n}janvier`, `26${n}avril au 5${n}mai`, `16${n}août au 1er${n}septembre`, `20 au 31${n}décembre (service traiteur)`];
export const congesLigne = `Congés 2027\u00a0: ${conges.join(', ')}.`;

const e = (p) => p.replace(/ €/g, `${n}€`);
export const carte = [
  {
    id: 'entrees', titre: 'Les entrées', plats: [
      { nom: 'Noix de Saint-Jacques rôties', desc: 'feuilleté, duxelles de champignons, émulsion de cèpes', prix: e('30 €') },
      { nom: 'Quenelles de brochet', desc: 'crabe royal, sauce Nantua', prix: e('30 €') },
      { nom: 'Carpaccio de biche', desc: 'texture de foie gras de canard, vinaigrette au jus de plume', prix: e('30 €') },
      { nom: 'Noix de ris de veau croustillantes', desc: 'wok de légumes, jus corsé au saté de Chine', prix: e('30 €') },
      { nom: 'Escalope de foie gras de canard rôtie', desc: 'cerise Amarena, pain d\u2019épices, jus corsé', prix: e('30 €') },
    ],
  },
  {
    id: 'plats', titre: 'Les plats', plats: [
      { nom: 'Le homard en direct de notre vivier', desc: 'servi en deux assiettes', prix: e('70 €'), vedette: true },
      { nom: 'Maigre cuit sur la peau', desc: 'blanc de poireau, sauce crème à la truffe, mousseline de pommes de terre au mascarpone', prix: e('40 €') },
      { nom: 'Sole meunière', desc: 'servie en filets, pommes de terre tournées, beurre citron et herbes fraîches', prix: e('55 €') },
      { nom: 'Filet de bœuf au poivre concassé', desc: 'crème à l\u2019armagnac, frites, salade gourmande', prix: e('40 €') },
      { nom: 'Le lièvre en deux préparations', desc: 'filet, purée de marrons, airelles, gratin de céleri-rave\u00a0; cuisses à la royale, sauce arlequin', prix: e('40 €') },
    ],
  },
  {
    id: 'desserts', titre: 'Fromages et desserts', plats: [
      { nom: 'Le chariot de fromages affinés', desc: 'fromages de nos régions, de France et d\u2019ailleurs, accord mets-vins, salade et petit pain', prix: e('22 €'), note: e('17 € en remplacement du dessert') },
      { nom: 'Moelleux au chocolat des Caraïbes', desc: 'autour de l\u2019ananas et du fruit de la passion', prix: null },
      { nom: 'La dame blanche', desc: 'tournée à la minute et chocolat croquant', prix: null },
      { nom: `Trompe-l\u2019œil «${n}By Noa${n}»`, desc: 'le citron, glace au chocolat blanc d\u2019Yvoir', prix: null },
      { nom: 'Notre île flottante', desc: 'glace au lait d\u2019amande', prix: null },
    ],
  },
];

// Menus. Le « Bon Plan » de décembre 2026 a deux états selon la date de build (R14).
const build = new Date();
const finDecembre = new Date('2027-01-01T00:00:00+01:00');
export const bonPlanFetes = build < finDecembre;
export const menus = [
  { id: 'tendance', nom: `Tendance de saison`, services: 'mises en bouche, entrée au choix, plat au choix, dessert', prix: e('73 €'), accord: e('accord mets, vins et café 40 € par personne') },
  { id: 'balade', nom: 'Balade', services: 'mises en bouche, carpaccio de biche, Saint-Jacques, ris de veau, lièvre, dessert', prix: e('90 €'), accord: e('accord mets, vins et café 50 € par personne') },
  bonPlanFetes
    ? { id: 'bon-plan', nom: 'Le bon plan de fêtes', services: `4${n}services\u00a0: mises en bouche, homard, filet pur de marcassin, Paris-Brest`, prix: e('45 €'), accord: 'jeudi soir, vendredi midi et samedi midi' }
    : { id: 'bon-plan', nom: 'Bon Plan', services: 'cuisine simple, rapide et d\u2019actualité', prix: null, accord: 'jeudi soir, vendredi midi et samedi midi' },
  { id: 'enfant', nom: 'Menu enfant', services: 'entrée, plat et dessert', prix: e('28 €'), accord: null },
];
export const petitDej = { nom: 'Petit déjeuner à la Villa Barabas', prix: e('18 € par personne') };
