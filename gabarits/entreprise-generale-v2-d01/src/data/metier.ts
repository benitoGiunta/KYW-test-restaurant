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
export const legende = (src: string) => {
  // Légende courte : avant le « ; », puis la première proposition si le sujet est long (le détail vit dans l'alt) ;
  // l'état n'est ajouté que si le sujet ne le dit pas, en deux mots.
  let s = sujet(src)?.split(/\s*;/)[0].replace(/\ben construction\b/, 'en cours de construction') ?? null;
  if (s && s.length > 48) {
    const parts = s.split(', ');
    s = parts.reduce((acc, x) => (acc.length >= 24 ? acc : acc ? `${acc}, ${x}` : x), '');
  }
  if (!enCours(src)) return s;
  if (!s) return 'Chantier en cours';
  return /avant travaux|en cours|gros œuvre|coffrage/i.test(s) ? s : `${s} (en cours)`;
};

/** Photos de la bascule avant / pendant / après (réalisation « bâtiment en pierre ») ; null s'il manque une étape. */
export const basculeGrange = () => {
  const r = site.realisations?.find((x) => x.slug === 'batiment-en-pierre');
  const [a, b, c] = r?.photos ?? [];
  if (!r || !a || !b || !c) return null;
  return { r, etapes: [
    { src: a, etape: 'Avant', note: 'Le bâtiment en pierre avant travaux' },
    { src: b, etape: 'Pendant', note: "Un bâtiment du même type, en cours d'isolation de façade" },
    { src: c, etape: 'Après', note: 'Le bâtiment rénové, pignon vitré' },
  ] };
};

/** Réalisation qui contient une photo (pour titrer les vignettes voisines de chantiers différents). */
export const realisationDe = (src: string): Realisation | null => site.realisations?.find((r) => r.photos?.includes(src)) ?? null;

/** Photo assez grande et nette pour ouvrir une galerie en pleine largeur. */
export const grande = (src: string | null | undefined) => {
  const a = src ? site.actifs[src] : undefined;
  return Boolean(src && a && (a.largeur_max ?? 0) >= 1000 && a.cadre !== 'exclure_grand_format' && nette(src));
};
/** Photo de couverture d'une réalisation pour une vignette : terminée et nette d'abord, puis nette, hors exclusions. */
export const couverture = (r: Realisation, sauf: string[] = []) => {
  const ps = (r.photos ?? []).filter((p) => !sauf.includes(p));
  return ps.find((p) => !enCours(p) && nette(p)) ?? ps.find((p) => nette(p)) ?? ps[0] ?? null;
};

/** Équipe sans redite : le rôle est omis quand le nom le dit déjà (« Un apprenti », rôle « Apprenti »). */
export const equipeNette = () => (site.equipe ?? []).map((p) => {
  const r = (p.role ?? '').toLowerCase().replace(/s$/, '');
  return r && p.nom.toLowerCase().includes(r) ? { ...p, role: null } : p;
});

/** Première photo terminée de la réalisation, sinon la première. */
export const vignette = (r: Realisation) => r.photos?.find((p) => !enCours(p)) ?? r.photos?.[0] ?? null;

export const servicesDe = (r: Realisation): Service[] =>
  site.services?.filter((s) => r.photos?.some((p) => site.actifs[p]?.services?.includes(s.id))) ?? [];
export const realisationsDe = (s: Service): Realisation[] =>
  site.realisations?.filter((r) => r.photos?.some((p) => site.actifs[p]?.services?.includes(s.id))) ?? [];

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
    .filter(([src, a]) => a.services?.includes(s.id) && nette(src) && a.cadre !== 'exclure_grand_format' && !sauf.includes(src))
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
