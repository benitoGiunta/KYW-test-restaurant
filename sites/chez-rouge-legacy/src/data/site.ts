// Données : data/restaurants/chez-rouge/donnees.json et dossier.md (rien d'inventé).
export const resto = {
  nom: 'Chez Rouge',
  baseline: 'Bistrot de quartier',
  adresse: { rue: 'Rue Saint-Jean 7', ville: '5000 Namur' },
  tel: '+32 81 13 74 73',
  telHref: 'tel:+3281137473',
  email: 'hello@chezrouge.be',
  reservation: 'https://www.chezrouge.be',
  instagram: 'https://www.instagram.com/chez.rouge.namur/',
  chef: 'Antoine Noel',
};

export type Plat = { nom: string; detail?: string; prix: string };
export type Rubrique = { id: string; titre: string; plats: Plat[] };

// Noms scindés au premier tiret du client : « Croquette maison - chorizo - parmesan » devient titre + détail.
export const carte: Rubrique[] = [
  { id: 'partager', titre: 'À partager', plats: [
    { nom: 'Planche de charcuteries et fromages de chez KAAS', prix: '17 €' },
    { nom: 'Petits gris à l’ail', detail: '6 pièces', prix: '16 €' },
    { nom: 'Tarama maison', detail: 'crackers', prix: '10 €' },
  ] },
  { id: 'entrees', titre: 'Entrées', plats: [
    { nom: 'Croquette maison', detail: 'chorizo, parmesan, mayo basilic', prix: '9 € la pièce · 18 € les deux' },
    { nom: 'Hamachi', detail: 'ajo blanco, piment, pomme', prix: '19 €' },
    { nom: 'Poireaux', detail: 'vinaigrette, noix', prix: '12 €' },
    { nom: 'Foie gras maison', detail: 'échalote gingembre, toast', prix: '22 €' },
  ] },
  { id: 'plats', titre: 'Plats', plats: [
    { nom: 'Porc confit', detail: 'chou et oignons soja, sauce sésame', prix: '28 €' },
    { nom: 'Saucisse', detail: 'purée, jus de viande, salade', prix: '23 €' },
    { nom: 'Pêche du jour', detail: 'chou-fleur au vadouvan, noisette', prix: '28 €' },
    { nom: 'Risotto aux champignons', detail: 'pecorino, noisettes', prix: '24 €' },
  ] },
  { id: 'desserts', titre: 'Desserts', plats: [
    { nom: 'Cake au citron vert', detail: 'chantilly mascarpone', prix: '10 €' },
    { nom: 'Cacahuètes caramélisées', detail: 'chocolat, glace vanille', prix: '12 €' },
    { nom: 'Affogato comme un tiramisu', prix: '11 €' },
  ] },
];

// Plats phares (dossier.md, matière à site 6 et 7).
export const phares: Plat[] = [
  { nom: 'Croquette maison', detail: 'chorizo, parmesan, mayo basilic', prix: '9 € la pièce' },
  { nom: 'Saucisse', detail: 'purée, jus de viande, salade', prix: '23 €' },
  { nom: 'Affogato comme un tiramisu', prix: '11 €' },
];

export const midi = '12 h 00 à 14 h 30';
export const soir = '18 h 00 à 21 h 30';
export const jours = [
  { jour: 'Lundi', ouvert: false }, { jour: 'Mardi', ouvert: true }, { jour: 'Mercredi', ouvert: true },
  { jour: 'Jeudi', ouvert: true }, { jour: 'Vendredi', ouvert: true }, { jour: 'Samedi', ouvert: true },
  { jour: 'Dimanche', ouvert: false },
];

export const presse = [
  { media: 'Le Vif Weekend', date: '10 septembre 2026', titre: 'Chez Rouge, le bistrot de quartier qu’on aimerait avoir en bas de chez soi', note: '4 étoiles sur 5, Michel Verlinden', url: 'https://weekend.levif.be/culinaire/critique-restaurant-chez-rouge/' },
  { media: 'Moustique', date: '25 septembre 2026', titre: 'Chez Rouge à Namur : ce bistrot de quartier qui fait voyager dans l’assiette', note: 'Éric Boschman', url: 'https://www.moustique.be/tendances/2026/09/25/chez-rouge-a-namur-ce-bistrot-de-quartier-qui-fait-voyager-dans-lassiette-L274E5UQNVBGHE432SYRWB6DNU/' },
  { media: 'Gault&Millau Belgique', date: '', titre: 'H!P of the Year 2027 Wallonie', note: 'mentions New et Terrace', url: 'https://www.gaultmillau.be/en/hip/chez-rouge-namur' },
];
