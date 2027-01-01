# Révision raw-skills · Yang Guo Fu · passe 1

Périmètre : F0, F1, F2 de REVUE-1 (les F3 ne sont pas traités). 13 corrigés, 0 refusé, 0 impossible.

| id | décision | changement (fichier) | vérification |
|---|---|---|---|
| F0-1 | corrigé | titre sans `width:130%`, corps borné par `cqi`/`svh`, retrait droit 12 % qui garde le texte hors de l'oblique (`index.astro`) | Range du titre à l'intérieur de la partie visible à 360, 390, 820, 844, 900, 1024, 1180, 1280, 1366, 1440 ; captures 900, 1024, 1440 |
| F0-2 | corrigé | « Les ingrédients se choisissent au comptoir ; le bol est pesé, 3,49 € les 100 g. » (`carte.astro`) | grep dist : « prix sont affichés » 0 |
| F1-1 | corrigé | « il se compose au comptoir. » (`malatang.astro`) | grep dist 0 |
| F1-2 | corrigé | meta description écrite à la main (`malatang.astro`) | lue dans dist |
| F2-1 | corrigé | « Dimanche : horaire non communiqué. » (`infos.astro`) | capture infos, grep « appelez avant » 0 |
| F2-2 | corrigé | détails des quatre gestes limités au dossier (`malatang.astro`) | grep « ingrédients crus », « bar à sauces » 0 |
| F2-3 | corrigé | « Prix relevés sur la commande en ligne. » : accueil, menus, suppléments, boissons | 4 occurrences dans dist |
| F2-4 | corrigé | surtitre « La vedette » retiré (`carte.astro`) | grep 0 |
| F2-5 | corrigé | interlignage des titres 1,04 à 1,08 (`global.css`, pages) | captures 390 des titres à accents |
| F2-6 | corrigé | masque et défilement portés par la liste, plus par la barre ; script adapté (`carte.astro`) | capture 390 sur « Boissons » : fond opaque, rubrique active ramenée |
| F2-7 | corrigé | marges et corps liés à la hauteur ; photo réduite si hauteur ≤ 700 px en mobile (`index.astro`) | bas du bouton / limite : 545/591 (360×640), 560/651 (390×700), 750/795 (390×844), 694/720, 728/768, 687/768, 822/900 |
| F2-8 | corrigé | `sizes` tient compte du recadrage `cover` (`index.astro`) | lecture du code ; agrandissement non remesuré |
| F2-9 | corrigé | disque et coordonnées retirés, « Ouvrir le plan » conservé (`infos.astro`, `DESIGN.md`) | captures infos 390 et 1440 |

Débordement horizontal : 0 sur l'accueil aux largeurs ci-dessus, 0 sur carte, malatang, infos à 390 et 1440.

Restes : à 844×390 (paysage), le bouton du hero reste sous le premier écran (bas à 609 px), hors des tailles citées par F2-7 ; le bouton « Commander » de l'en-tête y est visible.
Build : `scripts/q.sh revision-build pnpm build:site sites/yang-guo-fu-raw-skills`, 5 pages.
