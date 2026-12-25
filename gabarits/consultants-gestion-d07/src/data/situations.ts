// d07 : les quatre situations (bandes de couleur) et le champ « besoin » présenté en bandes.
import { parcours } from './site';
import type { Champ } from './types';
import { expertises, expertise, type Expertise } from './metier';

export const SITUATIONS = ['cession', 'acquisition', 'transmission-familiale', 'levee-de-fonds'];
const COULEURS: Record<string, string> = {
  cession: 'cession',
  acquisition: 'acquisition',
  'transmission-familiale': 'familiale',
  'levee-de-fonds': 'levee',
};
export const couleur = (id: string | null) => (id && COULEURS[id]) || 'encre';
export const situations = SITUATIONS.map((id) => expertise(id)).filter(Boolean) as Expertise[];
export const conseil = expertises.filter((x) => !SITUATIONS.includes(x.id));
/** La question d'une expertise, mot pour mot (problemes puis resume). */
export const question = (x: Expertise) => x.problemes?.[0] ?? x.resume ?? x.nom;
/** « Préparation : a, b, c » → temps + liste (découpage à la virgule, sans réécrire les éléments). */
export const temps = (ligne: string) => {
  const [t, ...reste] = ligne.split(/\s*:\s*/);
  const items = reste.join(' ').split(/,\s*/).filter(Boolean).map((s) => s.charAt(0).toUpperCase() + s.slice(1));
  return { titre: t, items };
};

/** Champs d'un parcours, « besoin » en tête et présenté en boutons radio (les quatre premiers en bandes). */
export const champsBandes = (code: 'V1' | 'V2'): Champ[] => {
  const champs = parcours(code)?.formulaire ?? [];
  const besoin = champs.find((c) => c.nom === 'besoin');
  if (!besoin) return champs;
  // Même ordre sur tous les formulaires : situation, identité, société, projet, message en dernier.
  const ORDRE = ['nom', 'email', 'telephone', 'fonction', 'societe', 'taille', 'echeance', 'aide_publique', 'message'];
  const rang = (c: Champ) => { const i = ORDRE.indexOf(c.nom); return i < 0 ? ORDRE.length - 1.5 : i; };
  const reste = champs.filter((c) => c !== besoin).map((c, i) => ({ c, i })).sort((a, b) => rang(a.c) - rang(b.c) || a.i - b.i).map((x) => x.c);
  return [{ ...besoin, libelle: 'Votre situation', type: 'radio' }, ...reste];
};

/** La phrase du résultat qui dit qui a repris quoi (mot pour mot), sinon le titre du cas. */
export const issue = (r: { resultat: string | null; titre: string }) => {
  const phrases = (r.resultat ?? '').split(/(?<=[.!?])\s+/);
  return phrases.find((p) => /repris|reprise|transmet|rejoint|passe la main|cédée?|rapprochement/i.test(p)) ?? r.titre;
};

/** Chiffre du cabinet : le libellé complet, coupé avant « classement » pour citer la source en légende. */
export const chiffresSources = (cs: { valeur: string; libelle: string }[] | null | undefined) => (cs ?? []).map((c) => {
  const [t, ...src] = c.libelle.split(/,\s*(?=classement)/);
  // « classement FUSACQ 2025 (top 20 des banques d'affaires en volume de transactions) » : le nom daté va dans le
  // libellé, ce que mesure le classement en légende (le registre des fiches, lui, compte les opérations de 2026).
  const m = src.join(', ').match(/^classement\s+(.+?\d{4})\s*\((top \d+)[^)]*\)/i);
  if (m) return { texte: `${c.valeur} ${t}`, valeur: c.valeur, libelle: `${t} (classement ${m[1]})`, source: `Classement ${m[1]}, ${m[2]}` };
  return { texte: `${c.valeur} ${t}`, valeur: c.valeur, libelle: t, source: src.length ? 'Source : ' + src.join(', ').replace(/^classement/, 'Classement') : null };
});

/** Formule de communiqué (« a eu le plaisir d’accompagner », « est ravi / fier d’avoir accompagné ») réduite à son fait. */
export const fait = (t: string | null) => t && t
  .replace(/a eu le plaisir d[’']accompagner/g, 'a accompagné')
  .replace(/est (?:ravi|fier|fière|heureux) d[’']avoir accompagné/g, 'a accompagné')
  .replace(/ et de mettre en œuvre /g, ' et mis en œuvre ')
  .replace(/\s+avec succès/g, '')
  .replace(/\s*!\s*$/, '.');

/** Qui cède, qui reprend : relevé à la main dans le contexte, l'intervention et le résultat de chaque cas (rien d'ajouté). */
export const PARTIES: Record<string, [string, string][]> = {
  fidusud: [['Cède', 'La famille Legrain'], ['Reprend', 'Thomas Decamps']],
  yvelec: [['Fondée par', 'Yves Dauginet, qui reste impliqué'], ['Reprennent', 'Benoît Fabry et Jan Van der Beke']],
  synaco: [['Cède', 'Pascale Azzam'], ['Reprennent', 'Geoffroy Dieu et Raphaël Mirgaux']],
  'omega-group': [['Cède', 'Petros Ioannou'], ['Reprend', 'Jérémy Busiau, par management buy-out']],
  'entreprises-denis': [['Cède', 'Fabrice Nibus'], ['Reprend', 'Jérémy Monciaux']],
  solidfog: [['Fondateur', 'Yves Marée'], ['Rejoint', 'Devea Environnement (France)']],
  'si-hbel-stassart': [['Acquiert', 'Le Groupe SI-HBEL'], ['Rejoint le groupe', 'Travaux Publics JM Stassart']],
  'r-medic': [['Fondateurs', 'Stéphane Richter et Éric Romain'], ['Entre au capital', 'Stéphane Masson']],
  houppe: [['Ouvre son capital', 'La Brasserie Houppe'], ['Entrent au capital', 'Une dizaine d’investisseurs namurois, avec Namur Invest']],
};

/** Une phrase autonome par cas (qui, quoi, suite), réécrite à partir du contexte, de l'intervention et du résultat
 *  publiés, sans rien y ajouter. La difficulté du dossier et le geste précis du cabinet ne sont pas publiés
 *  (client/a-demander-au-client.md) : les rubriques du dossier disent donc « l'entreprise, l'opération, la suite ». */
export const RESUMES: Record<string, string> = {
  fidusud: 'La famille Legrain cède Fidusud, recouvrement de créances, à Thomas Decamps, qui en prend la direction opérationnelle.',
  yvelec: 'Benoît Fabry et Jan Van der Beke reprennent Yvelec ; le fondateur, Yves Dauginet, reste impliqué pour transmettre son expertise.',
  synaco: 'Pascale Azzam cède Synaco, arômes pour l’agroalimentaire, au duo Geoffroy Dieu et Raphaël Mirgaux.',
  'omega-group': 'Petros Ioannou transmet Omega Group à Jérémy Busiau par management buy-out et l’accompagne dans les premières étapes.',
  'entreprises-denis': 'Fabrice Nibus passe la main des Entreprises Denis à Jérémy Monciaux, qui en prend la direction opérationnelle.',
  solidfog: 'Yves Marée rapproche Solidfog Technologies, à Ciney, du français Devea : les deux sociétés réunissent leurs clients et visent l’international.',
  'si-hbel-stassart': 'Le Groupe SI-HBEL acquiert Travaux Publics JM Stassart, poseur de glissières de sécurité, et élargit son offre de travaux routiers.',
  'r-medic': 'Stéphane Masson entre au capital de R-Medic, transport médical, aux côtés des fondateurs Stéphane Richter et Éric Romain.',
  houppe: 'La Brasserie Houppe ouvre son capital à une dizaine d’investisseurs namurois, avec Namur Invest, et mise sur leur expertise pour se développer.',
};
export const resumeCas = (r: { id: string; titre: string }) => RESUMES[r.id] ?? r.titre;

/** Phrases d'auto-évaluation recopiées des communiqués (« à forte valeur ajoutée ») : retirées du récit affiché. */
export const sansCliche = (t: string | null) => t && t.split(/(?<=[.!?])\s+/).filter((p) => !/valeur ajoutée/i.test(p)).join(' ');

/** Récit recomposé à partir des seuls faits publiés quand la rubrique publiée ne dit pas l'opération (Fidusud :
 *  la biographie du repreneur passe dans l'opération, la suite garde son objectif). L'obstacle et le geste précis
 *  du cabinet ne sont pas publiés : demandés au client (a-demander-au-client.md). */
export const RECITS: Record<string, { operation: string; suite: string }> = {
  fidusud: {
    operation: 'Après deux générations, la famille Legrain cède Fidusud à un repreneur venu de l’extérieur, Thomas Decamps, qui compte plus de dix années à la Banque Van Breda et une première expérience d’entrepreneur. Closing a accompagné la famille dans cette cession.',
    suite: 'Thomas Decamps prend la direction opérationnelle de Fidusud, avec pour objectif de poursuivre la trajectoire de croissance, de renforcer le positionnement stratégique du groupe et d’assurer la continuité des valeurs qui ont fait son succès.',
  },
};
