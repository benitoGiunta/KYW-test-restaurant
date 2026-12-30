// Toutes les données viennent de data/restaurants/toque-chez-vous/donnees.json (aucun fait ajouté ici).
import d from '../../../data/restaurants/toque-chez-vous/donnees.json';

export const nom = d.nom;
export const baseline = d.baseline;
export const adresse = d.adresse;
export const geo = d.geo;
export const telephone = d.telephone; // « +32 471 79 10 14 »
export const telHref = 'tel:' + d.telephone.replace(/\s/g, '');
export const telLocal = d.telephone.replace(/^\+32\s?/, '0'); // 0471 79 10 14
export const email = d.email;
export const devis = d.reservation.url;
export const reseaux = d.reseaux;
export const chef = d.equipe[0];
export const valeurs = d.valeurs;
export const presse = d.presse[0];
export const specialites = d.specialites;

// Liens « autre » : « La Salle sur Demande : https://… ; location de matériel : https://… »
export const liensAutres = (d.reseaux.autre || '').split(';').map((s) => {
  const m = s.trim().match(/^(.+?)\s*:\s*(https?:\S+)$/);
  return m ? { label: m[1].charAt(0).toUpperCase() + m[1].slice(1), url: m[2] } : null;
}).filter(Boolean);

const maj = (t) => t.charAt(0).toUpperCase() + t.slice(1);
// Découpe une description « a · b · c » en services ; retire les renvois au PDF.
export const services = (txt) => txt.replace(/\s*\(suite dans le PDF\)/, '').split(' · ').map((s) => s.trim()).filter(Boolean);

const menu = (n) => d.menus.find((m) => m.nom.startsWith(n));

// Menus assis : Découverte (3 services), Fusion / Prestige A à E, Menu Toque.
export const menuToque = { ...menu('Menu Toque'), services: services(menu('Menu Toque').description) };
export const menusAssis = d.menus
  .filter((m) => /^Menu (Découverte|Fusion)/.test(m.nom))
  .map((m) => {
    const note = m.description.match(/\.\s*(Fusion : .+)$/);
    const desc = note ? m.description.slice(0, note.index) : m.description;
    return { nom: m.nom.replace(/^Menu /, ''), services: services(desc), note: note ? note[1] : null };
  });
export const noteFusion = menusAssis.find((m) => m.note)?.note; // « Fusion : 3 services, Prestige : 4 services »

const cat = (n) => d.carte.find((c) => c.categorie === n).plats;
export const walking = cat('Walking dinner').map((p) => ({ nom: p.nom, services: services(p.description) }));
export const buffets = cat('Buffet').map((p) => {
  const m = p.description.match(/^(\d+ choix de protéine|Choix de 3 pays[^:]*)\s*:\s*(.+)$/);
  return { nom: p.nom, regle: m ? m[1] : null, plats: (m ? m[2] : p.description).replace(/\s*;?\s*\+?\s*(plus choix d'accompagnements|accompagnements)\s*$/, '')
    .replace(/…$/, '').split(m && /^Choix/.test(m[1]) ? /,\s+/ : /\s*[;·]\s*/).filter(Boolean).map(maj) };
});
export const accompagnements = cat('Accompagnements des buffets').map((p) => ({ nom: p.nom, plats: p.description }));

// Offres datées (R14) : l'état affiché dépend de la date de build.
const build = new Date();
const fetes = menu('Menu des fêtes');
const finFetes = new Date('2026-12-31T23:59:59+01:00');
export const fetesActives = build <= finFetes;
export const menuFetes = {
  nom: 'Menu des fêtes',
  jours: '24, 25 et 31 décembre',
  plats: services(fetes.description.replace(/\.\s*3 services.+$/, '')),
  prix: fetes.prix.split(' · ').map((p) => { const m = p.match(/^(\d+) € \((.+)\)$/); return { prix: `${m[1]} €`, formule: m[2] }; }),
};
const atelier = menu('Atelier Future Maman');
const premiereSession = new Date('2026-12-08T18:00:00+01:00');
export const atelierFM = {
  nom: atelier.nom,
  texte: atelier.description.replace(/\s*Prochaine session.+$/, ''),
  session: build < premiereSession ? 'Prochaine session : mardi 8 décembre, 18 h' : 'Prochaine session : fin janvier, date à annoncer',
  prix: atelier.prix,
};
export const paniers = { ...menu('Paniers gourmands') };
export const toqueBox = { ...menu('Carte cadeau La Toque Box') };

// Histoire : faits du champ « histoire » (repris tels quels, découpés pour la frise).
export const parcours = ["L'Atelier de Bossimé", 'Le Prieuré', "L'Écrin Vert", 'Le Cercle de Wallonie', 'Senza Nome'];
export const pressePublie = new Date(presse.date).toLocaleDateString('fr-BE', { day: 'numeric', month: 'long', year: 'numeric' });
