import carteBrute from './carte.json';

export type Plat = { nom: string; desc: string; prix: number; ph: boolean };
export type Section = { titre: string; plats: Plat[] };
export type Groupe = { groupe: string; sections: Section[] };
export const carte = carteBrute as Groupe[];

export const plat = (nom: string): Plat => {
  const p = carte.flatMap((g) => g.sections.flatMap((s) => s.plats)).find((x) => x.nom === nom);
  if (!p) throw new Error(`Plat introuvable dans la carte : ${nom}`);
  return p;
};

/** Source : data/restaurants/sabai-sabai/donnees.json (dossier.md, thai.cafe, menu.thai.cafe/fr/forest). */
export const site = {
  nom: 'Thaï Café Forest',
  groupe: 'Sabai Sabai',
  description:
    'Thaï Café à Forest : cuisine thaïlandaise, lunch entrée et plat à 20 € tous les jours jusqu’à 15 h 30, ouvert de 12 h 00 à 22 h 30, rue Marguerite Bervoets 59.',
  adresse: { rue: 'Rue Marguerite Bervoets', numero: '59', cp: '1190', commune: 'Forest' },
  telephone: { affiche: '02/888.80.80', tel: '+3228888080', note: 'numéro central de la chaîne Thaï Café' },
  email: 'info@sabaisabai.be',
  reservation: 'https://thai.cafe/fr/reserver',
  carteEnLigne: 'https://menu.thai.cafe/fr/forest',
  lunch: { prix: 20, jusqua: '15:30', texte: 'entrée et plat au choix' },
  horaires: [
    ['Lundi', '12:00', '22:30'], ['Mardi', '12:00', '22:30'], ['Mercredi', '12:00', '22:30'], ['Jeudi', '12:00', '22:30'],
    ['Vendredi', '12:00', '22:30'], ['Samedi', '12:00', '22:30'], ['Dimanche', '12:00', '22:30'],
  ] as [string, string, string][],
  reseaux: [
    { nom: 'Facebook', url: 'https://www.facebook.com/thaicafe.be' },
    { nom: 'Instagram', url: 'https://www.instagram.com/thaicafe.be' },
    { nom: 'TikTok', url: 'https://www.tiktok.com/@thaicafe_officiel' },
  ],
  groupeLiens: [
    { nom: 'Thaï Café', url: 'https://thai.cafe', ligne: 'Selon le groupe, la première chaîne de restaurants thaïlandais de Belgique.' },
    { nom: 'Tenshi', url: 'https://tenshi.cafe', ligne: 'Chaîne de restaurants de spécialités japonaises.' },
    { nom: 'KioBox', url: 'https://kiobox.eu', ligne: 'Emballages réutilisables et recyclables, sur le principe de la consigne. Plus de 5\u00a0millions de boîtes à usage unique évitées, selon sabaisabai.be.' },
  ],
  decroock: 'https://www.facebook.com/EpicerieDeCroock',
  // Photos du client (data/restaurants/sabai-sabai/photos/, tirées de la carte en ligne de l'enseigne).
  photos: {
    padThai: { src: 'photos/01-pad-thai.webp', alt: 'Assiette de Pad Thai sur fond d’ardoise noire' },
    quatuor: { src: 'photos/08-quatuor-du-chef.webp', alt: 'Quatuor du chef, assortiment de quatre préparations' },
    dimsum: { src: 'photos/11-assortiment-dim-sum.webp', alt: 'Assortiment de dim sum vapeur' },
    panang: { src: 'photos/06-panang.webp', alt: 'Curry Panang' },
    satay: { src: 'photos/03-kai-satay.webp', alt: 'Brochettes de poulet Kai Satay' },
    popia: { src: 'photos/15-popia-koong.webp', alt: 'Popia Koong, croustillants de crevettes' },
    luam: { src: 'photos/12-luam-mit.webp', alt: 'Luam Mit, assortiment d’entrées croustillantes' },
    basil: { src: 'photos/07-thai-basil-smash.webp', alt: 'Cocktail Thai Basil Smash' },
    jasmin: { src: 'photos/04-kanom-jasmin.webp', alt: 'Kanom Jasmin, tarte tiède au jasmin' },
    masaman: { src: 'photos/09-masaman.webp', alt: 'Curry Masaman' },
  },
};
export const adresseLigne = `${site.adresse.rue} ${site.adresse.numero}, ${site.adresse.cp} ${site.adresse.commune}`;
