import carteData from './carte.json';

export const site = {
  nom: 'Brasserie Le Bovesse',
  sousTitre: 'Brasserie et restaurant à Namur',
  tel: '081 30 76 65',
  telHref: 'tel:+3281307665',
  email: 'info@lebovesse.be',
  adresse: ['Avenue Gouverneur Bovesse 4F', '5100 Namur (Jambes)'],
  itineraire: 'https://www.google.com/maps/search/?api=1&query=Avenue+Gouverneur+Bovesse+4F+5100+Namur',
  zenchef: 'https://bookings.zenchef.com/results?rid=379188&pid=1001',
  facebook: 'https://facebook.com/share/fCbo5gZumvKbTyEx/',
  instagram: 'https://www.instagram.com/brasserie_le_bovesse',
  horaires: [
    { jours: 'Lundi à jeudi', n: '1,2,3,4', de: ['09:00', '9 h 00'], a: ['23:00', '23 h 00'] },
    { jours: 'Vendredi et samedi', n: '5,6', de: ['09:00', '9 h 00'], a: ['00:00', 'minuit'] },
    { jours: 'Dimanche et jours fériés', n: '0', de: ['09:00', '9 h 00'], a: ['23:00', '23 h 00'] },
  ],
};

export const noel = {
  prix: '55 €',
  etapes: [
    'Kir ou apéritif maison',
    'Terrine de marcassin, confiture d’oignons et toasts grillés',
    'Brochettes de biche sauce poivre vert, légumes et gratin dauphinois',
    'Bûche de Noël',
    'Café ou thé offert par la maison',
  ],
};

export type Plat = { nom: string; prix: string[]; desc: string | null };
export type Rubrique = { slug: string; titre: string; note: string | null; plats: Plat[] };
export const carte = carteData as Rubrique[];
export const rubrique = (slug: string) => carte.find((r) => r.slug === slug)!;

// Photos du client (lebovesse.be), converties en WebP 1600 et 800 de large.
export const photos = {
  escalope: { alt: 'Escalope panée sauce aux champignons, saucière et salade', data: 'une escalope sauce champignons dressée à table' },
  terrasse: { alt: 'Le toit de la véranda sous les arbres de la place, parasol fermé', data: 'la véranda vue de la place (haut du cadre, sans personne)', h: 290, file: 'toit' },
  grillades: { alt: 'Viande grillée sur des légumes, sauce servie en saucière', data: 'une grillade et sa sauce en saucière' },
  serveur: { alt: 'Un serveur en chemise blanche porte un plateau de bières et d’une boisson citronnée, vu sans visage', data: 'le service en terrasse (plateau, sans visage)', w: [460, 920], h: 600, hw: 920 },
  facade: { alt: 'La véranda vitrée vue de la place, parasol fermé devant les baies', data: 'la véranda vitrée vue de la place', w: [490, 980], h: 182, hw: 980, file: 'veranda-ext' },
  salade: { alt: 'Salade grecque : feta, olives, oignon rouge', data: 'une salade grecque' },
  americain: { alt: 'Américain préparé, salade, cornichons et œuf dur', data: 'un américain préparé et sa salade' },
  veranda: { alt: 'La véranda, arbre fleuri et tables occupées', data: 'la véranda' },
} as const;
export type PhotoKey = keyof typeof photos;

export const prixDes = (r: Rubrique) => {
  const n = Math.min(...r.plats.map((p) => parseFloat(p.prix[0].replace(',', '.'))));
  return n.toFixed(2).replace('.', ',') + ' €';
};
export const nbsp = (s: string) => s.replace(/ €/g, ' €').replace(/ ([:;!?»])/g, ' $1').replace(/« /g, '« ');
