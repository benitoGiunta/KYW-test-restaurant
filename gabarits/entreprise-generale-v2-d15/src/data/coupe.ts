// Contenu propre au gabarit d15 « Ce qui ne se voit plus » : repères de la coupe, strates de l'accueil, inclus liés à
// leurs photos, capacités par service. Les faits (noms, inclus, titres) viennent de site.ts ; ici, la voix et
// l'affectation des photos (vérifiée sur actifs.json).
import { site } from './site';
import { enCours } from './metier';
import { fr } from '../lib/fr';
import type { Realisation, Service } from './types';

export interface Repere { id: string; libelle: string }

export const ACTION = fr('Décrire mon projet de construction');

export const reperes: Repere[] = [
  { id: 'en-facade', libelle: 'en façade' },
  { id: 'sous-le-parement', libelle: 'sous le parement' },
  { id: 'sol', libelle: 'sol' },
  { id: 'sous-la-dalle', libelle: 'sous la dalle' },
  { id: 'fond-de-fouille', libelle: 'en fond de fouille' },
];

export const ouverture = {
  titre: fr('Fondations, dalles et maçonnerie à Malonne'),
  sousTitre: fr('Terrassement, égouttage, dalle en béton, maçonnerie en blocs, briques et pierre : ce qu’on ne voit plus une fois la maison finie.'),
  photo: 'photos/neuf-04.webp',
};

const grosOeuvre = site.services?.find((s) => s.id === 'construction-neuve') ?? null;
/** Inclus du gros œuvre repris mot à mot ; null si le service ou l'entrée disparaît des données. */
const inclus = (debut: string) => grosOeuvre?.inclus?.find((i) => i.startsWith(debut)) ?? null;
export const serviceGrosOeuvre = grosOeuvre;

export interface Strate { id: string; repere: string | null; titres: string[]; texte: string; photo: string; profondeur: 1 | 2 | 3 | 4 | 5 }
const strate = (s: Omit<Strate, 'titres' | 'texte'> & { titres: (string | null)[]; texte: string }): Strate =>
  ({ ...s, titres: s.titres.filter((t): t is string => Boolean(t)), texte: fr(s.texte) });

export const auDessus: Strate[] = [
  strate({ id: 'sous-le-parement', repere: 'sous le parement', titres: [inclus('Maçonnerie')], profondeur: 1, photo: 'photos/annexe-07.webp',
    texte: 'Le parement habille la façade. Derrière lui, les blocs et l’acier montent les murs et portent tout le reste.' }),
];
export const trait = {
  titre: fr('Niveau du sol'),
  texte: fr('Sous ce trait, chaque ouvrage sera recouvert. C’est le moment de le regarder.'),
};
export const dessous: Strate[] = [
  strate({ id: 'sous-la-dalle', repere: 'sous la dalle', titres: [inclus('Dalle'), inclus('Travaux d’égouttage') ?? inclus("Travaux d'égouttage")], profondeur: 2, photo: 'photos/recadrages/garage-piscine-06.webp',
    texte: 'Les attentes d’évacuation sortent du béton frais : le chemin de l’eau se décide avant que la dalle ne ferme le passage.' }),
  strate({ id: 'fondations', repere: null, titres: ['Les fondations'], profondeur: 3, photo: 'photos/garage-piscine-04.webp',
    texte: 'Les premiers blocs se posent ici, bien avant qu’il soit question de façade ou de finitions.' }),
  strate({ id: 'fond-de-fouille', repere: 'en fond de fouille', titres: [inclus('Terrassement')], profondeur: 4, photo: 'photos/recadrages/garage-piscine-05.webp',
    texte: 'Tout commence par un creux : on terrasse, on met de niveau, on plante les piquets. Ensuite seulement, on remonte.' }),
];

/** Sujet d'actifs.json sans les notes entre parenthèses. */
export const sujetPhoto = (src: string) => {
  const s = site.actifs[src]?.sujet;
  return s ? fr(s.replace(/\s*\([^)]*\)/g, '')) : null;
};
export const realisationDe = (src: string): Realisation | null => site.realisations?.find((r) => r.photos?.includes(src)) ?? null;
// Révision final 3 : l'état de la photo, pas du chantier (« en cours » sous une photo d'un chantier fini sur sa page).
export const statutPhoto = (src: string) => (enCours(src) ? 'pendant les travaux' : null);

/** Largeur maximale d'affichage : largeur_max d'actifs.json, 600 px pour les intérieurs, 720 px pour une photo floue. */
export const largeurAffichee = (src: string, plafond = 1600) => {
  const a = site.actifs[src];
  const interieur = a?.services?.includes('interieur') ?? false;
  return Math.min(plafond, a?.largeur_max ?? plafond, interieur ? 600 : plafond, a?.floue ? 720 : plafond);
};
const avant = (src: string) => /^avant travaux/i.test(site.actifs[src]?.sujet ?? '');
/** Rang de phase d'une photo : 0 avant travaux, 1 pendant, 2 fini (lu dans actifs.json). */
const rangPhase = (src: string) => (avant(src) ? 0 : site.actifs[src]?.phase === 'fini' ? 2 : 1);
/** Photos de la réalisation dans l'ordre du chantier : avant, pendant, fini (ordre des données à rang égal). */
export const photosOrdonnees = (r: Realisation) =>
  (r.photos ?? []).map((p, i) => ({ p, i })).sort((a, b) => rangPhase(a.p) - rangPhase(b.p) || a.i - b.i).map((x) => x.p);
/** Photo de tête : l'état le plus abouti (fini, sinon la dernière photo nette prise pendant les travaux), jamais l'« avant ». */
export const photoBande = (r: Realisation) => {
  const nettes = photosOrdonnees(r).filter((p) => !site.actifs[p]?.floue && !/^gros œuvre/i.test(site.actifs[p]?.sujet ?? ''));
  return nettes.find((p) => rangPhase(p) === 2) ?? [...nettes].reverse().find((p) => rangPhase(p) === 1)
    ?? r.photos?.find((p) => !site.actifs[p]?.floue) ?? r.photos?.[0] ?? null;
};
/** Libellé court d'une photo pour le rail (révision finale) : le sujet jusqu'au premier signe, coupé au mot sous
 *  30 signes, sans mot-outil final ni points de suspension. */
const OUTILS = /^(de|d’|d'|en|à|et|avec|sous|sur|la|le|les|du|des|une|un|au|aux|pour|par|vue|vues|vu|devant|derrière|depuis|fraîchement)$/i;
/** Texte coupé au mot sous n signes, sans mot-outil final ni points de suspension. */
export const coupeMots = (t: string, n: number) => {
  if (t.length <= n) return t;
  const garde: string[] = [];
  for (const m of t.split(/\s+/)) { if ([...garde, m].join(' ').length > n) break; garde.push(m); }
  while (garde.length > 1 && OUTILS.test(garde[garde.length - 1].replace(/^(d|l)[’']\S*$/i, 'de'))) garde.pop();
  return garde.join(' ');
};
export const sujetCourt = (src: string) =>
  fr(coupeMots((site.actifs[src]?.sujet ?? '').replace(/\s*\([^)]*\)/g, '').split(/\s*[:;,]\s*/)[0].trim(), 30));

/** Chemin de photo à partir de son identifiant (recadrage compris). */
const chemin = (id: string) => Object.keys(site.actifs).find((k) => k.endsWith(`/${id}.webp`)) ?? null;

export interface BandeInclus { noms: string[]; photo: string | null }
/** Photo liée à un inclus (début du libellé → identifiant). Deux libellés au même identifiant partagent la bande. */
const PHOTOS_INCLUS: [string, string][] = [
  ['Terrassement', 'garage-piscine-05'], ['Travaux d', 'garage-piscine-06'], ['Dalle', 'garage-piscine-06'], ['Maçonnerie', 'annexe-07'],
  ['Rénovation de grange', 'transformation-03'], ['Ouverture de baies', 'transformation-04'], ['Transformations', 'transformation-07'],
  ['Annexes', 'annexe-04'], ['Garages', 'garage-piscine-03'],
  ['Isolation intérieure', ''], ['Isolation', 'transformation-02'], ['Bardage', 'annexe-05'],
  ['Pose et finitions', 'transformation-05'], ['Cloisons', 'renovation-05'], ['Salle de bain', 'sanitaire-06'], ['Aménagement de grenier', 'renovation-03'],
  ['Pavage', 'exterieur-05'], ['Terrasse en', 'terrasse-03'], ['Murets', 'terrasse-02'], ['Abords', 'garage-piscine-08'],
];
/** Postes d'un service illustrés par une photo de la réalisation (correspondance PHOTOS_INCLUS). */
export const travauxDe = (r: Realisation): string[] => {
  const ids = (r.photos ?? []).map((p) => p.split('/').pop()?.replace('.webp', ''));
  return (site.services ?? []).flatMap((s) => s.inclus ?? [])
    .filter((nom) => { const id = PHOTOS_INCLUS.find(([d]) => nom.replace('’', "'").startsWith(d))?.[1]; return Boolean(id) && ids.includes(id); });
};
export const bandesDe = (s: Service): BandeInclus[] => {
  const bandes: BandeInclus[] = [];
  for (const nom of s.inclus ?? []) {
    const id = PHOTOS_INCLUS.find(([d]) => nom.replace('’', "'").startsWith(d))?.[1];
    const photo = id ? chemin(id) : null;
    const meme = photo ? bandes.find((b) => b.photo === photo) : null;
    if (meme) meme.noms.push(nom);
    else bandes.push({ noms: [nom], photo });
  }
  return bandes;
};

/** Capacité entrepreneuriale enregistrée (BCE) qui correspond au service ; affichée seulement si les données la listent. */
const CAPACITES: Record<string, string[]> = {
  'construction-neuve': ['gros œuvre'],
  renovation: ['entreprise générale'],
  extensions: ['gros œuvre', 'menuiserie générale'],
  'toiture-facade': ['toiture, étanchéité'],
  interieur: ['carrelage, marbre, pierre naturelle', 'plafonnage, cimentage, chape', 'menuiserie générale'],
  exterieur: ['carrelage, marbre, pierre naturelle'],
};
const capacites = site.certifications?.find((c) => c.nom.startsWith('Capacités')) ?? null;
export const capacitesDe = (s: Service) =>
  (CAPACITES[s.id] ?? []).filter((c) => capacites?.detail?.replace(/\u00A0/g, ' ').includes(c));
export const listeCapacites = (capacites?.detail?.replace(/\u00A0/g, ' ').split(/\s*:\s*/)[1] ?? '')
  .split(/\s*;\s*/).filter(Boolean).map((c) => fr(c));
export const depuisCapacites = capacites?.detail?.match(/depuis le [^:]*?\d{4}/)?.[0] ?? null;

/** Méthode de l'accueil dans la voix de la coupe (mêmes faits que donnees.json ; la page devis garde le texte d'origine). */
const METHODE_VOIX: Record<string, string> = {
  'Échange': 'Vous racontez le projet, nous disons ce que nous en pensons.',
  Devis: 'Vous le recevez clair, détaillé et gratuit.',
  Chantier: 'Eric Depasse y est présent chaque jour : le travail est contrôlé et validé étape après étape.',
};
export const methodeAccueil = site.methode?.map((m) => ({ titre: m.titre, texte: METHODE_VOIX[m.titre] ? fr(METHODE_VOIX[m.titre]) : m.texte })) ?? null;

/** Teinte d'une bande i sur n (pages intérieures) : la terre fonce d'une bande à la suivante, de terre-1 à terre-5.
 *  Chaque bande est unie (on voit les couches) ; un fin filet clair marque le passage d'une couche à l'autre. */
export const teinte = (i: number, n: number) => {
  const p = n <= 1 ? 0 : Math.round((i / (n - 1)) * 100);
  return `--fond-strate: color-mix(in oklab, var(--terre-1), var(--terre-5) ${p}%)`;
};
/** Statut lisible d'une photo pour un repère de bande : lu dans actifs.json (phase), jamais dans realisations[].photos. */
export const etatPhoto = (src: string) => (enCours(src) ? 'en cours' : site.actifs[src]?.phase === 'fini' ? 'fini' : null);
/** État d'une photo en tête de légende (pages intérieures) : « En cours », « Fini » ou null, lu dans actifs.json. */
export const etatLegende = (src: string) => (avant(src) || /rénovée|terminée|finie/i.test(site.actifs[src]?.sujet ?? '') ? null : enCours(src) ? 'Pendant les travaux' : site.actifs[src]?.phase === 'fini' ? 'Fini' : null);

/** Niveau de la maison où travaille chaque service (titre du premier trait des pages service), et la couche de chaque
 *  poste (rail et repère de bande) avec sa matière dessinée (motif de la bande, coupe.css). */
export const NIVEAUX: Record<string, { titre: string; court: string }> = {
  'construction-neuve': { titre: 'Sous le sol, puis les murs', court: 'sous le sol' },
  renovation: { titre: 'Dans les murs existants', court: 'murs anciens' },
  extensions: { titre: 'Contre la maison', court: 'contre la maison' },
  'toiture-facade': { titre: 'Au toit et en façade', court: 'au toit' },
  interieur: { titre: 'À l’intérieur, du sol au grenier', court: 'intérieur' },
  exterieur: { titre: 'Aux abords de la maison', court: 'abords' },
};
/** Matière dessinée d'une réalisation selon son type (index et fiche). */
export const matiereType = (t: string | null | undefined): Matiere => (({ neuf: 'bloc', extension: 'brique', renovation: 'pierre', interieur: 'carrelage', exterieur: 'pave' } as Record<string, Matiere>)[t ?? ''] ?? 'terre');
export type Matiere = 'terre' | 'beton' | 'bloc' | 'brique' | 'pierre' | 'bois' | 'toit' | 'isolant' | 'carrelage' | 'plaque' | 'pave';
const COUCHES: [string, string, Matiere][] = [
  ['Terrassement', 'fond de fouille', 'terre'], ['Travaux d', 'sous la dalle', 'beton'], ['Dalle', 'sous la dalle', 'beton'],
  ['Maçonnerie', 'les murs', 'bloc'], ['Ossature', 'les murs', 'bois'],
  ['Rénovation de grange', 'la grange', 'pierre'], ['Ouverture de baies', 'mur porteur', 'brique'], ['Transformations', 'les pièces', 'plaque'],
  ['Annexes', 'le volume', 'brique'], ['Garages', 'le garage', 'bloc'],
  ['Toiture', 'le toit', 'toit'], ['Isolation intérieure', 'murs et sols', 'isolant'], ['Isolation', 'sous le parement', 'isolant'], ['Bardage', 'le parement', 'bois'],
  ['Pose et finitions', 'le sol', 'carrelage'], ['Cloisons', 'les cloisons', 'plaque'], ['Salle de bain', 'la pièce d’eau', 'carrelage'],
  ['Aménagement de grenier', 'les combles', 'bois'], ['Escalier', 'l’escalier', 'beton'],
  ['Pavage', 'le sol dehors', 'pave'], ['Terrasse en', 'la terrasse', 'pierre'], ['Murets', 'les murets', 'pierre'], ['Abords', 'la plage', 'pave'], ['Carport', 'les abords', 'bois'],
];
export const coucheDe = (nom: string) => {
  const c = COUCHES.find(([d]) => nom.replace('’', "'").startsWith(d.replace('’', "'")));
  return { couche: fr(c?.[1] ?? 'les travaux'), matiere: (c?.[2] ?? 'terre') as Matiere };
};

// ---- Révision 2 : titres d'après les phases réellement photographiées, photo maîtresse, portraits par deux ----
const comptePhases = (photos: string[]) => { const n = [0, 0, 0]; for (const p of photos) n[rangPhase(p)]++; return n; };
/** Intertitre d'une fiche, composé sur les phases présentes (jamais « avant » sans photo d'avant). */
export const titrePhases = (r: Realisation) => {
  const [a, p, f] = comptePhases(r.photos ?? []);
  if (a && p && f) return 'Avant, pendant, après';
  if (a && p) return 'Avant, puis pendant les travaux';
  if (a && f) return 'Avant, puis une fois fini';
  if (p && f) return 'Pendant les travaux, puis fini';
  if (f) return 'Une fois fini';
  return 'Pendant les travaux';
};
export const PHASES = ['Avant travaux', 'Pendant les travaux', 'Une fois fini'] as const;
export const phaseDe = (src: string) => rangPhase(src);
/** Chapeau de l'index : nombre de chantiers et familles de travaux, sans compte de photos (révision finale). */
export const chapeauIndex = (liste: Realisation[]) =>
  fr(`${liste.length} chantiers, du neuf aux abords. Ouvrez celui qui ressemble à votre projet.`);
export const estPortrait = (src: string) => {
  const a = site.actifs[src] as { largeur_source?: number; hauteur_source?: number } | undefined;
  return Boolean(a?.largeur_source && a?.hauteur_source && a.hauteur_source > a.largeur_source);
};
/** Séquence d'une fiche : la photo maîtresse (la plus aboutie) d'abord, puis les autres par phase ; deux portraits
 *  consécutifs d'une même phase partagent une bande. */
export const sequenceFiche = (r: Realisation) => {
  const maitresse = photoBande(r);
  const reste = photosOrdonnees(r).filter((p) => p !== maitresse);
  const groupes: { phase: number; photos: string[][] }[] = [];
  for (const p of reste) {
    const ph = rangPhase(p);
    let g = groupes[groupes.length - 1];
    if (!g || g.phase !== ph) { g = { phase: ph, photos: [] }; groupes.push(g); }
    const der = g.photos[g.photos.length - 1];
    if (der && der.length === 1 && estPortrait(der[0]) && estPortrait(p)) der.push(p); else g.photos.push([p]);
  }
  return { maitresse, groupes };
};

// Révision final 3 : le niveau de coupe d'une photo n'est plus deviné par mot-clé (« dalles de pierre bleue » donnait
// « Sous la dalle », « chape » sous une sous-pente aussi) : table vérifiée photo par photo, à l'œil et sur le sujet ;
// une photo absente de la table (avant travaux, vue d'ensemble) n'a pas de préfixe.
const F = 'En façade', P = 'Sous le parement', A = 'Aux abords', I = 'À l’intérieur';
const NIVEAUX_PHOTO: Record<string, string> = {
  'garage-piscine-05': 'En fond de fouille', 'garage-piscine-04': 'Aux fondations', 'garage-piscine-06': 'À la dalle',
  'garage-piscine-07': P, 'annexe-07': P, 'annexe-06': P, 'garage-piscine-08': A,
  'neuf-05': F, 'neuf-04': F, 'neuf-01': F, 'neuf-03': F, 'neuf-07': F, 'neuf-02': F,
  'annexe-01': F, 'annexe-05': F, 'annexe-08': F, 'annexe-02': F, 'annexe-03': F, 'annexe-04': F,
  'transformation-02': F, 'transformation-03': F,
  'exterieur-01': A, 'exterieur-03': A, 'exterieur-04': A, 'exterieur-05': A,
  'terrasse-01': A, 'terrasse-02': A, 'terrasse-03': A, 'terrasse-07': A, 'terrasse-05': A,
  'sanitaire-06': I, 'sanitaire-05': I, 'sanitaire-08': I, 'sanitaire-04': I,
  'renovation-01': I, 'renovation-03': I, 'renovation-05': I, 'renovation-02': I,
};
const nomPhoto = (src: string) => (src.split('/').pop() ?? '').replace(/\.\w+$/, '');
export const niveauPhoto = (src: string) => NIVEAUX_PHOTO[nomPhoto(src)] ?? null;
