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
// Chapôs sans « etc. » final (jury final 3) : l'énumération du dossier s'arrête au dernier terme cité.
const sansEtc = (v: string | null) => v && v.replace(/,\s*etc\.(\))?/g, (_m, p) => p ?? '').replace(/([^.?!])$/, '$1.');
export const expertises = ((x.expertises ?? []) as Expertise[]).map((ex) => ({ ...ex, resume: sansEtc(ex.resume) }));
export const consultants = (x.consultants ?? []) as Consultant[];
// Récits réduits à leur fait (revue de collection, section 2 ; jury final) : « a eu le plaisir d'accompagner »,
// « est ravi / fier d'avoir accompagné » deviennent « a accompagné ». Aucun fait ajouté ni retiré.
const aSonFait = (v: string | null) => v && v
  .replace(/a eu le plaisir d[’']accompagner (avec succès )?/g, 'a accompagné ')
  .replace(/est (ravi|fier|heureux) d[’']avoir accompagné (avec succès )?/g, 'a accompagné ')
  .replace(/a accompagné (.*?) et de mettre en œuvre/g, 'a accompagné $1 et mis en œuvre');
export const references = ((x.references ?? []) as Reference[]).map((r) => ({ ...r, contexte: aSonFait(r.contexte), intervention: aSonFait(r.intervention), resultat: aSonFait(r.resultat) }));
// Titres d'annonce sans « ! » final (jury final 3) : le registre aligne des faits.
export const transactions = ((x.transactions ?? []) as Transaction[]).map((t) => ({ ...t, titre: t.titre.replace(/\s*!\s*$/, '') }));
export const ressources = (x.ressources ?? []) as Ressource[];
export const premierEntretien = (x.honoraires?.premier_entretien?.cout ?? null) as string | null;

// L'opération d'une transaction qui correspond à une expertise (aucune autre expertise n'en a).
const OPERATION: Record<string, string> = { cession: 'cession', acquisition: 'acquisition', 'levee-de-fonds': 'levée de fonds' };
export const transactionsDe = (id: string) => (OPERATION[id] ? transactions.filter((t) => t.operation === OPERATION[id]) : []);
export const referencesDe = (id: string) => references.filter((r) => r.expertise === id);
export const expertise = (id: string | null) => expertises.find((ex) => ex.id === id) ?? null;
