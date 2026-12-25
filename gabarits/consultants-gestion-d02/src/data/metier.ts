// Socle consultants-gestion : vue typée des champs propres au métier (site.extras, déjà passés par fr()).
// Inconnu = null. Ne rien ajouter ici qui ne vienne de donnees.json.
import { site } from './site';
import { fr } from '../lib/fr';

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
// Révision finale 2 : les textes de dossier recopiés des communiqués (« Closing a eu le plaisir… », « est ravi »,
// résultat = portrait du repreneur) sont réduits au fait, sans rien ajouter qui ne soit dans donnees.json
// (rôle du cabinet : transactions[].role ; noms, secteurs et suites : la référence elle-même).
const AU_FAIT: Record<string, Partial<Pick<Reference, 'titre' | 'contexte' | 'intervention' | 'resultat'>>> = {
  fidusud: {
    contexte: 'Fondée en 1976 et détenue depuis deux générations par la famille Legrain, Fidusud est un acteur du recouvrement de créances ; elle a lancé dès 1980 le rachat de portefeuilles de créances en Belgique.',
    intervention: 'Conseil de la famille Legrain, cédante, jusqu’à la cession de Fidusud à Thomas Decamps.',
    resultat: 'Thomas Decamps, passé par la Banque Van Breda, prend la direction opérationnelle de Fidusud.',
  },
  synaco: { intervention: 'Conseil de Pascale Azzam, cédante, sur l’ensemble du processus de cession.' },
  'omega-group': {
    titre: 'Closing accompagne Omega Group dans son rachat par la direction',
    intervention: 'Conduite de l’ensemble du processus, aux côtés des deux parties, jusqu’à la transaction.',
    resultat: 'Petros Ioannou transmet Omega Group à Jérémy Busiau par un rachat par la direction (MBO) ; il l’accompagne dans les premières étapes.',
  },
  'entreprises-denis': {
    intervention: 'Conseil du cédant jusqu’à la cession des Entreprises Denis à Jérémy Monciaux.',
    resultat: 'Après près de vingt ans à la tête de la société, Fabrice Nibus passe la main à Jérémy Monciaux, qui en prend la direction opérationnelle.',
  },
  'r-medic': { intervention: 'Conseil du groupe dans l’ouverture de son capital à Stéphane Masson, qui s’associe aux fondateurs Stéphane Richter et Éric Romain.' },
  'si-hbel-stassart': {
    titre: 'JM Stassart rejoint le Groupe SI-HBEL',
    intervention: 'Conseil du Groupe SI-HBEL, acquéreur de Travaux Publics JM Stassart SA.',
    resultat: 'Deux spécialistes liégeois des travaux routiers se rapprochent : SI-HBEL élargit son offre, JM Stassart garde son savoir-faire.',
  },
  houppe: {
    intervention: 'Accompagnement de la brasserie pendant toute l’augmentation de capital.',
    resultat: 'Une dizaine d’investisseurs namurois entrent au capital, avec le soutien de Namur Invest.',
  },
  solidfog: {
    contexte: 'Basée à Ciney, Solidfog Technologies conçoit, assemble et déploie des solutions de bio-décontamination par voie aérienne au peroxyde d’hydrogène (H₂O₂), une niche technique.',
    intervention: 'Conseil d’Yves Marée, actionnaire fondateur, dans le rapprochement avec l’entreprise française Devea Environnement.',
    resultat: 'Solidfog rejoint Devea, spécialiste français de la DSVA (appareils Phileas®) : les deux sociétés réunissent leurs technologies et leurs clients.',
  },
  yvelec: {
    intervention: 'Accompagnement d’Yves Dauginet, fondateur en 1994, dans la transmission d’Yvelec.',
    resultat: 'Benoît Fabry et Jan Van der Beke reprennent l’entreprise ; Yves Dauginet reste impliqué pour transmettre son expertise et ses relations clients.',
  },
};
export const references = ((x.references ?? []) as Reference[]).map((r) => {
  const f = AU_FAIT[r.id];
  if (!f) return r;
  const o: Reference = { ...r };
  for (const [k, v] of Object.entries(f)) (o as any)[k] = fr(v as string);
  return o;
});
export const transactions = (x.transactions ?? []) as Transaction[];
export const ressources = (x.ressources ?? []) as Ressource[];
export const premierEntretien = (x.honoraires?.premier_entretien?.cout ?? null) as string | null;

// L'opération d'une transaction qui correspond à une expertise (aucune autre expertise n'en a).
const OPERATION: Record<string, string> = { cession: 'cession', acquisition: 'acquisition', 'levee-de-fonds': 'levée de fonds' };
export const transactionsDe = (id: string) => (OPERATION[id] ? transactions.filter((t) => t.operation === OPERATION[id]) : []);
export const referencesDe = (id: string) => references.filter((r) => r.expertise === id);
export const expertise = (id: string | null) => expertises.find((ex) => ex.id === id) ?? null;
// Nature affichée d'un dossier : l'opération du registre (même titre) si elle existe, sinon le nom de l'expertise.
// Une seule nature partout (tiroir, index, fiches, comptes) : Solidfog = rapprochement, Omega Group = rachat par la direction.
export const nature = (r: Reference): string | null => {
  const op = transactions.find((t) => t.titre === (TITRES_BRUTS.get(r.id) ?? r.titre))?.operation ?? null;
  const n = op ?? (r.expertise ? expertise(r.expertise)?.nom ?? null : null);
  return n ? n.charAt(0).toUpperCase() + n.slice(1) : null;
};
// Première phrase entière d'un texte (jamais coupée par « ... »).
export const premierePhrase = (t: string | null): string | null => (t ? (t.match(/^.+?[.!?](?=\s+[A-ZÀ-Ý]|$)/s)?.[0] ?? t).trim() : null);

// Rôle du cabinet dans un dossier (registre, même titre que la référence brute) : « conseil du cédant », ou null.
const TITRES_BRUTS = new Map(((x.references ?? []) as Reference[]).map((r) => [r.id, r.titre]));
export const role = (r: Reference): string | null => transactions.find((t) => t.titre === TITRES_BRUTS.get(r.id))?.role ?? null;
// Fiches sans dossier propre : les dossiers dont le déroulé du cabinet contient cette expertise (donnees.expertises[].deroule).
// Évaluation : « valorisation » (cession, acquisition), « évaluation » (levée de fonds) ; montage financier : « financement »
// (acquisition). Reporting et transmission familiale : aucun dossier au dossier client (demandé au client).
const LIES: Record<string, { expertises: string[]; ids?: string[]; pourquoi: string }> = {
  'transmission-familiale': { expertises: [], ids: ['yvelec', 'entreprises-denis'], pourquoi: 'Aucun dossier publié ne porte sur une transmission dans la famille. Préparer le successeur et organiser le retrait du dirigeant se sont posés dans deux cessions du tiroir :' },
  reporting: { expertises: [], ids: ['r-medic', 'houppe'], pourquoi: 'Aucun dossier publié ne porte sur un reporting seul. Les deux levées de fonds du registre ont fait entrer des investisseurs au capital :' },
  evaluation: { expertises: ['cession', 'acquisition', 'levee-de-fonds'], pourquoi: 'La valorisation fait partie de la préparation de chaque cession et de chaque acquisition, l’évaluation de celle d’une levée de fonds. Trois dossiers où elle a servi :' },
  'montage-financier': { expertises: ['acquisition'], pourquoi: 'Le financement fait partie de la mise en œuvre d’une acquisition. Le dossier où il a servi :' },
};
export const dossiersLies = (id: string): { pourquoi: string; refs: Reference[] } | null => {
  const l = LIES[id];
  if (!l) return null;
  const refs = (l.ids ?? []).map((i) => references.find((r) => r.id === i)).concat(l.expertises.map((e) => references.find((r) => r.expertise === e && role(r)) ?? references.find((r) => r.expertise === e))).filter(Boolean) as Reference[];
  return { pourquoi: fr(l.pourquoi), refs };
};
