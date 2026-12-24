// Voix de la direction d03 (C2, éditorial et narratif) : textes affichés qui ne sont pas des données, et aides
// propres à l'index (libellés, légendes, ratios des photos). Aucun fait sur le client n'est écrit ici.
import type { ImageMetadata } from 'astro';
import { site } from './site';
import { enCours, libelleType } from './metier';
import { fr } from '../lib/fr';
import type { Realisation } from './types';

const fichiers = import.meta.glob<{ default: ImageMetadata }>('../photos/**/*.{jpg,jpeg,png,webp,avif}', { eager: true });
/** Proportions réelles d'une photo et largeur d'affichage maximale (actifs.json). */
export function cote(src: string): { ratio: number; max: number } {
  const meta = fichiers[`../${src.replace(/^\.?\//, '')}`]?.default;
  const max = Math.min(site.actifs[src]?.largeur_max ?? Infinity, meta?.width ?? 640);
  return { ratio: meta ? meta.width / meta.height : 1.5, max };
}

/** Légende : sujet d'actifs.json sans les notes internes, avec « en cours » pour toute photo de chantier. */
export function legendeCourte(src: string): string {
  const s = (site.actifs[src]?.sujet ?? '')
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/, cadrage vertical[^;]*/i, '')
    .replace(/gros œuvre terminé/i, 'gros œuvre')
    .replace(/\s+;/g, ' ;')
    .trim();
  const dit = /gros œuvre|en cours|en construction|avant travaux|clos et couvert/i.test(s);
  return fr(enCours(src) && !dit ? `${s}, en cours` : s);
}

export const num = (i: number) => String(i).padStart(2, '0');
export const nbPhotos = (n: number) => `${n}\u00A0photo${n > 1 ? 's' : ''}`;
const EN_LETTRES = ['Zéro', 'Une', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix', 'Onze', 'Douze'];
export const enLettres = (n: number) => EN_LETTRES[n] ?? String(n);

export const realisations: Realisation[] = site.realisations ?? [];
/** Numéro d'une réalisation dans l'index (identique sur toutes les pages). */
export const rang = (r: Realisation) => num(realisations.findIndex((x) => x.slug === r.slug) + 1);
export const metaDe = (r: Realisation) => [libelleType(r.type), r.photos?.length ? nbPhotos(r.photos.length) : null].filter(Boolean) as string[];

/** Photos dans l'ordre des données ; `tete` (photo d'ouverture du cahier) passe devant. */
export function photosDe(r: Realisation, tete?: string): string[] {
  const p = r.photos ?? [];
  return tete && p.includes(tete) ? [tete, ...p.filter((x) => x !== tete)] : p;
}
export const OUVERTURE = { slug: 'annexe-brique-foncee', photo: 'photos/recadrages/annexe-02.webp' };
/** Photos qui n'apparaissent sur l'accueil que dans leur ligne ouverte. */
export const RESERVEES = ['photos/recadrages/annexe-05.webp', 'photos/neuf-01.webp'];

/** Inclus d'un service → photos qui le montrent (sur le sujet d'actifs.json). Sans entrée : ligne sans photo. */
export const MOTIFS: Record<string, RegExp> = {
  'Terrassement': /terrassement|fouilles/i,
  'égouttage': /évacuations/i,
  'Dalle en béton': /dalle de béton|treillis/i,
  'Maçonnerie': /brique|blocs/i,
  'Rénovation de grange': /grange/i,
  'Ouverture de baies': /mur porteur/i,
  'Transformations': /combles|pignon vitré/i,
  'Annexes': /annexe/i,
  'Garages': /garage/i,
  'EPDM': /toit plat/i,
  'Isolation': /isolation/i,
  'Bardage': /bardage/i,
  'carrelage': /carrelage|carrelée/i,
  'Cloisons': /enduits|plaques de plâtre/i,
  'Salle de bain': /salle de bain|douche|baignoire|vasque/i,
  'grenier': /combles|sous-pente|sous toiture/i,
  'Pavage': /pavage|pavés|allée|dallage/i,
  'Terrasse': /terrasse/i,
  'gabion': /muret|gabion/i,
  'piscine': /piscine/i,
};

/** Capacités enregistrées citées par service ; chaque libellé n'est affiché que s'il figure dans les garanties. */
const CAPACITES: Record<string, string[]> = {
  'construction-neuve': ['gros œuvre'],
  renovation: ['entreprise générale'],
  extensions: ['gros œuvre', 'entreprise générale'],
  'toiture-facade': ['toiture, étanchéité'],
  interieur: ['carrelage, marbre, pierre naturelle', 'plafonnage, cimentage, chape'],
  exterieur: ['entreprise générale'],
};
export function capacitesDe(serviceId: string): string[] {
  const texte = (site.certifications ?? []).map((g) => g.detail ?? '').join(' ');
  return (CAPACITES[serviceId] ?? []).map((c) => fr(c)).filter((c) => texte.includes(c));
}

const V = {
  h1: (n: number, commune: string | null) => `${enLettres(n)} réalisations d’une entreprise générale${commune ? ` de ${commune}` : ''}`,
  sousTitre: 'Construction neuve, rénovation, extensions et intérieurs : choisissez une ligne pour voir le chantier.',
  ouvrir: 'Ouvrir une réalisation',
  ouvrirFiche: 'Ouvrir la réalisation',
  decrire: 'Décrire mon projet',
  projetLigne: 'Votre projet',
  projetMeta: 'La prochaine ligne du registre',
  services: 'Ce que nous prenons en charge',
  methode: 'Comment un chantier se déroule',
  devisTitre: 'Et chez vous, que voulez-vous changer ?',
  devisTexte: 'Une maison, une annexe, une salle de bain : racontez-nous ce qui doit changer, avec vos mots.',
};
export const voix = Object.fromEntries(
  Object.entries(V).map(([k, v]) => [k, typeof v === 'string' ? fr(v) : v]),
) as typeof V;
