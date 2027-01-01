// Toutes les données viennent de data/restaurants/pepite/donnees.json.
// Ici, on ne fait que nettoyer les champs (notes internes retirées) : aucun fait ajouté.
import d from '../../../data/restaurants/pepite/donnees.json';

export const nom = 'Pépite';
export const nomComplet = d.nom; // « Pépite, cave à manger »
export const baseline = d.baseline; // « Cave à manger »
export const adresse = d.adresse;
export const adresseTexte = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const tel = d.telephone.replace('/', ' '); // 0476 620182
export const telHref = 'tel:+32' + d.telephone.replace(/\D/g, '').replace(/^0/, '');
export const smsHref = 'sms:+32' + d.telephone.replace(/\D/g, '').replace(/^0/, '');
export const reservationUrl = d.reservation.url;
export const reseaux = { instagram: d.reseaux.instagram, facebook: d.reseaux.facebook };
export const siteActuel = d.site_actuel;
export const carteMaps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Pépite ${d.adresse.rue} ${d.adresse.numero} ${d.adresse.cp} ${d.adresse.commune}`)}`;

// Horaires : jours qui diffèrent, donc un tableau (page infos seulement, R15).
const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const maj = (s) => s.charAt(0).toUpperCase() + s.slice(1);
export const horaires = jours.map((j) => {
  const v = d.horaires[j];
  if (v === 'fermé') return { jour: maj(j), ferme: true };
  const part = Object.fromEntries(v.split(' ; ').map((s) => {
    const m = s.match(/^(boutique|cave à manger) dès (.+)$/);
    return m ? [m[1], m[2].replace(/(\d+)h(\d\d)/, (_, h, mm) => (mm === '00' ? `${h} h` : `${h} h ${mm}`))] : ['note', s];
  }));
  return { jour: maj(j), ferme: false, boutique: part['boutique'], cave: part['cave à manger'], note: part.note ? maj(part.note) : null };
});
export const horairesLigne = 'Jeudi, vendredi et samedi : cave à manger dès 19\u00a0h\u00a0; boutique dès 16\u00a0h (jeudi, vendredi), dès 10\u00a0h\u00a030 le samedi.';
export const horairesNote = horaires.find((h) => h.note)?.note; // samedi midi et privatisation sur demande

// Menus (deux derniers menus affichés par la maison). Leurs dates sont passées à la date du build :
// ils sont présentés comme des exemples de menus de la semaine (R14), jamais comme « ce soir ».
const nettoieCategorie = (c) => c.replace(/\s*\(.*\)\s*$/, '');
const dateCategorie = (c) => (c.match(/\((.*)\)/) || [])[1]?.replace('jeu.', 'du jeudi').replace('sam.', 'samedi') || null;
export const menus = d.carte.map((c, i) => ({
  titre: nettoieCategorie(c.categorie),
  date: dateCategorie(c.categorie),
  prix: d.menus[i]?.prix ?? null,
  plats: c.plats.map((p) => ({ nom: p.nom, description: p.description === 'Supplément' ? null : p.description, prix: p.prix, supplement: p.description === 'Supplément' })),
}));
export const menuNoteService = 'Entrées à partager, plat et dessert individuels.';
export const menuNoteAssiette = 'Dégustable tel quel ou à l\u2019assiette.';
export const vinAuVerre = 'de\u00a05,50\u00a0€ à\u00a012,50\u00a0€';

export const avis = d.extraits_avis.map((a) => ({
  texte: a.texte,
  auteur: a.source.replace(/^Mapstr,\s*/, ''),
  plateforme: 'Mapstr',
  annee: a.date.slice(0, 4),
}));

// Histoire : faits sûrs (presse datée) seulement.
export const fondatrice = d.equipe[0].nom; // Catherine Mathieu
export const frise = [
  { annee: '2017', titre: 'Ouverture', texte: 'Catherine Mathieu ouvre Pépite dans les murs de son ancien restaurant, Cuisinémoi.', media: 'Le Vif, juillet 2017' },
  { annee: '2018', titre: 'Prix POP of the year', texte: 'Gault&Millau distingue Catherine Mathieu.', media: 'Juliette & Victor, janvier 2018' },
  { annee: '2022', titre: 'Les soirs aux bougies', texte: 'Trois soirs par mois, un menu 100 % sans gaz ni électricité, à la bougie.', media: 'Le Vif, novembre 2022' },
];
const moisFr = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
export const presse = d.presse.filter((p) => p.date).map((p) => {
  const [a, m] = p.date.split('-');
  const mois = m && /^\d\d$/.test(m) ? moisFr[+m - 1] : m === '01/02' ? 'janvier-février' : '';
  return { media: p.media, titre: p.titre.replace(/\s*\(Catherine Mathieu\)/, ''), date: `${mois} ${a}`.trim() };
});
export const citationPatronne = ['avec toute ma sensibilité', 'la joie de vivre circule'];

// Cave et boutique.
export const cave = {
  vins: 'Des vins d\u2019auteurs, élaborés dans le respect du vivant.',
  colis: ['Chou', 'Chouchou', 'Chou Chéri'],
  gin: { nom: 'Djîn', auteur: 'Sang Hoon Degeimbre', prix: '45 €', contenance: '500 ml' },
};
// Le 3e élément (« partage et convivialité ») n'a pas de contenu propre : non affiché.
export const valeurs = d.valeurs.slice(0, 2).map((v) => v.replace(/\s*\(.*\)$/, ''));
