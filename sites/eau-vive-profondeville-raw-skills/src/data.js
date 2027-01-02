// Toutes les données viennent de data/restaurants/eau-vive-profondeville/donnees.json (copie : src/donnees.json).
import D from './donnees.json';

const nettoie = (s) => (s || '').replace(/\s*\((à confirmer|source|non vérifié)[^)]*\)/gi, '').trim();
const nbsp = (s) => s.replace(/ €/g, '\u00a0€');

export const R = D;
export const nom = D.nom;
export const tel = '081 41 11 51';
export const telHref = 'tel:' + D.telephone.replace(/\s/g, '');
export const email = D.email;
export const reserver = D.reservation.url;
// « Réserver » mène au bloc interne (téléphone d'abord) ; le site externe n'est proposé que là.
export const reserverPage = `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}infos/#reserver`;
export const bonsCadeaux = 'https://eau-vive.bonkdo.com';
export const adresseRue = `${D.adresse.rue} ${D.adresse.numero}`;
export const adresseVille = `${D.adresse.cp} Arbre (Profondeville)`;
export const adresseLigne = `${adresseRue}, ${adresseVille}`;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${D.geo.lat},${D.geo.lon}`;
export const instagram = D.reseaux.instagram;
export const facebook = D.reseaux.facebook;

export const carte = D.carte.map((r) => ({
  categorie: r.categorie,
  plats: r.plats.map((p) => ({ nom: p.nom, description: nettoie(p.description), prix: nbsp(p.prix) })),
}));
export const menus = D.menus.map((m) => ({ nom: m.nom, prix: nbsp(m.prix), description: nbsp(m.description) }));
export const trouve = (n) => carte.flatMap((r) => r.plats).find((p) => p.nom === n);
export const signatures = ['Saint-Jacques poêlée', 'Homard breton', 'Langoustine grillée au feu de bois'].map(trouve);

// Horaires : « 12:00-14:00, 19:00-21:00 » → « 12 h – 14 h ».
const h = (t) => { const [hh, mm] = t.split(':'); return `${Number(hh)}\u00a0h${mm === '00' ? '' : '\u00a0' + mm}`; };
const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
export const horaires = jours.map((j) => {
  const brut = D.horaires[j];
  if (/^fermé/i.test(brut)) return { jour: j, midi: null, soir: null, ferme: true };
  const creneaux = brut.replace(/\(.*?\)/g, '').split(',').map((c) => c.trim()).filter(Boolean).map((c) => c.split('-'));
  const midi = creneaux.find(([o]) => Number(o.split(':')[0]) < 16);
  const soir = creneaux.find(([o]) => Number(o.split(':')[0]) >= 16);
  return { jour: j, midi: midi ? `${h(midi[0])} – ${h(midi[1])}` : null, soir: soir ? `${h(soir[0])} – ${h(soir[1])}` : null, ferme: false };
});
export const horairesLigne = 'Jeudi à lundi, 12 h – 14 h et 19 h – 21 h · samedi soir seulement · fermé mardi et mercredi';
export const fermetureAnnuelle = 'Fermeture annuelle de fin août à début septembre.';
export const carteNote = "Carte d'automne-hiver : elle évolue au fil des saisons et de l'inspiration du chef.";
