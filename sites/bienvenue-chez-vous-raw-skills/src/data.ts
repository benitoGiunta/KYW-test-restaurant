// Toutes les données viennent de data/restaurants/bienvenue-chez-vous/donnees.json.
// Les annotations de méthode (« à confirmer », sources) sont retirées ici, jamais affichées (R14).
import R from '../../../data/restaurants/bienvenue-chez-vous/donnees.json';

export { R };
export const nom = 'Bienvenue chez vous';
export const baseline = 'fine cuisine et créativité';
export const adresse = `${R.adresse.rue} ${R.adresse.numero}`;
export const commune = `${R.adresse.cp} ${R.adresse.commune}`;

// « +32 477 29 96 83 (Gault&Millau…) » → numéro seul
const tel = (R.telephone.match(/\+32[\d\s]+\d/) || [''])[0].trim();
export const telAffiche = tel.replace('+32 ', '0');
export const telLien = `tel:${tel.replace(/\s/g, '')}`;

export const instagram = R.reseaux.instagram;
export const facebook = R.reseaux.facebook;
export const tiktok = R.reseaux.tiktok;
export const chef = R.equipe[0].nom;

// Horaires : « 12:00-13:30, 19:30-21:00 (à confirmer …) » → créneaux fr-BE
const h = (s: string) => s.replace(/^(\d{1,2}):(\d{2})$/, (_, a, b) => `${+a} h ${b === '00' ? '' : b}`.trim());
export const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const horaires = jours.map((j) => {
  const brut = (R.horaires as Record<string, string>)[j].replace(/\s*\(.*$/, '');
  if (brut === 'fermé') return { jour: j, ferme: true, services: [] as { de: string; a: string; brut: string }[] };
  const services = brut.split(',').map((p) => {
    const [de, a] = p.trim().split('-');
    return { de: h(de), a: h(a), brut: `${de}-${a}` };
  });
  return { jour: j, ferme: false, services };
});
export const horairesLigne = 'Du mardi au samedi, midi et soir, sur réservation';

// Les menus « Le Repas » (prix réels)
const repas = R.menus.filter((m) => /^Le Repas|Voyage/.test(m.nom) && m.prix);
const nettoie = (s: string) => s.replace(/\s*\((?:site|à confirmer)[^)]*\)/g, '').trim();
export const formules = repas.map((m) => {
  const [titre, detail] = m.nom.includes(':') ? m.nom.split(/\s*:\s*/) : [m.nom, ''];
  const [quand, ...acc] = nettoie(m.description).split(/\s*;\s*/);
  return {
    titre: ((t) => t[0].toUpperCase() + t.slice(1))(titre.replace('Le Repas, ', '')),
    detail: detail || '',
    prix: m.prix as string,
    quand,
    accords: acc.join(' ; ').replace(/^accords\s*:?\s*/i, ''),
  };
});
export const accords = R.menus.find((m) => m.nom.startsWith('Accords'))!;
export const accordsListe = accords.nom.replace(/^Accords\s*:\s*/, '').split(/,\s*(?=[ABC] )/).map((s) => {
  const [lettre, ...reste] = s.split(' ');
  return { lettre, texte: reste.join(' ') };
});
export const mercredi = R.menus.find((m) => m.nom.startsWith('Mercredis'))!;
export const boxes = R.menus.filter((m) => m.nom.startsWith('Box')).map((m) => ({
  nom: m.nom.replace(/\s*\(traiteur, pour 2\)/, ''),
  pour: 'Pour deux',
  prix: (m.prix as string).replace(/\s*\(à confirmer.*$/, ''),
  note: nettoie(m.description).replace(/\s*\(.*$/, ''),
}));

// Carte du mois et traiteur
export const saveurs = R.carte[0];
export const saveursTitre = 'Les Saveurs du Mois';
export const saveursMois = 'octobre 2026';
export const traiteur = R.carte[1];

export const citation = R.extraits_avis[0];
export const histoire = {
  creation: 2002,
  demenagement: 2020,
  distinction: 'Jeune Chef de l’année 2016',
};
export const presse = R.presse;
