// Faits repris de data/restaurants/le-brunchist/donnees.json (rien d'autre).
export const nom = 'Le Brunchist';
export const adresse = { rue: "Place d'Armes", numero: '8', cp: '5000', commune: 'Namur' };
export const adresseLigne = `${adresse.rue} ${adresse.numero}, ${adresse.cp} ${adresse.commune}`;
export const itineraire =
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${adresse.rue} ${adresse.numero}, ${adresse.cp} ${adresse.commune}`);
export const telIntl = '+32 474 06 92 27';
export const telLocal = '0474 06 92 27';
export const telHref = 'tel:+32474069227';
export const reseaux = {
  facebook: 'https://www.facebook.com/Lebrunchist',
  instagram: 'https://www.instagram.com/lebrunchist/',
};
// Ordre d'affichage lundi → dimanche ; js = index de Date.getDay().
export const horaires = [
  { jour: 'Lundi', court: 'Lun', js: 1, ouvert: null },
  { jour: 'Mardi', court: 'Mar', js: 2, ouvert: null },
  { jour: 'Mercredi', court: 'Mer', js: 3, ouvert: ['09:30', '15:30'] },
  { jour: 'Jeudi', court: 'Jeu', js: 4, ouvert: ['09:30', '15:30'] },
  { jour: 'Vendredi', court: 'Ven', js: 5, ouvert: ['09:30', '15:30'] },
  { jour: 'Samedi', court: 'Sam', js: 6, ouvert: ['09:30', '15:30'] },
  { jour: 'Dimanche', court: 'Dim', js: 0, ouvert: ['09:30', '15:30'] },
] as const;
export const presse = [
  { media: 'Namur.top', titre: 'Le Brunchist, le meilleur brunch de Namur', date: '2023-03-19', dateTexte: '19 mars 2023', url: 'https://namur.top/le-brunchist-le-meilleur-brunch-de-namur/' },
  { media: 'ELLE.be', titre: 'Les meilleurs brunchs à tester à Namur', date: '2025-01-26', dateTexte: '26 janvier 2025', url: 'https://www.elle.be/fr/442321-les-meilleurs-brunchs-a-tester-a-namur.html' },
];
export type Assiette = 'benedict' | 'avocat' | 'pancakes' | 'granola' | 'bowl' | 'jus' | 'cafe';
export const carte: { rubrique: string; plats: { nom: string; dessin: Assiette }[] }[] = [
  { rubrique: 'Salé', plats: [ { nom: 'Eggs benedict', dessin: 'benedict' }, { nom: "Toast à l'avocat", dessin: 'avocat' } ] },
  { rubrique: 'Sucré', plats: [ { nom: 'Pancakes', dessin: 'pancakes' }, { nom: 'Granola maison', dessin: 'granola' }, { nom: 'Granola bowls', dessin: 'bowl' } ] },
  { rubrique: 'À boire', plats: [ { nom: 'Jus frais', dessin: 'jus' }, { nom: 'Café de spécialité', dessin: 'cafe' } ] },
];
