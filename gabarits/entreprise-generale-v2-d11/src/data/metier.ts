// Aides propres au métier « entreprise générale » : libellés des types, photos d'une réalisation, liens service ↔ réalisations.
import { site } from './site';
import type { Realisation, Service } from './types';
import actifsBruts from './client/actifs.json';

export const TYPES: Record<string, string> = {
  neuf: 'Construction neuve', renovation: 'Rénovation', extension: 'Extension', interieur: 'Aménagement intérieur',
};
export const libelleType = (t: string | null) => (t ? TYPES[t] ?? t : null);

/** Statut lu dans actifs.json (`phase`, jamais le drapeau `avant` des données). */
export const sujet = (src: string) => site.actifs[src]?.sujet ?? null;
/** Photo prise avant les travaux (le sujet le dit) : ni « en cours » ni « fini ». */
export const avantTravaux = (src: string) => /^avant travaux/i.test(sujet(src) ?? '');
export const enCours = (src: string) => site.actifs[src]?.phase === 'en_cours' && !avantTravaux(src);
/** Clause principale du sujet (avant le « ; ») et reste (abords, protections). */
const clause = (src: string) => (sujet(src) ?? '').split(/\s*;/)[0];
const resteSujet = (src: string) => (sujet(src) ?? '').split(/\s*;/).slice(1).join(';');
const CHANTIER = /en construction|en cours|gros œuvre|coffrage|fondations|terrassement|fouilles|bâch|isolation|sans menuiseries|non posée|étais|à poser|élévation|fraîchement|membrane/i;
/** Clé d'état d'une photo (révision 2) : `phase` d'actifs.json, précisée par le sujet quand il dit l'état
 *  (« avant travaux », « rénovée ») ; « finitions » = bâtiment achevé dont seuls les abords restent à faire. */
export type CleEtat = 'avant' | 'cours' | 'finitions' | 'fini';
export const cleEtat = (src: string): CleEtat | null => {
  const ph = site.actifs[src]?.phase;
  if (avantTravaux(src)) return 'avant';
  // Révision finale 2 : « rénovée » avec phase en_cours (abords en terre) = finitions, jamais « Fini » (consigne de statut).
  if (/\brénové/i.test(clause(src))) return ph === 'en_cours' ? 'finitions' : 'fini';
  if (ph === 'fini') return 'fini';
  if (ph !== 'en_cours') return null;
  if (!CHANTIER.test(clause(src)) && /abords|film de protection/i.test(resteSujet(src))) return 'finitions';
  return 'cours';
};
export const LIBELLES_ETAT: Record<CleEtat, string> = { avant: 'Avant travaux', cours: 'En cours', finitions: 'Finitions', fini: 'Fini' };
/** État d'une photo, pour la mention de chaque pièce. */
export const etatPhoto = (src: string) => { const c = cleEtat(src); return c ? LIBELLES_ETAT[c] : null; };
/** Moment de la photo (révision finale 2) : l'état se dit de la photo, pas du chantier (une fiche mêle photos finies et en cours). */
export const MOMENTS: Record<CleEtat, string> = { avant: 'Photo avant travaux', cours: 'Photo prise pendant les travaux', finitions: 'Photo prise aux finitions', fini: 'Photo des travaux finis' };
export const momentPhoto = (src: string) => { const c = cleEtat(src); return c ? MOMENTS[c] : null; };
export const TAMPONS_MOMENT: Record<CleEtat, [string, string]> = { avant: ['Photo', 'avant travaux'], cours: ['Photo prise', 'en chantier'], finitions: ['Photo prise', 'aux finitions'], fini: ['Photo', 'travaux finis'] };
const RANG: Record<CleEtat, number> = { fini: 0, finitions: 1, cours: 2, avant: 3 };
/** Photos rangées de la plus aboutie à la moins aboutie (nettes d'abord, ordre des données à égalité). */
export const parAboutissement = (liste: string[]) => [...liste].sort((a, b) =>
  (Number(!nette(a)) - Number(!nette(b))) || ((RANG[cleEtat(a) ?? 'cours'] ?? 2) - (RANG[cleEtat(b) ?? 'cours'] ?? 2)) || (liste.indexOf(a) - liste.indexOf(b)));
/** Netteté lue dans actifs.json brut (le chargeur ne la transmet pas). */
export const floue = (src: string) => (actifsBruts as { fichier: string; nettete?: unknown }[]).some((a) => a.fichier === src && a.nettete === 'floue');
export const nette = (src: string) => !floue(src) && site.actifs[src]?.cadre !== 'exclure_grand_format';
/** Photo principale d'une fiche : la plus aboutie des nettes (fini, puis finitions), sinon la première. */
export const principale = (r: Realisation) => (r.photos?.length ? parAboutissement(r.photos)[0] : null);
/** Vraies séries (révision finale, F0 de la revue de collection) : photos qui montrent LE MÊME ouvrage, vu du même côté,
 *  à des états différents, vérifiées à l'œil sur les fichiers (actifs.json n'a aucun champ « vue »). Une fiche absente
 *  de cette table n'a pas de comparaison : ses vues différentes (perron puis trottoir, baignoire puis douche) ne sont
 *  jamais présentées comme un même chantier à plusieurs moments. `objet` nomme l'ouvrage commun (vu sur les photos). */
const SERIES: Record<string, { objet: string; photos: string[] }> = {
  'batiment-en-pierre': { objet: 'Le même pignon', photos: ['photos/transformation-01.webp', 'photos/transformation-02.webp', 'photos/transformation-03.webp'] },
  'maison-brique-baie-cintree': { objet: 'La même baie cintrée', photos: ['photos/neuf-04.webp', 'photos/neuf-01.webp'] },
};
export const objetSerie = (r: Realisation) => SERIES[r.slug]?.objet ?? null;
/** La série vérifiée d'une fiche, dans l'ordre chronologique (avant → en cours → finitions → fini) ; vide sinon. */
export const parEtat = (r: Realisation) => {
  // Comparaison par nom de fichier : les chemins des fiches passent par les alias de recadrage (photos/recadrages/…).
  const nom = (p: string) => p.split('/').pop();
  const serie = (SERIES[r.slug]?.photos ?? []).map((p) => r.photos?.find((x) => nom(x) === nom(p))).filter((p): p is string => !!p && !!cleEtat(p));
  const ordre: CleEtat[] = ['avant', 'cours', 'finitions', 'fini'];
  const etats = serie.map((src) => ({ cle: cleEtat(src) as CleEtat, src })).sort((a, b) => ordre.indexOf(a.cle) - ordre.indexOf(b.cle));
  return new Set(etats.map((x) => x.cle)).size === etats.length ? etats : [];
};
/** Photo d'ouverture d'un service : la plus aboutie parmi sa photo et celles de ses chantiers liés. */
export const photoService = (s: Service) => {
  const liees = (site.realisations ?? []).flatMap((r) => r.photos ?? []).filter((p) => site.actifs[p]?.services?.includes(s.id));
  // Les photos d'ouverture des autres services sont écartées : chaque service garde une image à lui.
  const prises = new Set((site.services ?? []).filter((x) => x.id !== s.id).map((x) => x.photo));
  const choix = [s.photo, ...liees.filter((p) => !prises.has(p))].filter(Boolean) as string[];
  const tete = choix.length ? parAboutissement([...new Set(choix)])[0] : null;
  if (tete && cleEtat(tete) === 'fini' && nette(tete)) return tete;
  // Révision finale 3 : service sans photo finie parmi ses chantiers (toiture et façade s'ouvrait sur une annexe sans
  // menuiseries) : la plus aboutie des photos du dossier attribuées au service (fini ou finitions), sinon l'ancienne règle.
  const dossier = Object.keys(site.actifs).filter((p) => site.actifs[p]?.services?.includes(s.id) && !prises.has(p) && nette(p) && ['fini', 'finitions'].includes(cleEtat(p) ?? ''));
  const s0 = s.photo ? cleEtat(s.photo) : null;
  if (dossier.length && s0 !== 'fini' && s0 !== 'finitions') return parAboutissement(dossier)[0];
  return s.photo ?? tete;
};
/** Rapport largeur / hauteur lu dans actifs.json brut (le chargeur perd hauteur_source). */
export const ratio = (src: string) => {
  const nomF = src.split('/').pop();
  const a = (actifsBruts as { fichier: string; largeur_source?: number; hauteur_source?: number }[]).find((x) => x.fichier === src || x.fichier.split('/').pop() === nomF);
  return a?.largeur_source && a?.hauteur_source ? a.largeur_source / a.hauteur_source : 4 / 3;
};
/** Photos d'intérieur : jamais au-delà de 640 px (cahier). */
export const interieur = (src: string) => /sanitaire-|renovation-|direct-2592/.test(src);
export const legende = (src: string) => {
  // Légende courte (avant le « ; », le reste vit dans l'alt) ; l'état n'est ajouté que si le sujet ne le dit pas.
  const s = sujet(src)?.split(/\s*;/)[0].replace(/\ben construction\b/, 'en cours de construction') ?? null;
  if (!enCours(src)) return s;
  if (!s) return 'Chantier en cours';
  return /avant travaux|en cours|gros œuvre|coffrage/i.test(s) ? s : `${s} (chantier en cours)`;
};

/** Première photo terminée de la réalisation, sinon la première. */
export const vignette = (r: Realisation) => principale(r);

export const servicesDe = (r: Realisation): Service[] =>
  site.services?.filter((s) => r.photos?.some((p) => site.actifs[p]?.services?.includes(s.id))) ?? [];
export const realisationsDe = (s: Service): Realisation[] =>
  site.realisations?.filter((r) => r.photos?.some((p) => site.actifs[p]?.services?.includes(s.id))) ?? [];

/** Années d'expérience du fondateur (jamais l'âge de l'entreprise). */
export const experienceFondateur = typeof site.extras.experience_annees === 'number' ? site.extras.experience_annees : null;
export const fondateur = site.equipe?.[0] ?? null;
