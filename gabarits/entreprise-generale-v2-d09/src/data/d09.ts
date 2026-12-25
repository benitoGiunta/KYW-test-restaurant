// Propre au gabarit d09 : photos de chaque triptyque (même service dans actifs.json), deux voies, légendes.
import { legendeCourte } from './legendes';
import { site } from './site';
import { enCours, libelleType, realisationsDe, servicesDe } from './metier';
import { fr } from '../lib/fr';
import type { Realisation, Service } from './types';

const chemin = (nom: string) => Object.keys(site.actifs).find((k) => k.endsWith(`/${nom}.webp`)) ?? null;

export interface Jeu { photos: [string, string, string]; dos: [string, string] }
/** Revers d'un volet : l'inclus entier du service (jamais un mot découpé dans un intitulé). */
export const mot = (t: string) => fr(t.charAt(0).toUpperCase() + t.slice(1));
type Choix = { noms: [string, string, string]; dos: [number, number] };
// Ordre des noms : volet gauche, panneau central, volet droit. `dos` : rang de l'inclus écrit au dos de chaque volet.
const CHOIX: Record<string, Choix> = {
  'construction-neuve': { noms: ['garage-piscine-06', 'neuf-08', 'neuf-04'], dos: [2, 3] },
  renovation: { noms: ['transformation-01', 'transformation-04', 'transformation-03'], dos: [0, 2] },
  extensions: { noms: ['annexe-07', 'annexe-02', 'garage-piscine-03'], dos: [0, 1] },
  'toiture-facade': { noms: ['transformation-02', 'transformation-08', 'annexe-08'], dos: [1, 2] },
  interieur: { noms: ['direct-2592', 'sanitaire-05', 'sanitaire-08'], dos: [0, 3] },
  exterieur: { noms: ['garage-piscine-08', 'exterieur-05', 'terrasse-04'], dos: [3, 2] },
};
// Ouverture : vues nettes d'ouvrages finis (marches, terrasse à pergola, terrasse dallée).
// Panneau central : terrasse-02, prévue par le cahier (directions.json) ; terrasse-03 est la photo d'ouverture de d03.
const OUVERTURE: Choix = { noms: ['exterieur-04', 'terrasse-02', 'terrasse-01'], dos: [0, 1] };

function jeu(s: Service | undefined, c: Choix | undefined): Jeu | null {
  if (!s || !c) return null;
  const photos = c.noms.map(chemin).filter((p): p is string => Boolean(p && site.actifs[p]?.services?.includes(s.id)));
  if (photos.length !== 3) return null;
  return { photos: photos as Jeu['photos'], dos: c.dos.map((i) => mot((i >= 0 && s.inclus?.[i]) || s.nom)) as Jeu['dos'] };
}
export const jeuService = (s: Service) => jeu(s, CHOIX[s.id]);

/** Photos montrées par l'accueil (ouverture et triptyques des services) : les pages intérieures les évitent. */
export const PHOTOS_ACCUEIL = new Set([OUVERTURE, ...Object.values(CHOIX)].flatMap((c) => c.noms.map(chemin)).filter((p): p is string => Boolean(p)));

// Variante « page » : le triptyque en tête de chaque page de service prend d'autres photos du même service
// (portrait en volets, paysage au centre) ; au dos, les inclus que l'accueil n'écrit pas.
const CHOIX_PAGE: Record<string, [string, string, string]> = {
  'construction-neuve': ['direct-2594', 'exterieur-08', 'garage-piscine-07'],
  renovation: ['transformation-02', 'transformation-08', 'renovation-03'],
  // direct-2593 est un recadrage d'annexe-05 : la même vue deux fois côte à côte ; annexe-01 = la même annexe en construction.
  extensions: ['annexe-01', 'annexe-05', 'annexe-04'],
  'toiture-facade': ['transformation-03', 'transformation-08', 'transformation-02'],
  interieur: ['sanitaire-04', 'sanitaire-06', 'sanitaire-07'],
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
  // Avant, pendant, après : une photo « avant travaux » ouvre le volet gauche, l'ouvrage fini au centre, le chantier à droite.
  const avant = liste.find((p) => /^avant travaux/i.test(site.actifs[p]?.sujet ?? ''));
  if (avant) {
    const fini = liste.find((p) => p !== avant && rangEtape(p) < 2) ?? liste.find((p) => p !== avant)!;
    const pendant = liste.find((p) => p !== avant && p !== fini && rangEtape(p) === 2) ?? liste.find((p) => p !== avant && p !== fini)!;
    // Lecture de gauche à droite (jury final 2, F1) : avant, pendant, après ; data-chrono garde cet ordre sous 768 px.
    return [avant, pendant, fini];
  }
  // Hors accueil d'abord (pages de service), puis terminées, puis assez larges pour le centre ; à égalité, l'ordre du dossier.
  const etroite = (p: string) => Number((site.actifs[p]?.largeur_max ?? 0) < 576);
  const vue = (p: string) => Number(Boolean(eviter?.has(p)));
  const t = [...liste].sort((a, b) => vue(a) - vue(b) || rangEtape(a) - rangEtape(b) || etroite(a) - etroite(b));
  return [t[1], t[0], t[2]];
};
const duService = (r: Realisation, s: Service) => r.photos?.filter((p) => site.actifs[p]?.services?.includes(s.id)) ?? [];

/** Triptyque d'une réalisation : trois photos d'elle, rattachées à un même service. */
export function jeuRealisation(r: Realisation, s?: Service, eviter?: Set<string>): (Jeu & { service: Service }) | null {
  const service = s ?? [...servicesDe(r)].sort((a, b) => duService(r, b).length - duService(r, a).length)[0];
  if (!service) return null;
  const photos = ordre(duService(r, service), s ? new Set([...PHOTOS_ACCUEIL, ...(eviter ?? [])]) : undefined);
  const inc = service.inclus ?? [];
  return photos ? { photos, dos: [mot(inc[0] ?? service.nom), mot(inc[1] ?? service.nom)], service } : null;
}
export const photosDe = (r: Realisation, s: Service) => duService(r, s).length;
export const realisationsDuService = (s: Service, eviter?: Set<string>) => realisationsDe(s).map((r) => ({ r, jeu: jeuRealisation(r, s, eviter), photos: duService(r, s) }));

/** Étape montrée par une photo, lue dans actifs.json : « avant travaux » (sujet), chantier en cours ou ouvrage fini. */
export const avantTravaux = (src: string) => /^avant travaux/i.test(site.actifs[src]?.sujet ?? '');
// `phase` vaut `en_cours` sur des ouvrages finis ou presque (revue de collection, F1) : état vérifié photo par photo
// le 24/12/2026. Fin de chantier = ouvrage posé, seuls les abords ou le sol restent à faire ; terminé = recadrage d'une
// photo finie (direct-2593 vient d'annexe-05). Les autres photos `en_cours` montrent bien un chantier ouvert.
const FIN_DE_CHANTIER = new Set(['neuf-01', 'neuf-02', 'neuf-03', 'neuf-07', 'neuf-08', 'direct-2594', 'transformation-03', 'transformation-08', 'sanitaire-05', 'sanitaire-06', 'sanitaire-07', 'sanitaire-08', 'renovation-01', 'renovation-02', 'renovation-04', 'exterieur-03', 'exterieur-08']);
const TERMINE = new Set(['direct-2593']);
const nomPhoto = (src: string) => src.split('/').pop()!.replace(/\.webp$/, '');
export type Etape = 'avant travaux' | 'chantier en cours' | 'fin de chantier' | 'ouvrage terminé';
export const etape = (src: string): Etape => {
  if (avantTravaux(src)) return 'avant travaux';
  const n = nomPhoto(src);
  if (TERMINE.has(n) || !enCours(src)) return 'ouvrage terminé';
  return FIN_DE_CHANTIER.has(n) ? 'fin de chantier' : 'chantier en cours';
};
/** Rang pour choisir le panneau central : terminé, puis fin de chantier, puis chantier ouvert. */
export const rangEtape = (src: string) => ({ 'ouvrage terminé': 0, 'fin de chantier': 1, 'chantier en cours': 2, 'avant travaux': 3 })[etape(src)];
/** Réalisation à laquelle appartient la photo. */
export const realisationDe = (src: string) => site.realisations?.find((r) => r.photos?.includes(src))?.titre ?? null;
/** Ce que montre la photo, lu au début de son sujet (actifs.json) : l'ouvrage et son matériau, sans la liste des détails.
 *  « Salle de bain : douche à paroi vitrée, meuble… » → « Salle de bain : douche à paroi vitrée ». */
export function sujetCourt(src: string) {
  const s = (site.actifs[src]?.sujet ?? '').replace(/^avant travaux\s*:\s*/i, '').split(/\s*;\s*/)[0];
  const [tete, ...reste] = s.split(/\s*:\s*/);
  const premier = (t: string) => t.split(/\s*,\s*/)[0];
  const c = reste.length && tete.length < 28 ? `${tete} : ${premier(reste.join(' : '))}` : premier(tete);
  return c.replace(/\s*\(.*?\)/g, '').replace(/,?\s*cadrage vertical.*$/i, '');
}
/** Légende d'une photo (jury final 2, F1) : l'ouvrage, le matériau et l'étape ; la description entière reste en alt. */
export function legende(src: string, _ouvrage?: string | null) {
  // Passe défauts communs : légende courte de métier (legendes.ts), sans état de la photo.
  return { texte: fr(legendeCourte(src, site.actifs[src]?.sujet) ?? sujetCourt(src)), realisation: realisationDe(src) };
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
