// Toutes les données viennent de data/restaurants/be-belge/donnees.json (lu au build).
import brut from '../../../data/restaurants/be-belge/donnees.json';

const nbsp = '\u00a0';
const typo = (s: string) =>
  s.replace(/'/g, '’').replace(/« /g, `«${nbsp}`).replace(/ »/g, `${nbsp}»`).replace(/ €/g, `${nbsp}€`);

export const R = brut;
export const nom = 'Be Belge… et d’ailleurs';
export const telAffiche = '081 47 00 95';
export const telLien = `tel:${brut.telephone.replace(/\s/g, '')}`;
export const email = brut.email;
export const reservation = brut.reservation.url;
export const facebook = brut.reseaux.facebook;
export const adresse = `${brut.adresse.rue} ${brut.adresse.numero}`;
export const commune = `${brut.adresse.cp} Namur (Wépion)`;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${brut.geo.lat},${brut.geo.lon}`;

// Heures au format fr-BE : « 12:00-13:30 » → « 12 h – 13 h 30 »
const h = (t: string) => {
  const [hh, mm] = t.split(':');
  return `${Number(hh)}${nbsp}h${mm === '00' ? '' : nbsp + mm}`;
};
const plage = (p: string) => p.split('-').map((x) => h(x.trim())).join(' – ');
const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const horaires = jours.map((j) => {
  const v = (brut.horaires as Record<string, string>)[j];
  const ferme = !v || v === 'fermé';
  const services = ferme ? [] : v.split(',').map((s) => s.trim());
  const midi = services.find((s) => Number(s.split(':')[0]) < 16);
  const soir = services.find((s) => Number(s.split(':')[0]) >= 16);
  return { jour: j, ferme, midi: midi ? plage(midi) : null, soir: soir ? plage(soir) : null };
});
// Résumé une ligne (pied du restaurant, R15)
export const horairesLigne = 'Du mercredi au dimanche · midi du mercredi au vendredi et le dimanche · soir du jeudi au samedi';

// Menus du chef : deux états selon la date de build (R14)
const finMenu = new Date('2026-09-06T23:59:59');
const debutMenu = new Date('2026-08-13T00:00:00');
const maintenant = new Date();
export const menuEnCours = maintenant >= debutMenu && maintenant <= finMenu;
export const menuPeriode = 'du 13 août au 6 septembre 2026';
export const menuChapeau = menuEnCours
  ? `Menu du Chef proposé ${menuPeriode}.`
  : `Dernier Menu du Chef publié, proposé ${menuPeriode}. Le menu du moment et ses prix sont affichés sur place.`;
export const menus = brut.menus.map((m) => {
  const vins = m.description.match(/(\d+) €/);
  const services = m.nom.match(/(\d) services/)?.[1] ?? '';
  const detail = m.nom.match(/\(([^)]+)\)/)?.[1] ?? '';
  return { services, detail, prix: typo(m.prix), vins: vins ? `${vins[1]}${nbsp}€` : null };
});

export const carte = brut.carte.map((c) => ({
  categorie: c.categorie.replace(/ \(au choix\)/, ''),
  auChoix: /au choix/.test(c.categorie),
  plats: c.plats.map((p) => ({
    nom: typo(p.nom),
    description: typo(p.description === 'Supplément' ? '' : p.description),
    prix: p.prix ? typo(p.prix.replace('+', '+' + '')) : null,
    supplement: p.description === 'Supplément',
  })),
}));
export const signatures = brut.specialites.map(typo);
// Trois plats nommés pour l'accueil (R13)
export const platsAccueil = [
  { nom: 'Saint-Jacques en deux préparations', desc: 'taillées à cru aux agrumes, ou poêlées au beurre blanc' },
  { nom: 'Filet de canette', desc: 'abricot caramélisé à la lavande, jus corsé à la Kriek Boon' },
  { nom: 'Carré de veau de lait', desc: 'jus corsé à la truffe d’été, jeunes légumes' },
];

export const privatisation = {
  assis: { de: 15, a: 34 },
  walking: { de: 20, a: 40 },
};
// Seule phrase d'accueil connue par donnees.json (champ histoire)
export const nid = 'nouveau petit nid';
