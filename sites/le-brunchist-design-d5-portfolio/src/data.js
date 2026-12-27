// Faits du restaurant, tirés uniquement de data/restaurants/le-brunchist/donnees.json (normalisés fr-BE).
import d from '../../../data/restaurants/le-brunchist/donnees.json';

export const nom = d.nom; // « Le Brunchist »
export const adresse = {
  rue: `${d.adresse.rue} ${d.adresse.numero}`, // Place d'Armes 8
  ville: `${d.adresse.cp} ${d.adresse.commune}`, // 5000 Namur
};
export const adresseLigne = `${adresse.rue}, ${adresse.ville}`;
export const itineraire =
  'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(adresseLigne);

// +32 474 06 92 27 → 0474 06 92 27 (format national belge)
export const telLien = 'tel:' + d.telephone.replace(/\s/g, '');
export const telAffiche = '0' + d.telephone.replace('+32 ', '');

export const reseaux = [
  { nom: 'Instagram', url: d.reseaux.instagram, poignee: '@lebrunchist' },
  { nom: 'Facebook', url: d.reseaux.facebook, poignee: 'Lebrunchist' },
];

// Horaires : « 09:30-15:30 » → « 9 h 30 – 15 h 30 »
const h = (s) => s.replace(/^0/, '').replace(':', ' h ').replace(' h 00', ' h');
export const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'].map((j, i) => {
  const v = d.horaires[j];
  const ferme = v === 'fermé';
  const [o, f] = ferme ? [] : v.split('-');
  return { jour: j, court: j.slice(0, 3) + '.', index: (i + 1) % 7, ferme, plage: ferme ? 'Fermé' : `${h(o)} – ${h(f)}`, o, f };
});
export const horairesLigne = 'Du mercredi au dimanche, 9 h 30 – 15 h 30';

// Spécialités sûres (la mention « sources tierces, à confirmer » est écartée).
export const plats = [
  { nom: 'Eggs benedict', id: 'eggs-benedict' },
  { nom: 'Granola maison', id: 'granola-maison' },
  { nom: "Toast à l'avocat", id: 'toast-avocat' },
  { nom: 'Pancakes', id: 'pancakes' },
  { nom: 'Jus frais', id: 'jus-frais' },
];

const pr = (m) => d.presse.find((p) => p.media === m);
export const presseNamurTop = pr('Namur.top');
export const presseElle = pr('ELLE.be');
export const dateFr = (iso) => {
  const [y, m, j] = iso.split('-').map(Number);
  const mois = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  return `${j} ${mois[m - 1]} ${y}`;
};

export const ancienneAdresse = { rue: 'rue des Brasseurs', numero: '39' }; // donnees.json, histoire

export const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: d.nom,
  servesCuisine: ['Brunch', 'Café de spécialité'],
  telephone: d.telephone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${d.adresse.rue} ${d.adresse.numero}`,
    postalCode: d.adresse.cp,
    addressLocality: d.adresse.commune,
    addressCountry: 'BE',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '09:30',
      closes: '15:30',
    },
  ],
  sameAs: [d.reseaux.instagram, d.reseaux.facebook],
};
