// Faits repris de data/restaurants/maison-des-desserts/donnees.json (reformulés sans ajout).
export const maison = {
  nom: 'La Maison des Desserts',
  baseline: 'Pâtisserie artisanale au cœur de Namur depuis 1946',
  rue: 'Rue Haute Marcelle 17',
  ville: '5000 Namur',
  quartier: 'Quartier Saint-Loup, vieux Namur',
  telephone: '081 22 74 51',
  telLien: 'tel:+3281227451',
  email: 'info@mddnam.be',
  boutique: 'https://shop.lamaisondesdesserts.be',
  facebook: 'https://www.facebook.com/p/La-maison-des-desserts-100089286496824/',
  instagram: 'https://www.instagram.com/lamaisondesdesserts/',
  carteLien: 'https://www.openstreetmap.org/?mlat=50.4669&mlon=4.8675#map=18/50.4669/4.8675',
};
export const horaires = [
  ['Lundi', null], ['Mardi', '8 h – 18 h'], ['Mercredi', '8 h – 18 h'], ['Jeudi', '8 h – 18 h'],
  ['Vendredi', '8 h – 18 h'], ['Samedi', '8 h – 18 h'], ['Dimanche', null],
] as const;
export const presse = [
  { media: 'Le Vif Weekend', titre: 'Namur : 10 adresses dédiées aux gourmandises sucrées', url: 'https://weekend.levif.be/voyage/bons-plans-voyage/namur-10-adresses-dediees-aux-gourmandises-sucrees/' },
  { media: 'La DH', titre: 'Namur : la Maison des desserts rouvre le 8 mai prochain', date: '1er mai 2020', url: 'https://www.dhnet.be/regions/namur/2020/05/01/namur-la-maison-des-desserts-rouvre-le-8-mai-prochain-W6SRU4RVSBC6PORXMFMHGMQDII/' },
];
export const nav = [
  { href: 'carte/', label: 'La carte', id: 'carte' },
  { href: 'comptoir/', label: 'Le comptoir', id: 'comptoir' },
  { href: 'maison/', label: 'La maison', id: 'maison' },
  { href: 'infos/', label: 'Infos', id: 'infos' },
];
