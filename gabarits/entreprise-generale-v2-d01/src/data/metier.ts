// Aides propres au métier « entreprise générale » : libellés des types, photos d'une réalisation, liens service ↔ réalisations.
import { site } from './site';
import type { Realisation, Service } from './types';

export const TYPES: Record<string, string> = {
  neuf: 'Construction neuve', renovation: 'Rénovation', extension: 'Extension', interieur: 'Aménagement intérieur',
};
export const libelleType = (t: string | null) => (t ? TYPES[t] ?? t : null);
export const TYPES_PLURIEL: Record<string, string> = {
  neuf: 'constructions neuves', renovation: 'rénovations', extension: 'extensions', interieur: 'aménagements intérieurs',
};

/** Statut lu dans actifs.json (`phase`, jamais le drapeau `avant` des données). */
export const enCours = (src: string) => site.actifs[src]?.phase === 'en_cours';
export const sujet = (src: string) => site.actifs[src]?.sujet ?? null;
/** État montré d'une photo (jury final 3) : `phase` d'actifs.json, lue avec le sujet. « Avant travaux » seulement si le
 *  sujet le dit ; une photo `en_cours` dont le sujet principal (avant le « ; ») montre l'inachevé est « Gros œuvre » ou
 *  « En cours » ; si l'ouvrage photographié est fini et que seul le reste (abords en terre, sol brut) l'est pas :
 *  « Finitions en cours ». Rien n'est ajouté quand la légende le dit déjà. */
const GROS = /gros œuvre|coffrage|armature|ferraillage|treillis|fondations|terrassement|fouilles|dalle|élévation|en blocs|étais|poutres? métalliques?/i;
const INACHEVE = /en construction|en cours|sans menuiserie|non posée?s?|à poser|non jointoy|échafaudage|ouverture d.un mur|non recouverte/i;
export type Etat = 'avant' | 'gros' | 'chantier' | 'finitions' | null;
export const etatDe = (src: string | null | undefined): Etat => {
  if (!src) return null;
  const a = site.actifs[src];
  const s = a?.sujet ?? '';
  if (/avant travaux/i.test(s)) return 'avant';
  if (a?.phase !== 'en_cours') return null;
  const tete = s.split(/\s*;/)[0];
  if (GROS.test(tete)) return 'gros';
  if (INACHEVE.test(tete)) return 'chantier';
  return 'finitions';
};
const LIBELLE_ETAT: Record<string, string> = { avant: 'Avant travaux', gros: 'Gros œuvre', chantier: 'En cours', finitions: 'Finitions en cours' };
/** Mention d'état à poser sous la légende, ou null (déjà dite par la légende, ou photo d'un ouvrage fini). */
export const etat = (src: string | null | undefined, surFiche = false): string | null => {
  const e = etatDe(src);
  if (!e || !src) return null;
  // Sur la fiche, « finitions » est dit une fois au niveau du chantier (étapes photographiées), pas sous chaque photo.
  if (surFiche && e === 'finitions') return null;
  const l = (legende(src) ?? '').toLowerCase();
  if (/avant travaux|en cours|gros œuvre|encore/.test(l)) return null;
  return LIBELLE_ETAT[e];
};
/** Rang pour trier une série de photos : ouvrage fini d'abord, puis finitions, chantier, gros œuvre, avant travaux. */
export const rangEtat = (src: string | null | undefined) => ({ finitions: 1, chantier: 2, gros: 3, avant: 4 } as Record<string, number>)[etatDe(src) ?? ''] ?? 0;
/** Légendes arbitrées (une seule vérité par photo sur tout le site) : la grange en cours d'isolation n'est pas dite
 *  la même que la grange rénovée tant que le client ne l'a pas confirmé (donnees.json : « même type de bâtiment »). */
const LEGENDES: Record<string, string> = {
  'transformation-01': 'Ancienne grange en pierre et brique, avant travaux',
  'transformation-02': 'Bâtiment en pierre en cours d’isolation de façade',
  'transformation-03': 'Grange rénovée\u00a0: parement en pierre, pignon vitré, abords encore en terre',
};
/** Photo d'intérieur (service « interieur ») : jamais au-delà de 640 px (cahier). */
export const interieur = (src: string | null | undefined) => Boolean(src && site.actifs[src]?.services?.includes('interieur'));
export const legende = (src: string) => {
  const id = src.match(/([\w-]+)\.webp$/)?.[1] ?? '';
  if (LEGENDES[id]) return LEGENDES[id];
  // Légende courte : avant le « ; », puis la première proposition si le sujet est long (le détail vit dans l'alt) ;
  // l'état n'est ajouté que si le sujet ne le dit pas, en deux mots.
  let s = sujet(src)?.split(/\s*;/)[0].replace(/\ben construction\b/, 'en cours de construction') ?? null;
  if (s && s.length > 48) {
    const parts = s.split(', ');
    s = parts.reduce((acc, x) => (acc.length >= 24 ? acc : acc ? `${acc}, ${x}` : x), '');
  }
  // L'état « en cours » est dit une fois par page (fiche, galerie), plus sous chaque photo (jury 2).
  return s ?? (enCours(src) ? 'Chantier en cours' : null);
};

/** Avant / après de la grange (réalisation « bâtiment en pierre ») : deux états du même bâtiment, côte à côte.
 *  L'étape « pendant » (transformation-02) est retirée tant que le client n'a pas confirmé que c'est le même bâtiment. */
export const basculeGrange = () => {
  const r = site.realisations?.find((x) => x.slug === 'batiment-en-pierre');
  const ps = r?.photos ?? [];
  const a = ps.find((p) => /transformation-01/.test(p));
  const c = ps.find((p) => /transformation-03/.test(p));
  if (!r || !a || !c) return null;
  return { r, etapes: [{ src: a, etape: 'Avant' }, { src: c, etape: 'Après' }] };
};

/** Réalisation qui contient une photo (pour titrer les vignettes voisines de chantiers différents). */
export const realisationDe = (src: string): Realisation | null => site.realisations?.find((r) => r.photos?.includes(src)) ?? null;

/** Photo assez grande et nette pour ouvrir une galerie en pleine largeur. */
export const grande = (src: string | null | undefined) => {
  const a = src ? site.actifs[src] : undefined;
  return Boolean(src && a && (a.largeur_max ?? 0) >= 1000 && a.cadre !== 'exclure_grand_format' && nette(src) && !interieur(src));
};
/** Photo de couverture d'une réalisation pour une vignette : terminée et nette d'abord, puis nette, hors exclusions. */
export const couverture = (r: Realisation, sauf: string[] = []) => {
  const ps = (r.photos ?? []).filter((p) => !sauf.includes(p));
  const tri = [...ps].sort((a, b) => rangEtat(a) - rangEtat(b));
  return tri.find((p) => nette(p)) ?? tri[0] ?? null;
};

/** Équipe sans redite : le rôle est omis quand le nom le dit déjà (« Un apprenti », rôle « Apprenti »). */
export const equipeNette = () => (site.equipe ?? []).map((p) => {
  const r = (p.role ?? '').toLowerCase().replace(/s$/, '');
  return r && p.nom.toLowerCase().includes(r) ? { ...p, role: null } : p;
});

/** Première photo terminée de la réalisation, sinon la première. */
export const vignette = (r: Realisation) => [...(r.photos ?? [])].sort((a, b) => rangEtat(a) - rangEtat(b))[0] ?? null;

/** Photos réellement montrées par la fiche (la grange n'en montre que deux) : source unique des comptes affichés. */
export const photosAffichees = (r: Realisation): string[] => (r.slug === 'batiment-en-pierre' ? basculeGrange()?.etapes.map((x) => x.src) : null) ?? r.photos ?? [];
export const servicesDe = (r: Realisation): Service[] =>
  site.services?.filter((s) => photosAffichees(r).some((p) => site.actifs[p]?.services?.includes(s.id))) ?? [];

/** Poste (ligne « inclus » d'un service) → sujet de photo qui le montre comme sujet principal (début du sujet).
 *  Une photo n'illustre un poste que si elle le montre : pas d'association par famille de services. */
const POSTES: [RegExp, RegExp][] = [
  [/^terrassement/i, /^terrassement/i],
  [/^dalle/i, /^dalle\b|coulage d.une dalle/i],
  [/^maçonnerie/i, /^mur en blocs/i],
  [/^annexes?$/i, /^annexe\b/i],
  [/^garages?$/i, /^(élévation d.un )?garage/i],
  [/^pavage/i, /^pavage|^pavés/i],
  [/^terrasse/i, /^terrasse/i],
  [/^murets/i, /^murets?\b/i],
  [/piscine/i, /^piscine/i],
  [/carport/i, /carport/i],
  [/carrelage/i, /^sol en carrelage|^douche carrelée/i],
  [/^salle de bain/i, /^salle de bain/i],
  [/grenier/i, /^combles aménagés/i],
  [/escalier en béton/i, /escalier en béton/i],
  [/grange/i, /grange/i],
  [/ouverture de baies/i, /^ouverture d.un mur/i],
  [/toiture plate|epdm/i, /toiture plate|epdm/i],
  [/^isolation$/i, /isolation/i],
  [/bardage/i, /bardage/i],
];
export const montrePoste = (src: string, poste: string) => {
  const r = POSTES.find(([p]) => p.test(poste))?.[1];
  return Boolean(r && r.test(sujet(src) ?? ''));
};
export const realisationsDe = (s: Service): Realisation[] =>
  site.realisations?.filter((r) => photosAffichees(r).some((p) => site.actifs[p]?.services?.includes(s.id))) ?? [];

/** Années d'expérience du fondateur (jamais l'âge de l'entreprise). */
export const experienceFondateur = typeof site.extras.experience_annees === 'number' ? site.extras.experience_annees : null;
export const fondateur = site.equipe?.[0] ?? null;

/** Aperçu de chaque service sur la liste liée au numéro (choix du cahier). */
export const APERCUS: Record<string, string> = {
  'construction-neuve': 'photos/neuf-07.webp',
  renovation: 'photos/recadrages/transformation-08.webp',
  extensions: 'photos/annexe-04.webp',
  'toiture-facade': 'photos/recadrages/transformation-02.webp',
  interieur: 'photos/recadrages/sanitaire-05.webp',
  exterieur: 'photos/exterieur-05.webp',
};
export const apercu = (s: Service) => APERCUS[s.id] ?? s.photo ?? null;

/** Horaires du bureau : « lun.-ven. 08:00-19:00 » (null si le format des données ne s'y prête pas). */
const COURT: Record<string, string> = { lundi: 'lun.', mardi: 'mar.', mercredi: 'mer.', jeudi: 'jeu.', vendredi: 'ven.', samedi: 'sam.', dimanche: 'dim.' };
const ligne = site.horaires?.lignes?.[0] ?? null;
export const horaireCourt = ligne
  ? `${ligne.jours.split(/\s+au\s+/).map((j) => COURT[j.trim().toLowerCase()] ?? j).join('-')} ${ligne.heures}`
  : null;
export const horaireLong = () => {
  if (!ligne) return null;
  const [de, a] = ligne.heures.split('-').map((h) => h.trim());
  return `du ${ligne.jours} de ${de} à ${a}`;
};

/** Netteté lue dans actifs.json (le chargeur du socle ne la transmet pas) : jamais une photo « floue » en vignette. */
const bruts = Object.values(import.meta.glob('./client/actifs.json', { eager: true, import: 'default' }))[0] as { fichier: string; nettete?: string }[] | undefined;
const FLOUES = new Set((bruts ?? []).filter((a) => a.nettete === 'floue').map((a) => a.fichier));
export const nette = (src: string) => !FLOUES.has(src);

/** Photos d'un service (actifs.json), terminées d'abord, nettes, hors celles déjà montrées. */
export const photosDuService = (s: Service, max = 4, sauf: (string | null)[] = []): string[] =>
  Object.entries(site.actifs)
    // Sources de moins de 400 px utiles (sanitaire-01, -03, renovation-04) : jamais en galerie (consigne 8, jury final 2).
    .filter(([src, a]) => a.services?.includes(s.id) && nette(src) && a.cadre !== 'exclure_grand_format' && (a.largeur_max ?? 1600) >= 400 && !sauf.includes(src))
    .sort(([, a], [, b]) => Number(a.phase !== 'fini') - Number(b.phase !== 'fini'))
    .slice(0, max)
    .map(([src]) => src);

/** Capacités entrepreneuriales enregistrées (garanties « Capacités ») : date d'enregistrement et liste. */
const cap = site.certifications?.find((c) => /capacités/i.test(c.nom)) ?? null;
const [capTete, capListe] = cap?.detail ? cap.detail.split(/\s*:\s+/) : [null, null];
export const capacites = cap ? { nom: cap.nom, depuis: capListe ? capTete : null, items: (capListe ?? capTete ?? '').split(/\s*;\s*/).filter(Boolean) } : null;
/** Capacités qui couvrent chaque service (lecture de la liste enregistrée, aucun ajout). */
const CAP_SERVICE: Record<string, RegExp> = {
  'construction-neuve': /gros œuvre|entreprise générale/i,
  renovation: /gros œuvre|menuiserie générale|entreprise générale/i,
  extensions: /gros œuvre|toiture|entreprise générale/i,
  'toiture-facade': /toiture|menuiserie générale/i,
  interieur: /plafonnage|carrelage|finition|installation/i,
  exterieur: /gros œuvre|carrelage/i,
};
export const capacitesDe = (s: Service): string[] => (CAP_SERVICE[s.id] ? capacites?.items.filter((i) => CAP_SERVICE[s.id].test(i)) ?? [] : []);
