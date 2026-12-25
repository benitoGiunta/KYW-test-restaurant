// Socle consultants-gestion (passe défauts communs, 25/12/2026) : le site parle comme le cabinet.
// 1. La source d'un chiffre (cabinet.chiffres[].source) n'est jamais affichée : elle est retirée au chargement.
// 2. Les phrases de communiqué de references[].intervention (« a eu le plaisir », « est ravi », « est fier ») sont
//    réécrites au registre du cabinet, composées uniquement de l'intervention elle-même, de l'opération, du secteur et
//    de transactions[].role (aucun jalon, chiffre ni issue ajouté ; R-Medic n'a pas de résultat publié : aucune issue).
type Brut = Record<string, any>;

const REECRITES: Record<string, string> = {
  fidusud: 'Closing a conseillé la famille Legrain, cédante, dans la cession de Fidusud à Thomas Decamps.',
  synaco: 'Closing a conseillé Pascale Azzam, cédante, tout au long de la cession de Synaco.',
  'omega-group': 'Closing a accompagné les parties et conduit l’ensemble du processus de ce rachat par la direction.',
  'entreprises-denis': 'Closing a conseillé le cédant dans la cession des Entreprises Denis à Jérémy Monciaux.',
  'r-medic': 'Closing a accompagné le groupe de transport médical R-Medic dans l’ouverture de son capital à Stéphane Masson, qui s’associe aux actionnaires fondateurs, Stéphane Richter et Éric Romain.',
  'si-hbel-stassart': 'Closing a conseillé le Groupe SI-HBEL, acquéreur, dans l’acquisition de la société Travaux Publics JM Stassart SA, nouvelle étape dans le développement des deux entreprises.',
  houppe: 'Closing a accompagné la Brasserie Houppe dans l’ouverture de son capital.',
  solidfog: 'Closing a accompagné Yves Marée, actionnaire fondateur de Solidfog Technologies, dans son rapprochement avec l’entreprise française Devea Environnement, qui donne naissance à un acteur international de la biodécontamination.',
};

/** Repli pour une référence non listée : la formule de communiqué ramenée au fait. */
const auFait = (t: string): string => t
  .replace(/a eu le plaisir d[’']accompagner/g, 'a accompagné')
  .replace(/est (?:ravie?|fière?|heureux|heureuse) d[’']avoir accompagné/g, 'a accompagné')
  .replace(/ avec succès/g, '')
  .replace(/\s*!\s*$/, '.');

export function registreCabinet(d: Brut): Brut {
  const refs = Array.isArray(d.references)
    ? d.references.map((r: Brut) => (r && typeof r.intervention === 'string'
      ? { ...r, intervention: REECRITES[r.id] ?? auFait(r.intervention) }
      : r))
    : d.references;
  const cabinet = d.cabinet && Array.isArray(d.cabinet.chiffres)
    ? { ...d.cabinet, chiffres: d.cabinet.chiffres.map((c: Brut) => ({ ...c, source: null })) }
    : d.cabinet;
  return { ...d, references: refs, cabinet };
}
