// Aides propres au métier « entreprise générale » : libellés des types, photos d'une réalisation, liens service ↔ réalisations.
import { site } from './site';
import type { Realisation, Service } from './types';

export const TYPES: Record<string, string> = {
  neuf: 'Construction neuve', renovation: 'Rénovation', extension: 'Extension', interieur: 'Aménagement intérieur',
};
export const libelleType = (t: string | null) => (t ? TYPES[t] ?? t : null);

/** Statut lu dans actifs.json (`phase`, jamais le drapeau `avant` des données). */
export const enCours = (src: string) => site.actifs[src]?.phase === 'en_cours';
export const sujet = (src: string) => site.actifs[src]?.sujet ?? null;
export const legende = (src: string) => {
  // Légende courte (avant le « ; », le reste vit dans l'alt) ; l'état n'est ajouté que si le sujet ne le dit pas.
  const s = sujet(src)?.split(/\s*;/)[0].replace(/\ben construction\b/, 'en cours de construction') ?? null;
  if (!enCours(src)) return s;
  if (!s) return 'Chantier en cours';
  return /avant travaux|en cours|gros œuvre|coffrage/i.test(s) ? s : `${s} (chantier en cours)`;
};

/** Première photo terminée de la réalisation, sinon la première. */
export const vignette = (r: Realisation) => r.photos?.find((p) => !enCours(p)) ?? r.photos?.[0] ?? null;

export const servicesDe = (r: Realisation): Service[] =>
  site.services?.filter((s) => r.photos?.some((p) => site.actifs[p]?.services?.includes(s.id))) ?? [];
export const realisationsDe = (s: Service): Realisation[] =>
  site.realisations?.filter((r) => r.photos?.some((p) => site.actifs[p]?.services?.includes(s.id))) ?? [];

/** Années d'expérience du fondateur (jamais l'âge de l'entreprise). */
export const experienceFondateur = typeof site.extras.experience_annees === 'number' ? site.extras.experience_annees : null;
export const fondateur = site.equipe?.[0] ?? null;

/** Statut affiché d'une photo, lu dans actifs.json : « avant travaux » seulement si le sujet le dit. */
export const statutPhoto = (src: string) => (/^avant travaux/i.test(sujet(src) ?? '') ? 'avant travaux' : enCours(src) ? 'en cours' : 'fini');
/** « 3 en cours, 1 fini » : états des photos d'une réalisation. */
const accord = (n: number, s: string) => `${n} ${s === 'fini' && n > 1 ? 'finis' : s}`;
export const bilanStatuts = (photos: string[]) => [...new Set(photos.map(statutPhoto))].map((s) => accord(photos.filter((p) => statutPhoto(p) === s).length, s)).join(', ');
/** Chemin réel d'une photo d'une réalisation désignée par son nom de fichier (« annexe-03 »). */
export const srcDe = (nom: string) => (site.realisations ?? []).flatMap((r) => r.photos ?? []).find((p) => p.replace(/^.*\//, '').startsWith(`${nom}.`)) ?? null;
/** Largeur d'affichage maximale : largeur_max d'actifs.json ; intérieurs sous 640 px. */
export const largeurAffichee = (src: string) => Math.min(site.actifs[src]?.largeur_max ?? 1500, /(sanitaire|renovation|direct)-/.test(src) ? 640 : 1500);

/** Garantie « capacités » : date d'enregistrement et liste, telles que publiées à la BCE. */
const capacite = site.certifications?.find((g) => /capacit/i.test(g.nom))?.detail ?? null;
export const capacitesDepuis = capacite?.split(':')[0]?.trim() ?? null;
export const capacites = capacite?.split(':').slice(1).join(':').split(';').map((c) => c.trim()).filter(Boolean) ?? [];
