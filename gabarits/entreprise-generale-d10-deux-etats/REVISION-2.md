# Révision 2 · entreprise-generale-d10-deux-etats (Deux états)

Entrée : `JURY-2.md` (7,1, A_REVISER, 0 F0, 0 F1, 5 F2, 5 F3). Corrections faites dans le système de `DESIGN.md`
(un seul verbe, basculer ; palette, typo Albert Sans et motion inchangées). Build vert (13 pages,
`scripts/q.sh d10-rev2-build2 node scripts/build-site.mjs …`), le 22/12/2026.

Preuves : `/tmp/claude-0/s/467410499116/scratchpad/r2/` (non versionné) : scripts `verif.mjs`, `verif2.mjs` (serveur
`dist/` sur 4571, arrêté), captures `d-*.png`, `m-*.png`, planches `planche-d.png`, `planche-m.png` ; journaux
`.logs/d10-rev2-verif.log`, `.logs/d10-rev2-verif2.log`.

| # | Correction | État | Preuve |
|---|---|---|---|
| 1 | **F2 · créativité** : 4 fiches sans diptyque | **fait** | `pairesFiches` (src/data/site.ts) + `paireFiche()` dans `realisations/[slug].astro` : garage (« Terrassement et fouilles » → « Piscine et plage »), abords (« Pavage devant la façade » / « Marches d’entrée »), annexe bois (« Menuiseries non posées » → « Baies et terrasse »), salle de bain (« Baignoire sous pente » / « Meuble en bois sous toiture ») ; légendes tirées des sujets, jamais « livré ». Les 7 fiches s’ouvrent par un diptyque épinglé qui bascule ; les paysages en planche affiche (voir 5). Mesure 1440×900 : h1 **93 px** sur les 4 fiches (avant ~40), diptyque 555-1407 × 100-879, `scrollWidth` 1440. `d-garage.png`, `d-abords.png`, `d-annexe-bois.png`, `d-sdb.png`. 8 variantes `-s` créées. |
| 2 | **F2 · technique** : loader mobile 3971 ms, LCP mobile Réalisations 2860 ms | **fait** | Loader jamais sous 900 px ni en `saveData` (script du `<head>`), et le nœud `#loader` est retiré avant `DOMContentLoaded` quand `sans-loader` : 390 px, accueil, `#loader` **absent** (donc `loaderMs` null). Variantes **640 px** (`*-m.webp`, 19 fichiers, 628 Ko) dans le `srcset` de chaque diptyque paysage ; premier acte de Réalisations en `critical` (plus de `loading="lazy"`, `fetchpriority="high"` sur la grande) et **préchargé** avec le même `imagesrcset`/`imagesizes` (avant : préchargement de la seule `-s`, ou rien). Mesure DPR 2 : accueil et Réalisations chargent `neuf-04-m.webp` / `neuf-01-m.webp`, préchargement `neuf-01-m.webp 640w`. LCP throttlé non remesuré (passe suivante). |
| 3 | **F2 · design** : Entreprise en listes nues | **fait** | Une ligne par engagement, reprise du site actuel du client (« Nos engagements », `client/site-actuel/page.html`) via `lignesEngagements` ; un diptyque de chantier sous l’équipe (`paireEquipe` : « Deux ouvriers aux fondations » / « Dalle coulée », même album), qui bascule à la traversée. Mesure : 6 lignes sous les titres (5 engagements + fondateur), 1 diptyque. `d-entreprise.png`. |
| 4 | **F2 · design** : logo vert du client sur la photo salle de bain | **fait** | Le filigrane « DE » est sur 7 photos (`garage-piscine-05/06/08`, `sanitaire-04/05/06/08`, relevé par planche des coins) : les 7 recadrées au-dessus (bas 15 % retiré, 1600×765 / 1600×1020 / 900×1020), `dimensions` mises à jour, variantes régénérées. Contrôle visuel des coins après recadrage : plus de logo (`c-both.png`). |
| 5 | **F2 · design** : hero de l’accueil en ligne courante | **fait** | `data-planche="affiche"` sur l’acte h1 de l’accueil et des fiches paysage (≥ 900 px, mouvement) : planche comme le portrait, titre en bas de la colonne gauche en `clamp(3rem, 19cqi, 7.5rem)`, `text-wrap: balance`, notes dessous ; diptyque 62 % sur toute la hauteur sous l’en-tête. Mesure 1440×900 : h1 **93 px sur 4 lignes** (avant ~70 px sur 1), boîte 33-522 × 440-794, diptyque 555-1407 × 100-879. `d-home.png`. |
| 6 | **F3 · design** : apostrophes droites | **fait** | 21 remplacements (valeurs de `site.ts`, FormDevis, devis, entreprise, 404, fiches). `grep` dist : « d’un bâtiment » 1, « Préparer l’e-mail » 1 sur l’accueil et sur `devis`. |
| 7 | **F3 · usabilité** : légende coupée « ME-/NUISERIES » | **fait** | Sous 900 px : `hyphens: none`, `overflow-wrap: normal`, interlettrage 0,02em, `text-wrap: balance`. Mesure 390 px : « Façade et menuiseries posées » **1 ligne**, « Coffrage de l’arche » 2 lignes sans coupure. `m-legendes.png`. |
| 8 | **F3 · design** : colonne gauche vide pendant la méthode | **fait** | Colonne du titre en `position: sticky` (`.collant`, sous l’en-tête). Mesure : titre à 200 px puis **92 px** pendant que la liste défile (-150 → 331). `d-methode2.png`. |
| 9 | **F3 · contenu** : « : rien. » en début de ligne | **fait** | Espace insécable avant les deux-points dans les deux états de la 404 (`od -c` : `302 240` avant `:`). |
| 10 | **F3 · contenu** : sous-titres « Ouvriers », « Apprenti » redondants | **fait** | Rôle masqué quand il ne fait que répéter le nom (ouvrier(s), apprenti) ; le fondateur garde le sien. |

## Non fait
Rien. Non vérifié ici (QA de la passe suivante) : LCP et `loaderMs` sous throttling, FPS, axe, ressenti du scrub dans la
planche affiche, phrase répétée « Voir la fiche Un état comparable chez vous ? » (WARN d’audit, hors liste).

## Fichiers touchés
`src/data/site.ts` (`pairesFiches`, `paireFiche`, `paireEquipe`, `lignesEngagements`, `srcsetEtat`, `sizesPaire`,
`grandeDe`, `moyenne`, dimensions, apostrophes), `src/components/{Acte,Diptyque,FormDevis}.astro`,
`src/layouts/Base.astro` (préchargement avec srcset, loader mobile), `src/pages/{index,entreprise,devis,404}.astro`,
`src/pages/realisations/{index,[slug]}.astro`, `src/styles/base.css`, `public/photos/` (7 recadrées, 8 `-s`, 19 `-m`).
