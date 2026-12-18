// Données réelles : data/restaurants/les-grignoux/donnees.json et dossier.md (18/12/2026). Rien d'inventé.
export const resto = {
  nom: 'Brasserie Sauvenière',
  groupe: 'Les Grignoux',
  adresse: ['12 place Xavier Neujean', '4000 Liège'],
  tel: '+32 4 222 27 78',
  telAffiche: '+32 4 222 27 78',
  email: 'contact@grignoux.be',
  facebook: 'https://www.facebook.com/Grignoux/',
  siteOrigine: 'https://www.grignoux.be/fr/brasserie-sauveniere',
  siteCinema: 'https://www.grignoux.be/',
  plan: 'https://www.google.com/maps/search/?api=1&query=Brasserie+Sauveni%C3%A8re+12+place+Xavier+Neujean+4000+Li%C3%A8ge',
};
export const NB = '\u00a0';
// Horaires du site d'origine (« Du 1er avril au 31 décembre »). Bar puis cuisine.
export const horaires: { jour: string; bar: string; cuisine: string }[] = [
  { jour: 'Lundi', bar: '11 h 00 à 23 h 00', cuisine: '12 h 00 à 21 h 00' },
  { jour: 'Mardi', bar: '11 h 00 à 23 h 00', cuisine: '12 h 00 à 21 h 00' },
  { jour: 'Mercredi', bar: '11 h 00 à 23 h 00', cuisine: '12 h 00 à 21 h 00' },
  { jour: 'Jeudi', bar: '11 h 00 à minuit', cuisine: '12 h 00 à 21 h 00' },
  { jour: 'Vendredi', bar: '11 h 00 à minuit', cuisine: '12 h 00 à 22 h 00' },
  { jour: 'Samedi', bar: '12 h 00 à minuit', cuisine: '12 h 00 à 22 h 00' },
  { jour: 'Dimanche', bar: '12 h 00 à 23 h 00', cuisine: '12 h 00 à 21 h 00' },
];
export const nav = [
  { href: '', label: 'Accueil' },
  { href: 'carte/', label: 'La carte' },
  { href: 'pratique/', label: 'Mode d’emploi' },
  { href: 'autres-brasseries/', label: 'Les autres brasseries' },
];
export const autres = [
  { nom: 'Café Le Parc', court: 'du Café Le Parc', lieu: 'Rue Paul-Joseph Carpay 39, 4020 Liège (Droixhe)', detail: 'Ouvert du mercredi au dimanche, du 1er octobre au 31 mars. Téléphone : +32 4 343 05 06.', url: 'https://www.grignoux.be/fr/cafe-le-parc', logo: 'cafe-le-parc' },
  { nom: 'Caféo', court: 'du Caféo', lieu: 'Rue des Carmes 49, 5000 Namur', detail: 'La brasserie du cinéma Caméo. Contact : cafeo@grignoux.be.', url: 'https://www.grignoux.be/fr/cafeo', logo: 'cafeo' },
  { nom: 'Ciné P’tit Dej', court: 'du Ciné P’tit Dej', lieu: 'Liège et Namur', detail: 'Petit-déjeuner buffet à 9 h 00, puis séance à 11 h 00, le dimanche.', url: 'https://www.grignoux.be/fr/cineptitdej', logo: null },
];
export const credits = {
  tireuses: { txt: 'Trougnouf, CC BY 4.0, Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Tireuses_%C3%A0_bi%C3%A8re_Aux_Amis_R%C3%A9unis_%C3%A0_Tournai,_BE_(DSCF8335).jpg' },
  gateau: { txt: 'W.carter, CC0, Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Apple_cake_with_vanilla_ice_cream_2.jpg' },
};
