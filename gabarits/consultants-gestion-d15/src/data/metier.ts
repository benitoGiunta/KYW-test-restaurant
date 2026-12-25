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
// Révision 2 : les textes des cas sont écrits en communiqué (« Closing a eu le plaisir », « est ravi… ! ») ; on
// garde les faits et on retire la formule (mêmes noms, mêmes opérations, rien d'ajouté).
const sobre = <T extends string | null | undefined>(t: T): T => (t ? t
  .replace(/Closing a eu le plaisir d[’']accompagner les parties et de mettre en œuvre/g, 'Closing a accompagné les parties et mis en œuvre')
  .replace(/Closing (?:a eu le plaisir d[’']accompagner|est ravie? d[’']avoir accompagné)/g, 'Closing a accompagné')
  .replace(/ avec succès/g, '')
  .replace(/\s*!\s*$/, '')
  .replace(/\s*!\s+/g, '. ') : t) as T;
export const references = ((x.references ?? []) as Reference[]).map((r) => ({ ...r, titre: sobre(r.titre), contexte: sobre(r.contexte), intervention: sobre(r.intervention), resultat: sobre(r.resultat) }));
export const transactions = ((x.transactions ?? []) as Transaction[]).map((t) => ({ ...t, titre: sobre(t.titre) }));
export const ressources = (x.ressources ?? []) as Ressource[];
export const premierEntretien = (x.honoraires?.premier_entretien?.cout ?? null) as string | null;

// L'opération d'une transaction qui correspond à une expertise (aucune autre expertise n'en a).
const OPERATION: Record<string, string> = { cession: 'cession', acquisition: 'acquisition', 'levee-de-fonds': 'levée de fonds' };
export const transactionsDe = (id: string) => (OPERATION[id] ? transactions.filter((t) => t.operation === OPERATION[id]) : []);
export const referencesDe = (id: string) => references.filter((r) => r.expertise === id);
export const expertise = (id: string | null) => expertises.find((ex) => ex.id === id) ?? null;
