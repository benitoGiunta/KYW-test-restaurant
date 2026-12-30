// Données du site : tout fait vient de data/restaurants/brasserie-francois/donnees.json.
// Les champs marqués « à confirmer » dans la source (e-mail, notes d'avis) ne sont pas repris (R14).
import d from '../../../data/restaurants/brasserie-francois/donnees.json';

export const nom = d.nom; // Brasserie François
export const baseline = d.baseline.replace(/'/g, '’'); // L'âme et le décor d'une brasserie parisienne au centre de Namur
export const adresse = d.adresse;
export const adresseLigne = `Place Saint-Aubain, 3 · 5000 Namur`;
export const geo = d.geo;
export const tel = { affiche: '081\u00a022\u00a011\u00a023', inter: '+32 81 22 11 23', href: 'tel:+3281221123' };
export const telBrunch = { affiche: '0477\u00a069\u00a013\u00a075', inter: '+32 477 69 13 75', href: 'tel:+32477691375' };
export const reservation = { url: d.reservation.url, limite: 15 };
export const facebook = d.reseaux.facebook.split(' ')[0];
export const itineraire = `https://www.openstreetmap.org/?mlat=${d.geo.lat}&mlon=${d.geo.lon}#map=18/${d.geo.lat}/${d.geo.lon}`;
export const valeurs = [
  'Une cuisine faite maison, sur place.',
  'Des fournisseurs choisis de préférence en province de Namur, auprès de producteurs locaux.',
  'Une carte renouvelée tous les six mois, des suggestions toutes les trois semaines.',
];

// Date de build : états saisonniers (R14).
const now = new Date();
const mois = now.getMonth() + 1;
export const saisonChoucroute = mois === 12 || mois === 1;
const apres2027 = now >= new Date('2027-01-01T00:00:00+01:00');
export const brunchActif = !(mois === 7 || mois === 8); // septembre à juin
export const brunch = {
  horaire: 'le dimanche, de 11 h à 15 h',
  periode: 'de septembre à juin',
  description: 'Buffet sucré-salé, chaud et froid, à volonté. Bulles à l’accueil, vins, cafés et softs compris.',
  tarifs: [
    { qui: 'Adulte', prix: '80 €', note: apres2027 ? '' : 'Tarif 2027 · 75 € jusqu’au 31 décembre 2026' },
    { qui: 'De 12 à 16 ans', prix: '55 €', note: apres2027 ? '' : 'Tarif 2027 · 50 € jusqu’au 31 décembre 2026' },
    { qui: 'De 6 à 11 ans', prix: '25 €', note: '' },
  ],
};

// Horaires (jours différents : tableau sur infos, une ligne au pied — R15).
export const horaires = [
  { jour: 'Lundi', ouvert: '10 h à 23 h', cuisine: '12 h à 15 h · 18 h à 23 h' },
  { jour: 'Mardi', ouvert: '10 h à 23 h', cuisine: '12 h à 15 h · 18 h à 23 h' },
  { jour: 'Mercredi', ouvert: '10 h à 23 h', cuisine: '12 h à 15 h · 18 h à 23 h' },
  { jour: 'Jeudi', ouvert: '10 h à 23 h', cuisine: '12 h à 15 h · 18 h à 23 h' },
  { jour: 'Vendredi', ouvert: '10 h à 23 h 30', cuisine: '12 h à 15 h · 18 h à 23 h 30' },
  { jour: 'Samedi', ouvert: '10 h à 23 h 30', cuisine: '12 h à 15 h · 18 h à 23 h 30' },
  { jour: 'Dimanche', ouvert: '10 h à 23 h', cuisine: '12 h à 15 h · 18 h à 23 h', extra: 'Brunch de 11 h à 15 h' },
];
export const horairesLigne = '7 jours sur 7, de 10 h à 23 h (23 h 30 le vendredi et le samedi) · cuisine de 12 h à 15 h et de 18 h à la fermeture';
export const horairesSchema = [
  { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Sunday'], opens: '10:00', closes: '23:00' },
  { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Friday', 'Saturday'], opens: '10:00', closes: '23:30' },
];

// Carte normalisée (R11, R12, R15).
const norm = (s: string) =>
  s.replace(/N°\s?(\d)/g, 'n° $1').replace(/\(~/g, '(environ ').replace(/'/g, '’').replace(/« /g, '« ').replace(/ »/g, ' »');
export type Plat = { nom: string; description?: string; prix: string };
export type Famille = { id: string; titre: string; note?: string; plats: Plat[] };
const ids: Record<string, string> = {};
const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
export const familles: Famille[] = d.carte
  .map((c: any) => {
    const m = c.categorie.match(/^(.*?)\s*\((.*)\)$/);
    let titre = m ? m[1] : c.categorie;
    let note = m ? m[2] : undefined;
    if (/gibiers/i.test(titre)) note = 'saison d’automne';
    if (/choucroutes/i.test(titre)) note = 'en décembre et janvier';
    if (/^Boissons/.test(titre)) { titre = 'Boissons'; note = 'une sélection'; }
    if (/^Vins/.test(titre)) { titre = 'Vins'; note = 'une sélection'; }
    let plats: Plat[] = c.plats.map((p: any) => ({
      nom: norm(p.nom),
      // Les vins gardent leur légende (verre ou coupe, bouteille) : sans elle, deux prix sont illisibles.
      description: p.description ? norm(p.description).replace(/verre \/ (bouteille|75 cl)$/, (_: string, x: string) => (x === '75 cl' ? 'le verre · les 75 cl' : 'le verre · la bouteille')).replace(/coupe \/ bouteille$/, 'la coupe · la bouteille').replace(/; bouteille$/, '; la bouteille') : undefined,
      prix: norm(p.prix).replace(/prix du jour/, 'Prix du jour').replace(/ \/ /g, ' · '),
    }));
    // Le vin maison figure deux fois dans la source : gardé une seule fois, dans « Vins » (R15).
    if (titre === 'Boissons') plats = plats.filter((p) => !/^Vin maison/.test(p.nom));
    if (titre === 'Vins') plats = plats.map((p) => (/^Vin maison/.test(p.nom) ? { ...p, description: 'le verre · les 75 cl' } : p));
    const id = slug(titre);
    ids[id] = titre;
    return { id, titre: norm(titre), note, plats };
  })
  .filter((f: Famille) => saisonChoucroute || !/choucroutes/i.test(f.titre));
export const famille = (id: string) => familles.find((f) => f.id === id)!;
export const nbLignes = familles.reduce((s, f) => s + f.plats.length, 0);
export const trouve = (motif: RegExp) => familles.flatMap((f) => f.plats).find((p) => motif.test(p.nom))!;
