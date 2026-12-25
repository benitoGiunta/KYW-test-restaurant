// Réglages propres à « Cinq engagements » : teintes, photo de chaque engagement, voix. Les faits viennent de site.ts.
import { site, e } from './site';
import { sujet, enCours } from './metier';
import actifsBruts from './client/actifs.json';
import type { Realisation } from './types';
import { fr } from '../lib/fr';

export type Teinte = 'sapin' | 'brique' | 'ardoise' | 'ocre' | 'prune' | 'olive' | 'encre';
/** Règle de couleur unique (révision 2) : une teinte = un métier (service). Un type de réalisation prend la teinte
 *  du service correspondant ; un engagement, celle du métier du chantier qui l'appuie. */
export const SERVICE: Record<string, { teinte: Teinte }> = {
  'toiture-facade': { teinte: 'sapin' }, renovation: { teinte: 'brique' }, 'construction-neuve': { teinte: 'ardoise' },
  extensions: { teinte: 'ocre' }, interieur: { teinte: 'prune' }, exterieur: { teinte: 'olive' },
};
/** Types affichés : les réalisations dont le service lié est « Aménagements extérieurs » forment leur propre type. */
export const TYPES_AFFICHES: Record<string, string> = {
  neuf: 'Construction neuve', renovation: 'Rénovation', extension: 'Extension', exterieur: 'Aménagements extérieurs', interieur: 'Aménagement intérieur',
};
export const TEINTE_TYPE: Record<string, Teinte> = {
  neuf: SERVICE['construction-neuve'].teinte, renovation: SERVICE.renovation.teinte,
  extension: SERVICE.extensions.teinte, interieur: SERVICE.interieur.teinte, exterieur: SERVICE.exterieur.teinte,
};
const parSlug = (slug: string) => site.realisations?.find((r) => r.slug === slug);
/** Type affiché d'une réalisation : « exterieur » quand toutes ses photos relèvent du seul service extérieur. */
export const typeDe = (r: Realisation) => {
  const ids = new Set((r.photos ?? []).flatMap((p) => site.actifs[p]?.services ?? []));
  return r.type === 'renovation' && ids.has('exterieur') && ![...ids].some((i) => i === 'renovation' || i === 'toiture-facade') ? 'exterieur' : (r.type ?? '');
};
const nomService = (id: string) => site.services?.find((s) => s.id === id)?.nom ?? null;

/** Chaque engagement s'appuie sur un chantier réel (photo, métier, lien) ; sa teinte est celle du métier. */
const APPUIS: { photo: string; service: string; chantier: string | null }[] = [
  { photo: 'photos/recadrages/transformation-08.webp', service: 'toiture-facade', chantier: null },
  { photo: 'photos/recadrages/transformation-03.webp', service: 'renovation', chantier: 'batiment-en-pierre' },
  { photo: 'photos/recadrages/garage-piscine-07.webp', service: 'construction-neuve', chantier: 'garage-et-piscine' },
  { photo: 'photos/annexe-07.webp', service: 'extensions', chantier: 'annexe-brique-foncee' },
  { photo: 'photos/recadrages/sanitaire-04.webp', service: 'interieur', chantier: 'salle-de-bain-sous-toiture' },
];
const PHOTOS = APPUIS.map((a) => a.photo);
export const engagements = (site.engagements ?? []).slice(0, 5).map((x, i) => {
  const a = APPUIS[i];
  const r = a.chantier ? parSlug(a.chantier) : undefined;
  return {
    ...x, rang: i, num: String(i + 1).padStart(2, '0'), teinte: SERVICE[a.service].teinte, photo: a.photo, ancre: `engagement-${i + 1}`,
    metier: nomService(a.service), metierHref: `/services/${a.service}/`,
    chantier: r ? { titre: r.titre, texte: r.texte ?? null, href: `/realisations/${r.slug}/` } : null,
  };
});

const FLOUES = new Set((actifsBruts as { fichier: string; nettete?: string | number | null }[]).filter((a) => a.nettete === 'floue').map((a) => a.fichier));
const nette = (src: string) => !FLOUES.has(src);
/** Photo prise avant les travaux (sujet « Avant travaux : … ») : jamais en couverture (revue de collection, F0). */
export const avantTravaux = (src: string) => /^avant\b/i.test(sujet(src) ?? '');
/** Le sujet décrit l'ouvrage fait (« rénovée ») : la photo compte pour « Après » et sa légende
 *  ne prend aucun suffixe « en cours » ; « posé », « terminé » retirent seulement le suffixe ; « non posées » ne compte pas. */
const dit = (src: string, mots: string) => new RegExp(`(?<!\\p{L})(?<!non )(${mots})e?s?(?!\\p{L})`, 'iu').test(sujet(src) ?? '');
export const resultatDit = (src: string) => dit(src, 'rénové|achevé|fini');
const poseDit = (src: string) => resultatDit(src) || dit(src, 'posé|terminé');
/** Couverture choisie quand la première photo finie ne montre pas le sujet (revue de collection : sous-face, portique). */
const COUVERTURE: Record<string, string> = { 'annexe-bois-terrasse': '/annexe-05.webp', 'annexe-brique-foncee': '/annexe-02.webp' };
const choisie = (r: Realisation) => { const c = COUVERTURE[r.slug]; return c ? r.photos?.find((p) => p.endsWith(c)) ?? null : null; };
/** Couverture d'une réalisation (cartes, tête de fiche) : photo choisie, sinon finie et nette, sinon l'étape la plus
 *  avancée qui n'est pas « avant travaux » (ordre du dossier). */
export const couverture = (r: Realisation): string | null => {
  const ph = r.photos ?? [];
  return choisie(r) ?? ph.find((p) => !enCours(p) && nette(p)) ?? ph.find((p) => !enCours(p))
    ?? ph.filter((p) => nette(p) && !avantTravaux(p)).at(-1) ?? ph.find((p) => !avantTravaux(p)) ?? ph[0] ?? null;
};

/** Réalisations montrées à l'accueil (« Allez voir sur nos chantiers ») : aucune n'appuie déjà un engagement. */
export const CHOIX_ACCUEIL = ['annexe-bois-terrasse', 'maison-brique-baie-cintree', 'terrasses-et-allees', 'abords-pierre-bleue'];
/** Photos déjà vues à l'accueil : les pages intérieures en montrent d'autres en premier. */
export const PHOTOS_ACCUEIL = new Set<string>([
  ...PHOTOS, ...CHOIX_ACCUEIL.map((s) => { const r = parSlug(s); return r ? couverture(r) : null; }),
].filter((x): x is string => Boolean(x)));
/** Photo d'une réalisation pour une page intérieure : finie, nette et absente de l'accueil si possible ; sinon sa
 *  couverture, même déjà vue à l'accueil (jamais une photo avant travaux ni un détail qui ne montre pas l'ouvrage). */
export const autreVue = (r: Realisation) =>
  choisie(r) ?? r.photos?.find((p) => !PHOTOS_ACCUEIL.has(p) && !enCours(p) && nette(p)) ?? couverture(r);
/** Photo de l'intercalaire d'un service (nette, absente de l'accueil) ; à défaut, la photo du service. */
export const PHOTO_SERVICE: Record<string, string> = {
  'construction-neuve': 'photos/neuf-04.webp',
  extensions: 'photos/recadrages/annexe-02.webp',
  // Révision finale 2 (F2) : la page Toiture ouvre sur une toiture finie (tuiles noires neuves), pas sur le mur bâché.
  'toiture-facade': 'photos/recadrages/transformation-08.webp',
  interieur: 'photos/recadrages/direct-2592.webp',
  exterieur: 'photos/terrasse-02.webp',
};
/** Capacités enregistrées (garanties de donnees.json) qui correspondent à chaque service : début du libellé publié. */
export const CAPACITES_SERVICE: Record<string, string[]> = {
  'construction-neuve': ['gros œuvre', 'entreprise générale'],
  renovation: ['gros œuvre', 'menuiserie et vitrerie', 'entreprise générale'],
  extensions: ['gros œuvre', 'toiture, étanchéité'],
  'toiture-facade': ['toiture, étanchéité', 'menuiserie générale'],
  interieur: ['plafonnage', 'carrelage', 'installation'],
  exterieur: ['gros œuvre', 'carrelage'],
};
/** Capacités publiées : « Enregistrées depuis … » puis la liste, et la source. */
export const capacites = (() => {
  const c = site.certifications?.find((x) => /capacit/i.test(x.nom) && x.detail?.includes(':'));
  if (!c?.detail) return null;
  const [intro, reste] = [c.detail.slice(0, c.detail.indexOf(':')).trim(), c.detail.slice(c.detail.indexOf(':') + 1)];
  return { intro, liste: reste.split(';').map((x) => x.trim()).filter(Boolean), source: c.preuve };
})();
export const capacitesDe = (id: string) =>
  capacites ? capacites.liste.filter((x) => (CAPACITES_SERVICE[id] ?? []).some((d) => x.startsWith(d))) : [];
/** Réponse de la FAQ dont la question contient le motif. */
export const reponse = (motif: RegExp) => site.faq?.find((q) => motif.test(q.q))?.r ?? null;

/** Légende d'une photo : son sujet, et « en cours » quand le chantier n'est pas fini. */
export const legendeCourte = (src: string) => {
  // Ouvrage et état : le sujet jusqu'à la première virgule, parenthèse ou point-virgule (le reste vit dans l'alt) ;
  // « en cours » seulement si le sujet ne dit pas déjà l'état (« Avant travaux », « en construction ») ; « rénovée »,
  // « posé » décrivent l'ouvrage, pas la fin du chantier : actifs.json (phase) fait foi.
  const brut = sujet(src);
  if (!brut) return null;
  const s = brut.split(/\s*[,;(]/)[0].trim();
  const etatDit = /^avant\b|en cours|en construction/i.test(s) || poseDit(src);
  return enCours(src) && !etatDit ? `${s}, en cours` : s;
};

/** Largeur affichée maximale d'une photo (consignes : largeur_max, intérieurs <= 640 px) et son ratio largeur/hauteur ;
 *  null quand la photo n'a pas besoin d'être bornée (>= 1000 px). Même règle que Photo.astro. */
export const borneDe = (src: string, max = Infinity, toujours = false) => {
  // actifs.json brut : le socle ne garde pas la hauteur source dans site.actifs.
  const a = (actifsBruts as { fichier: string; largeur_max?: number | null; largeur_source?: number; hauteur_source?: number }[]).find((x) => x.fichier === src);
  if (!a?.largeur_source || !a.hauteur_source) return null;
  const l = Math.min(a.largeur_source, a.largeur_max ?? Infinity, /\/(sanitaire|renovation)-|direct-2592/.test(src) ? 640 : Infinity, max);
  return toujours || l < 1000 ? { lmax: l, lr: +(a.largeur_source / a.hauteur_source).toFixed(4) } : null;
};

const commune = e.adresse?.commune ?? null;
export const voix = {
  h1: fr(commune ? `Construction et rénovation à ${commune}, avec passion et exigence` : 'Construction et rénovation, avec passion et exigence'),
  // Révision finale 2 (F3) : sous-titre du cahier, mot pour mot.
  sousTitre: fr('Cinq engagements de l\'entreprise, chacun illustré par ce qui se fait sur chantier.'),
  action: fr('Décrire mon projet'),
};
