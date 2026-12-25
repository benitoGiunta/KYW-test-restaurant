// Socle consultants-gestion : vue typée des champs propres au métier (site.extras, déjà passés par fr()).
// Inconnu = null. Ne rien ajouter ici qui ne vienne de donnees.json.
import { site } from './site';

export interface Expertise { id: string; nom: string; segment: string | null; resume: string | null; problemes: string[] | null; deroule: string[] | null }
export interface Consultant { id: string; nom: string; role: string | null; parcours: string | null; secteurs: string[] | null; certifications: string[] | null; photo: string | null; linkedin: string | null; email: string | null; telephone: string | null }
export interface Reference { id: string; titre: string; client: string; secteur: string | null; annee: number | null; expertise: string | null; contexte: string | null; intervention: string | null; resultat: string | null }
export interface Transaction { titre: string; operation: string; secteur: string | null; annee: number | null; role: string | null }
export interface Ressource { titre: string; type: string | null; date: string | null; resume: string | null }
export interface Cabinet {
  forme: string | null; bce: string | null; fondation: number | null;
  presentation: { titre: string | null; texte: string | null } | null;
  approche: string[] | null; atouts: string[] | null; atouts_intro: string | null;
  bureaux: { nom: string; rue: string; localite: string; telephone: string | null }[] | null;
  affiliations: string[] | null; partenaires: string[] | null;
  chiffres: { valeur: string; libelle: string; source: string | null }[] | null;
  familles_services: { titre: string; texte: string | null; expertises: string[] }[] | null;
  equipe_intro: { titre: string | null; texte: string | null } | null;
  contact_invitation: { titre: string | null; phrase: string | null; texte: string | null } | null;
  inscription_acquereur: { titre: string | null; texte: string | null; lien: string | null } | null;
  labellisation_cheques: { preuve: string | null; porte_sur: string | null } | null;
}

const x = site.extras as Record<string, any>;
export const cabinet = x.cabinet as Cabinet;
export const expertises = (x.expertises ?? []) as Expertise[];
export const consultants = (x.consultants ?? []) as Consultant[];
// Année : quand toutes les opérations portent la même année, c'est celle de la collecte (un cabinet fondé en 2009 n'a pas
// conclu ses 28 opérations la même année) : l'année est retirée partout plutôt qu'affichée fausse (jury p1, F0).
const brutesR = (x.references ?? []) as Reference[];
const brutesT = (x.transactions ?? []) as Transaction[];
const annees = new Set([...brutesR, ...brutesT].map((o) => o.annee).filter((n) => n != null));
const anneeFiable = annees.size > 1;
// Phrases de communiqué ramenées au fait (« a eu le plaisir d'accompagner » → « a accompagné ») ; rien n'est ajouté.
const sobre = (t: string | null) =>
  t ? t.replace(/(a eu le plaisir|est ravi|est fier|est heureux)\s+d[’']\s*(?:avoir\s+)?accompagn(?:er|é)/g, 'a accompagné').replace(/\s+avec succès/g, '').replace(/(a accompagné [^.]*?) et de mettre/, '$1 et mis') : t;
export const references = brutesR.map((r) => ({ ...r, annee: anneeFiable ? r.annee : null, intervention: sobre(r.intervention) }));
export const transactions = brutesT.map((t) => ({ ...t, annee: anneeFiable ? t.annee : null }));
export const ressources = (x.ressources ?? []) as Ressource[];
export const premierEntretien = (x.honoraires?.premier_entretien?.cout ?? null) as string | null;

// L'opération d'une transaction qui correspond à une expertise (aucune autre expertise n'en a).
const OPERATION: Record<string, string> = { cession: 'cession', acquisition: 'acquisition', 'levee-de-fonds': 'levée de fonds' };
export const transactionsDe = (id: string) => (OPERATION[id] ? transactions.filter((t) => t.operation === OPERATION[id]) : []);
export const referencesDe = (id: string) => references.filter((r) => r.expertise === id);
export const expertise = (id: string | null) => expertises.find((ex) => ex.id === id) ?? null;

// Première phrase d'un texte publié (cases de cas : la situation et l'issue en une ligne chacune).
export const phrase1 = (t: string | null) => (t ? (t.match(/^.+?[.!?](?=\s+[A-ZÀ-ÖØ-Þ«]|\s*$)/s)?.[0] ?? t) : null);

// Revue de collection (d06, F1) : l'issue d'un dossier en titre, 15 à 20 mots, resserrée à partir de `resultat` (et de
// `intervention` pour Synaco) sans rien ajouter. `resultat` null (R-Medic) : pas d'issue, la carte titre l'opération.
const ISSUES: Record<string, string> = {
  fidusud: 'Thomas Decamps, venu de la Banque Van Breda, prend la direction opérationnelle de Fidusud pour poursuivre sa croissance.',
  yvelec: 'Benoît Fabry et Jan Van der Beke reprennent Yvelec ; Yves Dauginet reste impliqué pour transmettre son expertise.',
  synaco: 'Synaco passe au duo Geoffroy Dieu et Raphaël Mirgaux, au terme d’une cession suivie de bout en bout.',
  'omega-group': 'Petros Ioannou transmet Omega Group à Jérémy Busiau par un Management Buy-Out, et l’accompagne dans les premières étapes.',
  'entreprises-denis': 'Après près de deux décennies à la tête de Denis, Fabrice Nibus passe la main à Jérémy Monciaux.',
  'si-hbel-stassart': 'Le Groupe SI-HBEL reprend JM Stassart SA : deux spécialistes liégeois des travaux routiers réunis, une offre élargie.',
  houppe: 'Au-delà des fonds apportés, la brasserie mise sur l’expertise de chacun pour soutenir son développement.',
  solidfog: 'Solidfog rejoint Devea, spécialiste français de la DSVA, pour proposer une offre complète et accélérer à l’international.',
};
export const issue = (r: { id: string; resultat: string | null }) => {
  if (!r.resultat) return null;
  if (ISSUES[r.id]) return ISSUES[r.id];
  const p = phrase1(r.resultat)!;
  return p.split(/\s+/).length <= 24 ? p : null;
};
