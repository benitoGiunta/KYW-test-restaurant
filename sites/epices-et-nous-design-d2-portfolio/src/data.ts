// Seule source de faits : data/restaurants/epices-et-nous/donnees.json (lecture seule).
import d from '../../../data/restaurants/epices-et-nous/donnees.json';

export const R = d;
export const tel = d.telephone; // +32 81 31 32 24
export const telHref = 'tel:' + d.telephone.replace(/\s+/g, '');
export const reservationUrl = d.reservation.url;
export const facebook = d.reseaux.facebook;
export const adresse = `${d.adresse.rue} ${d.adresse.numero}`;
export const commune = `${d.adresse.cp} ${d.adresse.commune}`;
export const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${d.nom}, ${adresse}, ${d.adresse.cp} Erpent`);

export const prix = (p: string | null) => (p ? `${p} €` : 'Prix sur place');

const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export type Service = [number, number];
const h = (s: string) => { const [a, b] = s.split(':').map(Number); return a + b / 60; };
export const horaires = jours.map((j) => {
  const v = (d.horaires as Record<string, string>)[j];
  const ferme = v === 'fermé';
  const services: Service[] = ferme ? [] : v.split(',').map((s) => s.trim().split('-').map(h) as Service);
  const texte = ferme ? 'Fermé' : v.split(',').map((s) => s.trim().replace(/-/g, ' – ').replace(/:/g, ':')).join(' · ');
  return { jour: j, court: j.slice(0, 3), ferme, services, texte };
});

export const menu3 = d.menus[0];
// Le menu 3 services, structuré à partir de sa description (aucun ajout).
export const menu3Parties = {
  conditions: 'Sans les boissons, servi par table entière, sans changement possible.',
  entrees: [
    "Tartare de saumon aux éclats de grenade à l'huile d'olive d'Uzès, petite salade et grissini",
    'Salade tiède de lentilles vertes du Puy, Morteau, scampi grillé, foie gras poêlé, huile de noisette',
  ],
  plats: [
    'Filet de daurade royale cuit sur peau, mousseline de butternut aux épices, châtaignes, Saint-Jacques de Dieppe crue marinée, beurre blanc au miso',
    'Noisettes de biche cuites au sautoir, garnitures automnales, poivrade adoucie au chocolat, mousseline de céleri rave',
  ],
  desserts: [
    'Tartelette chocolat, châtaignes, glace vanille du Mexique',
    "Pomme caramélisée, sabayon au miel d'acacia, crumble",
    'Assiette de fromages : 9 € à la place du dessert, 17 € en plus',
  ],
};
