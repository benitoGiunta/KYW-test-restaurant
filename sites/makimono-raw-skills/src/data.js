// Faits tirés de data/restaurants/makimono/donnees.json uniquement.
export const nom = 'Makimono';
export const baseline = 'Creative uramaki made with love';
export const positionnement = 'Makimono défie le monde du fast-food avec une approche créative de la cuisine. Rapide & Frais, nos bowls et rolls sont à déguster sur place ou à emporter.';
export const adresse = { rue: 'Rue Saint-Loup', numero: '14', cp: '5000', commune: 'Namur' };
export const adresseLigne = 'Rue Saint-Loup 14, 5000 Namur';
export const geo = { lat: 50.4643256, lon: 4.8635198 };
export const tel = '+32483038847';
export const telAffiche = '0483\u00a003\u00a088\u00a047';
export const telIntl = '+32\u00a0483\u00a003\u00a088\u00a047';
export const email = 'contact.makimono@gmail.com';
// Usages établis : Deliverect « pickup » (retrait) ; makimono.be/online_order est le bouton « Livraison » du site actuel.
export const commande = [
  { nom: 'Commander à emporter', url: 'https://pickup.deliverect.com/makimono/' },
  { nom: 'Commander en livraison', url: 'https://makimono.be/online_order/fr/order/' },
];
export const commandePrincipale = commande[0].url;
export const reseaux = { facebook: 'https://www.facebook.com/MakimonoNamur/', instagram: 'https://www.instagram.com/makimono_namur/' };
export const horaires = [
  { jours: 'Lundi au samedi', services: ['12 h – 14 h 30', '18 h – 22 h'] },
  { jours: 'Dimanche', services: ['18 h – 22 h'] },
];
export const horairesLigne = 'Lun.–sam. 12\u00a0h–14\u00a0h\u00a030 et 18\u00a0h–22\u00a0h · dim.\u00a018\u00a0h–22\u00a0h';
export const horairesLd = [
  { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], opens: '12:00', closes: '14:30' },
  { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'], opens: '18:00', closes: '22:00' },
];
export const avis = { note: '4,6', nombre: 532, citation: 'Exceptionnel.' };
export const valeurs = ['Fait avec amour, « made with love »', 'Options végé : Yam Tempura, Tofu Frit'];
