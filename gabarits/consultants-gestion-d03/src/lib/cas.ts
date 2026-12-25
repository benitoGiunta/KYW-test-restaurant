// Études de cas : l'opération (qui cède à qui) et son type, écrits à partir des seuls textes publiés du cas ;
// le rôle publié (registre) et l'intervention réduite à son fait. Aucun jalon, difficulté ni chiffre ajouté.
import { cabinet, transactions } from '../data/metier';

export const CAS: Record<string, { operation: string; type: string }> = {
  fidusud: { operation: 'La famille Legrain cède Fidusud à Thomas Decamps', type: 'Cession' },
  yvelec: { operation: 'Yvelec, fondée par Yves Dauginet, reprise par Benoît Fabry et Jan Van der Beke', type: 'Transmission' },
  synaco: { operation: 'Pascale Azzam cède Synaco à Geoffroy Dieu et Raphaël Mirgaux', type: 'Cession' },
  'omega-group': { operation: 'Petros Ioannou transmet Omega Group à Jérémy Busiau', type: 'MBO' },
  'entreprises-denis': { operation: 'Les Entreprises Denis cédées à Jérémy Monciaux', type: 'Cession' },
  'r-medic': { operation: 'R-Medic ouvre son capital à Stéphane Masson', type: 'Ouverture du capital' },
  'si-hbel-stassart': { operation: 'Le Groupe SI-HBEL acquiert JM Stassart SA', type: 'Acquisition' },
  houppe: { operation: 'La Brasserie Houppe ouvre son capital à une dizaine d’investisseurs namurois', type: 'Ouverture du capital' },
  solidfog: { operation: 'Solidfog Technologies se rapproche de Devea Environnement', type: 'Rapprochement' },
};

const norm = (t: string) => t.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();
/** Rôle publié dans le registre (transactions[].role), rapproché par égalité du titre de l'annonce. */
export const roleDe = (titre: string) => transactions.find((t) => norm(t.titre) === norm(titre))?.role ?? null;

/** L'intervention réduite à son fait : « a eu le plaisir / est ravi / est fier d'accompagner » → « a accompagné ». */
export const fait = (t: string | null) => t ? t
  .replace(/^Closing (?:a eu le plaisir d[’']accompagner|est (?:ravi|fier) d[’']avoir accompagné|a accompagné)(?: avec succès)?/, 'Closing a accompagné')
  .replace(/ et de mettre en œuvre /, ' et mis en œuvre ')
  .replace(/\b(?:Monsieur|Messieurs) /g, '')
  .replace(/,\s*Stéphane Richter/, ' Stéphane Richter')
  .replace(/\s*!$/, '.') : null;

export const premiere = (t: string | null) => (t ? (t.match(/^[\s\S]*?[.!?](?=\s|$)/)?.[0] ?? t) : null);

/** Chiffre FUSACQ : valeur, libellé court, classement daté et précision (le chiffre est de 2025, jamais la liste 2026). */
export const chiffre = (() => {
  const c = cabinet.chiffres?.[0];
  if (!c) return null;
  const [court, ...reste] = c.libelle.split(/,\s+(?=classement)/i);
  const detail = reste.join(', ');
  const classement = detail.replace(/\s*\(.*$/, '').replace(/^classement/i, 'Classement').trim() || null;
  const precision = detail.match(/\(([^)]*)\)/)?.[1] ?? null;
  return { valeur: c.valeur, court, classement, precision };
})();

const NOMBRES = ['', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf'];
const MOTS: Record<string, [string, string, boolean]> = {
  Cession: ['cession', 'cessions', false], Transmission: ['transmission', 'transmissions', false],
  MBO: ['rachat par la direction (MBO)', 'rachats par la direction', true], Acquisition: ['acquisition', 'acquisitions', false],
  'Ouverture du capital': ['ouverture de capital', 'ouvertures de capital', false], Rapprochement: ['rapprochement', 'rapprochements', true],
};
/** « trois cessions, une transmission… » à partir des types des cas. */
export const enumererTypes = (ids: string[]) => {
  const compte = new Map<string, number>();
  ids.forEach((id) => { const t = CAS[id]?.type; if (t) compte.set(t, (compte.get(t) ?? 0) + 1); });
  const parts = [...compte].map(([t, k]) => {
    const m = MOTS[t]; if (!m) return null;
    return k === 1 ? `${m[2] ? 'un' : 'une'} ${m[0]}` : `${NOMBRES[k] ?? k} ${m[1]}`;
  }).filter(Boolean) as string[];
  return parts.length > 1 ? `${parts.slice(0, -1).join(', ')} et ${parts.at(-1)}` : parts[0] ?? '';
};
