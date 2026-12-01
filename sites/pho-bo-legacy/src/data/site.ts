// Données réelles : data/restaurants/pho-bo/donnees.json, dossier.md, site actuel (phobo.be). Rien d'inventé.
export const site = {
  nom: 'Phở Bo',
  baseline: 'Vietnamese Streetfood & Drinks',
  description: 'Street food vietnamienne et thaïe à emporter, rue du Président à Namur : phở, bobun, rice paper rolls, wok.',
  adresse: { rue: 'Rue du Président 9', ville: '5000 Namur' },
  telephone: '081 400 628',
  telHref: 'tel:+3281400628',
  commande: 'https://www.phobo.be/shop/',
  plan: 'https://www.openstreetmap.org/?mlat=50.46346&mlon=4.86397#map=18/50.46346/4.86397',
  horaires: [
    { jour: 'Lundi', h: '11 h 00 à 15 h 30', iso: '11:00/15:30' },
    { jour: 'Mardi', h: '11 h 00 à 16 h 00', iso: '11:00/16:00' },
    { jour: 'Mercredi', h: '11 h 00 à 16 h 00', iso: '11:00/16:00' },
    { jour: 'Jeudi', h: '11 h 00 à 16 h 00', iso: '11:00/16:00' },
    { jour: 'Vendredi', h: '11 h 00 à 18 h 00', iso: '11:00/18:00' },
    { jour: 'Samedi', h: '11 h 00 à 16 h 00', iso: '11:00/16:00' },
    { jour: 'Dimanche', h: null, iso: null },
  ],
  paiements: ['Espèces', 'Bancontact', 'Maestro', 'Mastercard', 'Visa'],
  note: 'Pas de livraison à domicile pour le moment : commande en ligne, retrait sur place.',
};
export const fmt = (p: number) => p.toFixed(2).replace('.', ',') + ' €';
