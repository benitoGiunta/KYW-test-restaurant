// Choix de photos du gabarit (vérifiés à l'œil) et état d'une photo, dérivé d'actifs.json (seule source).
import bruts from './client/actifs.json';
import { site } from './site';
import type { Realisation } from './types';

/** Chemin réel d'une photo (certaines vivent dans photos/recadrages/). */
export const photo = (nom: string): string => Object.keys(site.actifs).find((k) => k.endsWith(`/${nom}.webp`)) ?? `photos/${nom}.webp`;

const liste: any[] = Array.isArray(bruts) ? (bruts as any[]) : ((bruts as any).photos ?? (bruts as any).actifs ?? []);
const brut = (src: string) => liste.find((a) => a.fichier === src);
export const floue = (src: string) => /floue/i.test(String(brut(src)?.nettete ?? ''));
export const enCours = (src: string) => site.actifs[src]?.phase === 'en_cours';
export const largeurMax = (src: string) => site.actifs[src]?.largeur_max ?? 0;

// Vue la plus aboutie, nette d'abord : une photo floue ne sert jamais de couverture.
for (const r of site.realisations ?? []) r.photos?.sort((a, b) => Number(floue(a)) - Number(floue(b)));

// Révision finale (revue de collection) : annexe-05 ouvrait 5 accueils ; ouverture sur la grange refermée
// (chantier batiment-en-pierre, vue transformation-03 ; transformation-02 ouvre déjà d07). Portrait 677×1022,
// largeur_max 500 : la photo est posée en cadre sur l'aplat, jamais agrandie au-delà.
// Révision finale 2 (jury, F1) : la grange (ciel gris, terre et gravats) sort du héros, déjà racontée plus bas ;
// ouverture sur un ouvrage fini et lumineux, l'allée en pierre bleue le long de la façade en brique (terrasse-06,
// chantier allee-brique-orange, nette, phase fini). Recadrage 900×1022, largeur_max 700.
// Révision finale 3 (jury, F1) : le dallage faisait penser à un paveur ; ouverture sur la maison en brique à grande
// baie cintrée (neuf-01, chantier maison-brique-baie-cintree, nette, menuiseries posées), le métier d'entreprise
// générale en une image. Paysage 1600×1200, largeur_max 1200 : cadre carré ≤ 760 px, jamais agrandi.
// Correction collection (attribution unique des ouvertures, au plus 2 accueils par chantier) : neuf-01 ouvre d04 et le
// chantier de la baie cintrée a déjà deux accueils ; ouverture sur l'entrée en pierre bleue devant la façade en moellons
// (exterieur-04, chantier abords-pierre-bleue, ouvrage fini, nette, largeur_max 1500).
// Retours EG v3 (d12-01, validé) : ouverture pleine page sur la plus belle réalisation, l'annexe bardée de bois et
// sa terrasse (annexe-05, chantier annexe-bois-terrasse, ouvrage fini, nette ; recadrage 1805×984, largeur_max 1400).
export const ouverture = photo('annexe-05');
/** largeur_max de la photo d'ouverture. */
export const ouvertureMax = 1400;
/** Une photo nette par bande de service. */
// Retours EG v3 (d12-06) : l'annexe bardée ouvre l'accueil, la bande Extensions passe sur l'annexe en brique foncée
// (annexe-04, nette, largeur_max 1500) ; la terrasse surexposée (terrasse-03) laisse la place à la terrasse en dalles et
// gabions (terrasse-02, même service, nette, largeur_max 1500).
// Revue b (d12-03) : une vue nette d'ouvrage fini ou presque par service, cadrée sur le sujet (jamais de terre nue, de
// gravats ni de sol brut en grand) : maison à baie cintrée, annexe en U achevée sur pelouse, longère rénovée, toiture en
// ardoise du pignon neuf, douche vitrée, pavage en pierre bleue. Photo bornée à 50rem (BandesServices) : ×1,13 au plus.
export const bande: Record<string, string> = {
  'construction-neuve': photo('neuf-01'),
  extensions: photo('annexe-02'),
  renovation: photo('transformation-08'),
  'toiture-facade': photo('neuf-02'),
  interieur: photo('direct-2592'),
  exterieur: photo('exterieur-05'),
};
export const cadrage: Record<string, string> = {
  'construction-neuve': '50% 30%', extensions: '50% 45%', renovation: '50% 40%',
  'toiture-facade': '50% 18%', interieur: '50% 45%', exterieur: '50% 60%',
};
/** Photo de tête d'une fiche : nette et assez large pour un bandeau, sinon aucune. */
export const teteDe = (r: Realisation) => r.photos?.find((p) => !floue(p) && largeurMax(p) >= 1200) ?? null;
// Révision finale 3 : la carte de la maison ne reprend jamais la photo du héros (neuf-01 passe en dernier dans sa fiche).
for (const r of site.realisations ?? []) if (r.photos?.includes(ouverture)) r.photos.sort((a, b) => Number(a === ouverture) - Number(b === ouverture));
// Revue b (photo-repetee) : une carte de réalisation ne reprend jamais la photo d'une bande de service de l'accueil.
const enBande = new Set(Object.values(bande));
for (const r of site.realisations ?? []) if (r.photos?.some((p) => enBande.has(p)) && r.photos.some((p) => !enBande.has(p))) r.photos.sort((a, b) => Number(enBande.has(a)) - Number(enBande.has(b)));
