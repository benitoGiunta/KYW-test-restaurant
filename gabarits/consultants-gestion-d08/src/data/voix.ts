// Voix du gabarit d08 (franc, sans détour). Aucun fait ajouté : tout se rattache à donnees.json ou à exemples.json
// (texte générique du métier). Toutes les chaînes passent par fr().
import { fr } from '../lib/fr';

/** Ce que dit la phrase quand un besoin est choisi (la valeur envoyée reste le nom de l'expertise). */
export const VERBES: Record<string, string> = {
  'cession': 'céder mon entreprise',
  'acquisition': 'acheter une entreprise',
  'transmission-familiale': 'transmettre à ma famille',
  'levee-de-fonds': 'lever des fonds',
  'conseil-financier-strategique': 'épauler ma direction financière',
  'evaluation': 'valoriser mon entreprise',
  'montage-financier': 'modéliser mon projet',
  'reporting': 'mettre en place un reporting',
};
export const AUTRE = fr('parler d’un autre sujet');

export const TAILLES: Record<string, string> = {
  'Indépendant seul': 'où je travaille seul',
  '2 à 9 personnes': 'une équipe de 2 à 9 personnes',
  '10 à 49 personnes': 'une entreprise de 10 à 49 personnes',
  '50 à 249 personnes': 'une entreprise de 50 à 249 personnes',
  '250 personnes et plus': 'une entreprise de 250 personnes et plus',
};

/** Un cas en une phrase : client, secteur, opération (faits de references[]). */
export const CAS: Record<string, string> = Object.fromEntries(Object.entries({
  'fidusud': 'Fidusud, recouvrement de créances : la famille Legrain cède sa société à Thomas Decamps.',
  'yvelec': 'Yvelec, installations électriques : Benoît Fabry et Jan Van der Beke reprennent l’entreprise.',
  'synaco': 'Synaco, arômes pour l’agroalimentaire : Pascale Azzam passe la main à un duo de repreneurs.',
  'omega-group': 'Omega Group, chauffage et ventilation : Jérémy Busiau rachète l’entreprise en MBO.',
  'entreprises-denis': 'Entreprises Denis, rénovation de bâtiments : Jérémy Monciaux reprend la direction.',
  'r-medic': 'R-Medic, transport médical : le capital s’ouvre à Stéphane Masson.',
  'si-hbel-stassart': 'Groupe SI-HBEL, travaux routiers : acquisition de Travaux Publics JM Stassart.',
  'houppe': 'Brasserie Houppe : une augmentation de capital avec une dizaine d’investisseurs namurois.',
  'solidfog': 'Solidfog Technologies, bio-décontamination : rapprochement avec Devea Environnement.',
}).map(([k, v]) => [k, fr(v)]));

/** Une date relative (« depuis près de 40 ans ») vieillit : elle disparaît, l'année de fondation reste. */
export const sansAge = (t: string) => t
  .replace(/Acteur de référence du recouvrement de créances depuis près de cinquante ans, Fidusud/u, 'Acteur de référence du recouvrement de créances, Fidusud')
  .replace(/^Active depuis plus de dix ans, l([’'])entreprise est spécialisée/u, 'L$1entreprise est spécialisée')
  .replace(/^Active depuis près de 40\s?ans, /u, '')
  .replace(/^Active depuis plus de 30\s?ans, /u, '');

/** Texte d'exemples.json réécrit dans la voix du gabarit, par fiche. */
export const QUESTIONS: Record<string, { q: string; r: string }> = Object.fromEntries(Object.entries({
  'cession': { q: 'Quand s’y prendre ?', r: 'Tôt. La place du dirigeant, l’organisation et la lisibilité des comptes pèsent sur l’intérêt d’un repreneur, et chacune peut se travailler tant que la vente n’est pas lancée.' },
  'acquisition': { q: 'Par où commencer une reprise ?', r: 'Par le portrait de la cible : secteur, taille, région et rôle que vous voulez y tenir. Les entreprises qui y répondent sont ensuite identifiées puis analysées, avant toute offre.' },
  'transmission-familiale': { q: 'Qu’est-ce qui se joue avec un enfant repreneur ?', r: 'L’entreprise, le patrimoine et la famille à la fois. Il faut préparer le successeur, organiser le retrait du cédant et choisir un montage : vente, donation ou les deux.' },
  'evaluation': { q: 'Que vaut mon entreprise ?', r: 'Aucune formule ne répond seule. Rentabilité, perspectives, actifs et intérêt de l’acquéreur se croisent pour donner une fourchette argumentée, base de la négociation.' },
}).map(([k, v]) => [k, { q: fr(v.q), r: fr(v.r) }]));

/** Les étapes de la méthode (titres du dossier) éclairées par exemples.json, usage « methode ». */
export const ETAPES: (string | null)[] = [
  null,
  fr('Vous clarifiez ce que vous voulez : céder tout ou partie, à qui, à quel moment, et ce que vous attendez pour vous et pour l’entreprise. Le reste du projet suit ce cap.'),
  fr('On rassemble ce qu’un acquéreur ou un investisseur voudra lire : analyse, valorisation, documents de présentation. Un dossier prêt évite les surprises à la table.'),
  fr('Contacts, échanges, négociations et conventions. Un seul chef d’orchestre pour les avocats, les comptables et les banques, qui avancent au même pas.'),
  null,
];
