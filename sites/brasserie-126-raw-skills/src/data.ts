// Toutes les données viennent de data/restaurants/brasserie-126/donnees.json.
// Champs incertains écartés (R14) : chalet et soirées, noms complets, cuisine non-stop (contredit les horaires).

export const nom = 'Brasserie 126';
export const numero = '126';
export const baseline = 'Brasserie française et méditerranéenne';
export const accueillants = 'Del et Geo';

export const adresse = {
  rue: 'Avenue du Bourgmestre Jean Materne',
  numero: '126',
  cp: '5100',
  commune: 'Namur (Jambes)',
};
export const adresseLigne = `${adresse.rue} ${adresse.numero}, ${adresse.cp} ${adresse.commune}`;
export const geo = { lat: 50.4564382, lon: 4.8713911 };
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${geo.lat},${geo.lon}`;

export const telInter = '+32478607505';
export const telAffiche = '0478 60 75 05';
export const telHref = `tel:${telInter}`;
export const email = 'brasserie0126@gmail.com';
export const facebook = 'https://www.facebook.com/126lugardelgeo';

// Horaires : donnees.json → format fr-BE.
export type Jour = { jour: string; court: string; midi: string | null; soir: string | null; schema: string };
export const horaires: Jour[] = [
  { jour: 'Lundi', court: 'Lun', midi: null, soir: null, schema: 'Mo' },
  { jour: 'Mardi', court: 'Mar', midi: '12 h – 14 h 30', soir: '18 h – 20 h 30', schema: 'Tu' },
  { jour: 'Mercredi', court: 'Mer', midi: '12 h – 14 h 30', soir: '18 h – 20 h 30', schema: 'We' },
  { jour: 'Jeudi', court: 'Jeu', midi: '12 h – 14 h 30', soir: '18 h – 20 h 30', schema: 'Th' },
  { jour: 'Vendredi', court: 'Ven', midi: '12 h – 14 h 30', soir: '18 h – 20 h 30', schema: 'Fr' },
  { jour: 'Samedi', court: 'Sam', midi: '12 h – 14 h 30', soir: '18 h – 20 h 30', schema: 'Sa' },
  { jour: 'Dimanche', court: 'Dim', midi: '12 h – 14 h 30', soir: null, schema: 'Su' },
];
export const horairesPhrase = 'Du mardi au samedi, midi et soir ; le dimanche midi ; fermé le lundi.';

export const horairesSchema = [
  { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '12:00', closes: '14:30' },
  { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '18:00', closes: '20:30' },
];

// Carte : donnees.json n'a ni plats ni prix ; seules les spécialités réelles sont citées.
export const vedette = { nom: 'Viandes grillées', note: 'La spécialité de la maison' };
export const signatures = [
  { nom: 'Poisson', quand: 'le vendredi' },
  { nom: 'Suggestions', quand: 'chaque semaine' },
];
export const reste = [
  { nom: 'Tapas', note: '' },
  { nom: 'Cocktails', note: '' },
];
export const cuisine = 'Cuisine française et méditerranéenne';

// Carte ILLUSTRATIVE (placeholder) : plats et prix inventés, à remplacer par la carte du client.
export const carteIllustrative = {
  placeholder: true,
  blocs: [
    { titre: 'Entrées', plats: [['Planche de charcuterie', '14 €'], ['Croquettes au fromage', '12 €'], ['Salade de chèvre chaud', '13 €']] },
    { titre: 'Grillades', plats: [['Pavé de bœuf grillé', '24 €'], ['Côtes d’agneau', '26 €'], ['Brochette de volaille', '19 €']] },
    { titre: 'Le poisson du vendredi', plats: [['Dos de cabillaud', '23 €'], ['Pavé de saumon grillé', '22 €']] },
    { titre: 'Desserts', plats: [['Crème brûlée', '8 €'], ['Moelleux au chocolat', '9 €']] },
  ],
};

// Les pages du site (composant Enfilade) : mêmes noms que le menu, sans numéros.
export const pieces = [
  { cle: 'accueil', nom: 'Accueil', lieu: 'La porte du n° 126', chemin: '' },
  { cle: 'maison', nom: 'La maison', lieu: 'La maison de maître', chemin: 'maison/' },
  { cle: 'carte', nom: 'La carte', lieu: 'Ce qui sort de la cuisine', chemin: 'carte/' },
  { cle: 'infos', nom: 'Infos', lieu: 'Horaires et accès', chemin: 'infos/' },
] as const;
