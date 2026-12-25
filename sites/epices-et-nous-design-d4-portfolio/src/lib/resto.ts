import d from '../data/donnees.json';

export const R = d;
export const nom = d.nom;
export const tel = d.telephone; // +32 81 31 32 24
export const telHref = 'tel:' + d.telephone.replace(/\s+/g, '');
export const telAffiche = '081 31 32 24';
export const reservation = d.reservation.url;
export const facebook = d.reseaux.facebook;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}`;
export const adresseVille = `${d.adresse.cp} Erpent`;
export const itineraire =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(`${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} Erpent, Belgique`);

export const prix = (p: string | null) => (p ? `${p} €` : '');

const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export type Jour = { cle: string; nom: string; court: string; midi: string | null; soir: string | null; ferme: boolean };
export const horaires: Jour[] = jours.map((j) => {
  const v = (d.horaires as Record<string, string>)[j];
  const ferme = v === 'fermé';
  let midi: string | null = null, soir: string | null = null;
  if (!ferme) {
    for (const plage of v.split(',').map((s) => s.trim())) {
      const [a, b] = plage.split('-');
      const txt = `${a.replace(':', ' h ')} à ${b.replace(':', ' h ')}`.replace(/ h 00/g, ' h');
      if (parseInt(a, 10) < 16) midi = txt; else soir = txt;
    }
  }
  return { cle: j, nom: j[0].toUpperCase() + j.slice(1), court: j.slice(0, 3), midi, soir, ferme };
});

export const carte = d.carte;
export const menu = d.menus[0];
export const plat = (n: string) => {
  for (const c of d.carte) for (const p of c.plats) if (p.nom === n) return p;
  throw new Error('plat introuvable ' + n);
};

// Menu 3 services : découpe du texte de donnees.json (aucun ajout).
const md = d.menus[0].description;
const mEntrees = md.split('Entrées : ')[1].split(' Plats : ')[0];
const mPlats = md.split(' Plats : ')[1].split(' Desserts : ')[0];
const mDesserts = md.split(' Desserts : ')[1];
const nettoie = (s: string) => s.replace(/\.$/, '').split(' ; ').map((x) => x.trim()).map((x) => x[0].toUpperCase() + x.slice(1));
export const menuConditions = md.split(' Entrées : ')[0].replace(/\.$/, '');
export const menuServices = [
  { nom: 'Entrées', choix: nettoie(mEntrees) },
  { nom: 'Plats', choix: nettoie(mPlats) },
  { nom: 'Desserts', choix: nettoie(mDesserts) },
];
