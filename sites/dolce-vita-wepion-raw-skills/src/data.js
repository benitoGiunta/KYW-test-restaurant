// Toutes les données viennent de data/restaurants/dolce-vita-wepion/donnees.json, normalisées ici (casse, fr-BE).
import d from '../../../data/restaurants/dolce-vita-wepion/donnees.json';

export const nom = d.nom;
export const devise = 'Se è Dolce, la vita è più bella.';
export const accroche = "À Wépion, l'Italie prend son temps.";
export const adresse = { ...d.adresse, commune: 'Wépion', ligne: `${d.adresse.rue} ${d.adresse.numero}`, ville: `${d.adresse.cp} Wépion (Namur)` };
export const geo = d.geo;
export const tel = '081 85 54 20';
export const telMobile = '0471 06 00 02';
export const telHref = 'tel:+3281855420';
export const telMobileHref = 'tel:+32471060002';
export const email = d.email;
export const reseaux = { facebook: d.reseaux.facebook, instagram: d.reseaux.instagram };
export const equipe = d.equipe;
export const avis = {
  google: { note: '4,3' },
  tripadvisor: { note: '4,2', nombre: d.avis.tripadvisor.nombre },
  extraits: d.extraits_avis.map((a) => ({ texte: a.texte, auteur: a.source.split(',')[1].replace(/\(.*\)/, '').trim() })),
};

const h = (s) => s.replace(/(\d{2}):(\d{2})/g, (_, a, b) => `${+a}\u00a0h${b === '00' ? '' : '\u00a0' + b}`).replace(/-/g, ' à ').replace(', ', ' et ');
const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
export const horaires = jours.map((j) => {
  const v = d.horaires[j];
  const ferme = /fermé/i.test(v);
  const services = ferme ? [] : v.split(',').map((s) => s.trim());
  return { jour: j, ferme, midi: services.find((s) => s.startsWith('12')) ? h(services.find((s) => s.startsWith('12'))) : null, soir: services.find((s) => s.startsWith('18')) ? h(services.find((s) => s.startsWith('18'))) : null };
});
export const horairesLigne = 'Lun., jeu., ven., dim.\u00a0: 12\u00a0h à 14\u00a0h et 18\u00a0h à 22\u00a0h · mer., sam.\u00a0: 18\u00a0h à 22\u00a0h · fermé le mardi';

// Mentions du site actuel (pages carte, infos, la-dolce-vita), absentes de donnees.json.
export const emporter = 'Plats et pizzas à emporter, livraison gratuite à partir de 2 plats, entre 18\u00a0h et 22\u00a0h.';
export const fidelite = 'Carte de fidélité disponible sur demande.';
export const allergenes = "Nous ne pouvons garantir l'absence de tout allergène dans nos préparations. Merci de vous informer lors de votre commande.";
const supplPizzas = 'Suppléments au choix 1\u00a0€ · suppléments spéciaux 3\u00a0€ · burrata 4\u00a0€';
const accompagnement = 'Accompagnement au choix\u00a0: pasta fresca, frites ou croquettes (suppl. 3\u00a0€) · sauce au choix\u00a0: poivre vert, archiduc, béarnaise ou gorgonzola 3,5\u00a0€';
export const notesFamille = { pizze: supplPizzas, 'le-preferite': supplPizzas, secondi: accompagnement };

// Carte : descriptions parasites du relevé (« À table », « Les pizzas ») et intertitres du site client retirés ; prix au format fr-BE.
const parasites = /^(À table|Les pizzas|Le plaisir d'abord|Meilleures qu'en vacances)$/;
const prix = (p) => p.replace(/\s*\/\s*/g, ' ou ').replace(/(\d),(\d)/g, '$1,$2').replace(/\s*€/, ' €');
const ids = { 'Suggestions (ardoise du moment)': 'ardoise' };
const titres = { 'Suggestions (ardoise du moment)': "L'ardoise du moment" };
const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const carte = d.carte.map((c) => ({
  id: ids[c.categorie] || slug(c.categorie),
  titre: titres[c.categorie] || c.categorie,
  plats: c.plats.map((p) => ({
    nom: p.nom.replace(/’/g, "'"),
    description: p.description && !parasites.test(p.description) ? p.description.replace(/’/g, "'") : null,
    prix: prix(p.prix),
    tags: p.tags.map((t) => slug(t)),
  })),
}));
export const nbLignes = carte.reduce((n, c) => n + c.plats.length, 0);
export const trouve = (n) => carte.flatMap((c) => c.plats).find((p) => p.nom === n);
export const faitMaison = ['Mousse au chocolat', 'Crème brûlée', 'Nougat glacé', 'Tiramisu della casa'];
