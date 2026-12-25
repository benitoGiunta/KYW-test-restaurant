// Valeurs du bordereau, toutes lues dans les données au build (aucune valeur en dur).
import { site, e } from './site';
import { etatPhoto, sujet } from './metier';
import { fr } from '../lib/fr';

const [inscription, capacites] = site.certifications ?? [];
const net = (s: string) => s.replace(/\u00A0/g, ' ').replace(/\u202F/g, ' ');
const detail = net(inscription?.detail ?? '');
const depuis = (motif: RegExp) => detail.match(motif)?.[1]?.trim() ?? null;

export const tvaDepuis = depuis(/TVA depuis le ([^,]+)/);
export const onssDepuis = depuis(/ONSS depuis le ([^,]+)/);
export const source = inscription?.preuve ?? null;
export const nomInscription = inscription?.nom ?? null;
export const detailInscription = inscription?.detail ?? null;

/** Intitulés enregistrés : découpage de garanties[1].detail par « ; ». */
const texteCap = net(capacites?.detail ?? '');
export const capacitesDate = texteCap.match(/depuis le ([^:]+?)\s*:/)?.[1]?.trim() ?? null;
export const listeCapacites = texteCap.slice(texteCap.indexOf(':') + 1).split(';').map((x) => x.trim()).filter(Boolean);
export const sourceCapacites = capacites?.preuve ?? null;
export const nomCapacites = capacites?.nom ?? null;

export const tampons = {
  bce: e.bce ? ['BCE', e.bce] : null,
  tva: tvaDepuis ? ['TVA depuis le', fr(tvaDepuis)] : null,
  onss: onssDepuis ? ['ONSS depuis le', fr(onssDepuis)] : null,
};

/** Capacités enregistrées qui répondent à un service (choix éditorial par identifiant, intitulés lus en données). */
const LIENS: Record<string, string[]> = {
  'construction-neuve': ['gros œuvre'], renovation: ['gros œuvre'], extensions: ['gros œuvre'],
  'toiture-facade': ['toiture'], interieur: ['plafonnage', 'carrelage', 'installation'],
};
export const servicesDeCapacite = (c: string) =>
  (site.services ?? []).filter((s) => (LIENS[s.id] ?? []).some((m) => c.startsWith(m)));
export const capacitesDe = (id: string) => listeCapacites.filter((c) => (LIENS[id] ?? []).some((m) => c.startsWith(m)));

export const legendePhoto = (src: string) => {
  const s = sujet(src)?.split(/\s*;/)[0] ?? null;
  const etat = etatPhoto(src)?.toLowerCase() ?? null;
  return [s, etat && !(s ?? '').toLowerCase().includes(etat) ? etat : null].filter(Boolean).join(' · ');
};

export const numero = (n: number) => String(n).padStart(2, '0');
