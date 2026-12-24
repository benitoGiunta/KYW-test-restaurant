// Seule source de faits : data/restaurants/le-lodge-wepion/donnees.json (lecture seule).
import d from '../../../data/restaurants/le-lodge-wepion/donnees.json';

export const R = d;

export const euro = (n: number) =>
  new Intl.NumberFormat('fr-BE', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(n) + ' €';

// Téléphone au format tel: (chiffres seuls, préfixe belge)
export const telHref = (t: string) => {
  const digits = t.replace(/[^\d+]/g, '');
  return 'tel:' + (digits.startsWith('+') ? digits : '+32' + digits.replace(/^0/, ''));
};

// Accueil actuel de l'équipe (statut.provisoire du JSON)
export const accueil = {
  lieu: 'Wine & More',
  adresse: 'Chaussée de Marche 496',
  commune: 'Erpent',
  jours: '6 jours sur 7',
  tel: '0496 92 55 13',
};

export const reservation = d.reservation.url;
export const maisonAdresse = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const carteUrl = `https://www.openstreetmap.org/?mlat=${d.geo.lat}&mlon=${d.geo.lon}#map=17/${d.geo.lat}/${d.geo.lon}`;

// Carte : on retire les suggestions « du moment » (datées, contradictoires avec la saison),
// et on nettoie les intitulés techniques.
const renomme: Record<string, string> = {
  'Boissons (extraits, carte complète : eaux, softs, cafés Delahaut, bières, apéritifs, cocktails, mocktails, gins, whiskies, vins)': 'Quelques boissons',
  'Les pâtes artisanales (Mil\'pat)': 'Les pâtes artisanales',
  'Nos glaces (Pagotini)': 'Nos glaces',
};
const notes: Record<string, string> = {
  'Quelques boissons': 'Sur place : eaux, softs, cafés Delahaut, bières, apéritifs, cocktails, mocktails, gins, whiskies et vins.',
  'Les pâtes artisanales': 'Pâtes artisanales de chez Mil\'pat.',
  'Nos glaces': 'Glaces Pagotini.',
};
const slug = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const carte = d.carte
  .filter((c) => c.categorie !== 'Les suggestions du moment')
  .map((c) => {
    const titre = renomme[c.categorie] ?? c.categorie;
    return {
      titre,
      id: slug(titre),
      note: notes[titre] ?? null,
      plats: c.plats.filter((p) => !p.placeholder).map((p) => ({ nom: p.nom, description: p.description ? p.description.replace(/(\d+),00/g, '$1 €') : null, prix: euro(p.prix) })),
    };
  });

export const avis = d.extraits_avis.map((a) => ({ texte: a.texte, auteur: a.source.replace(/^Trouve Ton Resto, /, '') }));
