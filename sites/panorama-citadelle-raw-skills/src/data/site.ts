// Données du site : tout vient de data/restaurants/panorama-citadelle/donnees.json.
// Les champs contradictoires ou non confirmés ne sont pas affichés (R14).
import d from '../../../../data/restaurants/panorama-citadelle/donnees.json';

const nbsp = (s: string) => s.replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»').replace(/ €/g, '\u00a0€').replace(/'/g, '’');

export const nom = d.nom; // « Le Panorama »
export const baseline = d.baseline;
export const adresse = {
  rue: `${d.adresse.rue} ${d.adresse.numero}`,
  cp: d.adresse.cp,
  ville: 'Namur',
  lieu: 'Citadelle de Namur',
};
export const geo = d.geo;
export const tel = {
  lien: 'tel:' + d.telephone.replace(/\s/g, ''),
  affiche: '081 84 11 34', // format belge du +32 81 84 11 34
  international: d.telephone,
};
export const reservation = d.reservation.url;
export const emailGroupes = d.email.split(' ')[0];
export const reseaux = { instagram: d.reseaux.instagram, facebook: d.reseaux.facebook };
export const itineraire = `https://www.openstreetmap.org/?mlat=${d.geo.lat}&mlon=${d.geo.lon}#map=17/${d.geo.lat}/${d.geo.lon}`;

// Horaires : sources contradictoires → phrase client, sans tableau ni statut (R14, R15).
export const horairesPhrase = 'Ouvert tous les jours jusqu’à 23\u00a0h, petit-déjeuner de 8\u00a0h à 10\u00a0h\u00a030. Confirmez l’horaire par téléphone au moment de réserver';

export const chef = d.equipe[0].nom; // Yves Mattagne
export const formateurFlam = d.equipe[2].nom; // Patrice Bluntzer
export const gerant = d.equipe[1].nom;

type Plat = { nom: string; description: string | null; prix: string };
const clean = (p: any): Plat => ({ nom: nbsp(p.nom), description: p.description ? nbsp(p.description) : null, prix: nbsp(p.prix) });
const slug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const rubriques = d.carte.map((c: any) => {
  const titre = c.categorie.replace(/\s*\(extrait.*\)$/, '').replace(/\s*\(Flammeküeche\)/, '');
  return {
    id: slug(titre),
    titre: nbsp(titre),
    note: /Flammeküeche/.test(c.categorie) ? 'Flammeküeche' : /extrait/.test(c.categorie) ? 'Extrait de la carte des vins' : null,
    plats: c.plats.map(clean),
  };
});
// Les boissons (vins, bulles) ne comptent pas comme plats.
export const nbPlats = rubriques.filter((r: any) => r.id !== 'boissons').reduce((s: number, r: any) => s + r.plats.length, 0);

const trouve = (motif: RegExp) => rubriques.flatMap((r: any) => r.plats).find((p: Plat) => motif.test(p.nom))!;
export const signatures = [
  { ...trouve(/^Tarte flambée tradition/), rubrique: 'Au four à bois' },
  { ...trouve(/^Croquettes de crevettes grises/), rubrique: 'Entrées chaudes' },
  { ...trouve(/^Tartare de bœuf Angus/), rubrique: 'Instant de folie' },
];

export const petitsDejeuners = d.menus.filter((m: any) => /^Le Pano/.test(m.nom)).map((m: any) => ({
  nom: nbsp(m.nom),
  prix: nbsp(m.prix),
  description: nbsp(m.description.replace(/\s*\(petit-déjeuner, 8h-10h30\)/, '')),
}));

// Menu des fêtes : affiché seulement jusqu'au 31/12/2026 (date de build, R14).
const fetes = d.menus.find((m: any) => /fêtes/.test(m.nom));
export const menuFetes = fetes && new Date() <= new Date('2026-12-31T23:59:59') ? {
  nom: nbsp(fetes.nom),
  prix: nbsp(fetes.prix.replace('110 €', '110,00 €')),
  description: nbsp(fetes.description.split('. ')[0].replace(/\.$/, '')) + '.',
} : null;

export const biere = 'Bière blanche Pano, brassée avec La Houppe, exclusive au Panorama';
export const lieu = {
  annee: 2022,
  placesTerrasse: 400,
  placesSalle: 120,
};
export const presse = d.presse.map((p: any) => ({
  media: p.media,
  titre: nbsp(p.titre),
  date: p.date ? new Date(p.date).toLocaleDateString('fr-BE', { day: 'numeric', month: 'long', year: 'numeric' }) : null,
  url: p.url,
}));
export const reservationNotes = {
  groupes: 'Groupes dès 7 personnes : réservation par e-mail.',
  terrasse: 'La terrasse ne se réserve pas.',
};
