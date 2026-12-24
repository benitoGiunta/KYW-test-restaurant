// Seule source de faits : data/restaurants/tariki/donnees.json (lu au build, jamais recopié à la main).
import d from '../../../../data/restaurants/tariki/donnees.json';

export const nom = d.nom;
export const baseline = d.baseline; // « De notre route… jusqu'à votre table. »
export const typeCuisine = d.type_cuisine;
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const telephone = d.telephone;
export const telHref = 'tel:' + d.telephone.replace(/\s+/g, '');
export const email = d.email;
export const reservationUrl = d.reservation.url;
export const instagram = d.reseaux.instagram;
export const valeurs = d.valeurs;
export const presse = d.presse;
export const itineraireUrl =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(`${d.nom}, ${adresseLigne}`);

// Carte : catégories dans l'ordre de la fiche ; la catégorie « Midi » est séparée.
export const carteSoir = d.carte.filter((c) => !c.categorie.startsWith('Midi'));
export const carteMidi = d.carte.find((c) => c.categorie.startsWith('Midi'))!;
export const auFeu = d.carte.find((c) => c.categorie === 'Au feu de bois')!;

// Formules : la fiche contient des notes internes entre parenthèses ; on n'en garde que le texte client.
const formuleMidi = d.menus.find((m) => m.nom === 'Formule midi')!;
const voyage = d.menus.find((m) => m.nom.startsWith('Le début du voyage'))!;
export const formules = [
  {
    nom: formuleMidi.nom,
    quand: 'Midi',
    prix: formuleMidi.prix,
    unite: '',
    composition: ['Un sandwich : Tawook, Tawook épicé ou Falafel', 'Un accompagnement : Houmous, Mutabal, Salade Fatoush ou Batata Harra', 'Une pièce de baklava'],
  },
  {
    nom: 'Le début du voyage',
    quand: 'Soir, dès 2 personnes',
    prix: voyage.prix,
    unite: 'par personne',
    composition: ['Sélection de mezzés à partager avant les grillades', 'Houmous, Rakakat, Halloumi, Falafel'],
  },
];

// Horaires : ordre de la semaine, avec plages séparées.
const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const horaires = jours.map((j, i) => {
  const v = (d.horaires as Record<string, string>)[j];
  const ferme = v === 'fermé';
  const plages = ferme ? [] : v.split(',').map((s) => s.trim().replace('-', ' – '));
  return {
    jour: j[0].toUpperCase() + j.slice(1),
    idx: (i + 1) % 7, // getDay() : dimanche = 0
    ferme,
    midi: plages.find((p) => p.startsWith('11')) ?? null,
    soir: plages.find((p) => p.startsWith('18')) ?? null,
  };
});

// Le chemin (histoire) : étapes nommées dans la fiche.
export const etapes = ['Syrie', 'Liban', 'Turquie', 'Grèce', 'Belgique'];
export const prix = (n: number) => `${n}`;
