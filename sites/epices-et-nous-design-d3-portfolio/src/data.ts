// Faits : uniquement depuis data/restaurants/epices-et-nous/donnees.json.
import d from '../../../data/restaurants/epices-et-nous/donnees.json';

export const R = d;
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const url = (p = '') => base + p;

export const tel = d.telephone; // +32 81 31 32 24
export const telHref = 'tel:' + d.telephone.replace(/\s/g, '');
export const telLocal = '081 31 32 24';
export const reservation = d.reservation.url;
export const adresse = `${d.adresse.rue} ${d.adresse.numero}`;
export const ville = `${d.adresse.cp} ${d.adresse.commune}`;
export const itineraire =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(`Épices & Nous, ${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} Erpent`);

const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
const fr = (t: string) => t.replace(/^(\d\d):(\d\d)$/, (_, h, m) => `${+h} h${m === '00' ? '' : ' ' + m}`);
const plage = (p: string) => p.split('-').map(fr).join(' – ');

export const horaires = jours.map((j) => {
  const v = (d.horaires as Record<string, string>)[j];
  const parts = v === 'fermé' ? [] : v.split(',').map((s) => s.trim());
  const midi = parts.find((p) => p.startsWith('12')) ?? null;
  const soir = parts.find((p) => p.startsWith('19')) ?? null;
  return { jour: j, midi: midi && plage(midi), soir: soir && plage(soir) };
});

export const prix = (p: string) => `${p.includes(',') ? p : p} €`;

// Menu 3 services : texte de donnees.json (menus[0].description), découpé par service.
export const menu = {
  prix: d.menus[0].prix,
  conditions: 'Sans les boissons, servi par table entière, sans changement possible.',
  services: [
    { nom: 'entrée', choix: [
      "Tartare de saumon aux éclats de grenade à l'huile d'olive d'Uzès, petite salade et grissini",
      'Salade tiède de lentilles vertes du Puy, Morteau, scampi grillé, foie gras poêlé, huile de noisette',
    ] },
    { nom: 'plat', choix: [
      'Filet de daurade royale cuit sur peau, mousseline de butternut aux épices, châtaignes, Saint-Jacques de Dieppe crue marinée, beurre blanc au miso',
      'Noisettes de biche cuites au sautoir, garnitures automnales, poivrade adoucie au chocolat, mousseline de céleri rave',
    ] },
    { nom: 'dessert', choix: [
      'Tartelette chocolat, châtaignes, glace vanille du Mexique',
      "Pomme caramélisée, sabayon au miel d'acacia, crumble",
      'Assiette de fromages : 9 € à la place du dessert, 17 € en plus',
    ] },
  ],
};
