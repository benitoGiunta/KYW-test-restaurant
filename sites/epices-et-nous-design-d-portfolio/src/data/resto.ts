// Données factuelles : lues telles quelles depuis le relevé du restaurant (aucune réécriture des faits).
import donnees from '../../../../data/restaurants/epices-et-nous/donnees.json';

export const resto = donnees;

export const NBSP = '\u00a0';
export const prix = (p: string | null) => (p ? `${p}${NBSP}€` : '');

export const telHref = 'tel:+3281313224';
export const telAffiche = '+32 81 31 32 24';
export const reservationUrl = donnees.reservation.url;
export const adresseLigne = `${donnees.adresse.rue} ${donnees.adresse.numero}, ${donnees.adresse.cp} Erpent`;
export const mapsUrl =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(`Épices & Nous, ${donnees.adresse.rue} ${donnees.adresse.numero}, ${donnees.adresse.cp} Erpent`);

// Jours dans l'ordre belge (lundi d'abord), avec la clé du relevé.
export const jours = [
  { cle: 'lundi', court: 'Lun', long: 'Lundi' },
  { cle: 'mardi', court: 'Mar', long: 'Mardi' },
  { cle: 'mercredi', court: 'Mer', long: 'Mercredi' },
  { cle: 'jeudi', court: 'Jeu', long: 'Jeudi' },
  { cle: 'vendredi', court: 'Ven', long: 'Vendredi' },
  { cle: 'samedi', court: 'Sam', long: 'Samedi' },
  { cle: 'dimanche', court: 'Dim', long: 'Dimanche' },
] as const;

/** « 12:00-13:45 » → « 12 h 00 – 13 h 45 » */
export const heure = (plage: string) =>
  plage
    .split('-')
    .map((h) => h.trim().replace(':', `${NBSP}h${NBSP}`))
    .join(`${NBSP}–${NBSP}`);

export type Service = { midi: string | null; soir: string | null };

export const services = jours.map((j) => {
  const brut = (donnees.horaires as Record<string, string>)[j.cle];
  const s: Service = { midi: null, soir: null };
  if (brut && brut !== 'fermé') {
    for (const plage of brut.split(',').map((x) => x.trim())) {
      const debut = parseInt(plage.slice(0, 2), 10);
      if (debut < 16) s.midi = plage;
      else s.soir = plage;
    }
  }
  return { ...j, ...s };
});

// Menu 3 services : découpage fidèle du texte relevé (aucun plat ajouté ni retiré).
export const menu3 = {
  prix: '52',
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
    'Assiette de fromages (9 € à la place du dessert, 17 € en plus)',
  ],
};
