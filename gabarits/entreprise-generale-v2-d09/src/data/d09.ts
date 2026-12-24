// Propre au gabarit d09 : photos de chaque triptyque (même service dans actifs.json), deux voies, légendes.
import { site } from './site';
import { enCours, libelleType, realisationsDe, servicesDe } from './metier';
import { fr } from '../lib/fr';
import type { Realisation, Service } from './types';

const chemin = (nom: string) => Object.keys(site.actifs).find((k) => k.endsWith(`/${nom}.webp`)) ?? null;

export interface Jeu { photos: [string, string, string]; dos: [string, string] }
type Choix = { noms: [string, string, string]; dos: [number, number] };
// Ordre des noms : volet gauche, panneau central, volet droit. `dos` : rang de l'inclus écrit au dos de chaque volet.
const CHOIX: Record<string, Choix> = {
  'construction-neuve': { noms: ['garage-piscine-06', 'neuf-05', 'neuf-04'], dos: [2, 3] },
  renovation: { noms: ['transformation-03', 'transformation-04', 'transformation-07'], dos: [0, 2] },
  extensions: { noms: ['annexe-07', 'annexe-02', 'garage-piscine-03'], dos: [0, 1] },
  'toiture-facade': { noms: ['transformation-02', 'transformation-08', 'annexe-08'], dos: [1, 2] },
  interieur: { noms: ['transformation-05', 'sanitaire-06', 'sanitaire-04'], dos: [0, 3] },
  exterieur: { noms: ['garage-piscine-08', 'exterieur-04', 'terrasse-03'], dos: [3, 2] },
};
const OUVERTURE: Choix = { noms: ['exterieur-05', 'terrasse-02', 'terrasse-01'], dos: [0, 1] };

function jeu(s: Service | undefined, c: Choix | undefined): Jeu | null {
  if (!s || !c) return null;
  const photos = c.noms.map(chemin).filter((p): p is string => Boolean(p && site.actifs[p]?.services?.includes(s.id)));
  if (photos.length !== 3) return null;
  return { photos: photos as Jeu['photos'], dos: c.dos.map((i) => (i >= 0 && s.inclus?.[i]) || s.nom) as Jeu['dos'] };
}
export const jeuService = (s: Service) => jeu(s, CHOIX[s.id]);

/** Photos montrées par l'accueil (ouverture et triptyques des services) : les pages intérieures les évitent. */
export const PHOTOS_ACCUEIL = new Set([OUVERTURE, ...Object.values(CHOIX)].flatMap((c) => c.noms.map(chemin)).filter((p): p is string => Boolean(p)));

// Variante « page » : le triptyque en tête de chaque page de service prend d'autres photos du même service
// (portrait en volets, paysage au centre) ; au dos, les inclus que l'accueil n'écrit pas.
const CHOIX_PAGE: Record<string, [string, string, string]> = {
  'construction-neuve': ['direct-2594', 'exterieur-08', 'garage-piscine-07'],
  renovation: ['transformation-01', 'transformation-02', 'renovation-03'],
  extensions: ['direct-2593', 'annexe-05', 'annexe-04'],
  'toiture-facade': ['transformation-03', 'transformation-08', 'transformation-02'],
  interieur: ['direct-2592', 'sanitaire-05', 'sanitaire-08'],
  exterieur: ['terrasse-05', 'exterieur-01', 'terrasse-06'],
};
export function jeuPage(s: Service): Jeu | null {
  const accueil = CHOIX[s.id]?.dos ?? [];
  const autres = (s.inclus ?? []).map((_, i) => i).filter((i) => !accueil.includes(i));
  // Un seul inclus inédit : le second volet porte le nom du service (rang -1) ; aucun : les mêmes que l'accueil.
  const dos: [number, number] = autres.length ? [autres[0], autres[1] ?? -1] : [accueil[0] ?? -1, accueil[1] ?? -1];
  const c = CHOIX_PAGE[s.id];
  return (c && jeu(s, { noms: c, dos })) ?? jeuService(s);
}
export const serviceOuverture = site.services?.find((s) => s.id === 'exterieur') ?? null;
export const jeuOuverture = jeu(serviceOuverture ?? undefined, OUVERTURE);

/** Panneau central = photo terminée la plus large ; les volets prennent les deux suivantes. */
const ordre = (liste: string[], eviter?: Set<string>): [string, string, string] | null => {
  if (liste.length < 3) return null;
  // Hors accueil d'abord (pages de service), puis terminées, puis assez larges pour le centre ; à égalité, l'ordre du dossier.
  const etroite = (p: string) => Number((site.actifs[p]?.largeur_max ?? 0) < 576);
  const vue = (p: string) => Number(Boolean(eviter?.has(p)));
  const t = [...liste].sort((a, b) => vue(a) - vue(b) || Number(enCours(a)) - Number(enCours(b)) || etroite(a) - etroite(b));
  return [t[1], t[0], t[2]];
};
const duService = (r: Realisation, s: Service) => r.photos?.filter((p) => site.actifs[p]?.services?.includes(s.id)) ?? [];

/** Triptyque d'une réalisation : trois photos d'elle, rattachées à un même service. */
export function jeuRealisation(r: Realisation, s?: Service): (Jeu & { service: Service }) | null {
  const service = s ?? [...servicesDe(r)].sort((a, b) => duService(r, b).length - duService(r, a).length)[0];
  if (!service) return null;
  const photos = ordre(duService(r, service), s ? PHOTOS_ACCUEIL : undefined);
  return photos ? { photos, dos: [libelleType(r.type) ?? service.nom, s ? r.titre : service.nom], service } : null;
}
export const photosDe = (r: Realisation, s: Service) => duService(r, s).length;
export const realisationsDuService = (s: Service) => realisationsDe(s).map((r) => ({ r, jeu: jeuRealisation(r, s), photos: duService(r, s) }));

export function legende(src: string) {
  const sujet = (site.actifs[src]?.sujet ?? '').replace(/\s*\(visages non reconnaissables\)/, '');
  const statut = enCours(src) && !/en cours|gros œuvre|en construction|coffrage|avant travaux/i.test(sujet) ? fr(', en cours de chantier') : '';
  const realisation = site.realisations?.find((r) => r.photos?.includes(src))?.titre ?? null;
  return { texte: `${sujet}${statut}`, realisation };
}

/** Largeur d'affichage permise : les photos d'intérieur restent sous 640 px. */
export const plafondPhoto = (src: string) => {
  const max = site.actifs[src]?.largeur_max ?? 1600;
  return /\/(sanitaire|renovation|direct-2592)/.test(src) ? Math.min(max, 640) : max;
};

export const VOIES = [
  { titre: 'Construire ou agrandir', ids: ['construction-neuve', 'extensions', 'toiture-facade'] },
  { titre: fr('Rénover ou aménager'), ids: ['renovation', 'interieur', 'exterieur'] },
].map((v) => ({ titre: v.titre, services: v.ids.map((id) => site.services?.find((s) => s.id === id)).filter((s): s is Service => Boolean(s)) }));

/** Capacité entrepreneuriale enregistrée à la BCE qui correspond au service. */
export const CAPACITES: Record<string, string> = {
  'construction-neuve': 'gros œuvre',
  renovation: fr('entreprise générale ; menuiserie générale'),
  extensions: 'gros œuvre',
  'toiture-facade': fr('toiture, étanchéité'),
  interieur: fr('plafonnage, cimentage, chape ; carrelage ; installation sanitaire'),
  exterieur: fr('carrelage, marbre, pierre naturelle'),
};
