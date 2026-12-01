# Revue awwwards · Yang Guo Fu · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans avoir relu le DESIGN.md) : un bol de malatang composé en quatre gestes (Prendre, Piocher, Choisir, Composer), titre géant en condensé, aplats ardoise, orange et crème, compteur de geste collant, avec désormais un en-tête plein qui ne recouvre plus le contenu.

Comptes : F0 = 0, F1 = 0, F2 = 0, F3 = 4 (3 reportés de la passe 1, 1 nouveau, voir plus bas).

Preuves : `QA-revue2.md` absent (l'agent captures a échoué : `summary.json` en `shootFailed` sur la carte et la 404, seul l'accueil est capturé, 0 erreur, LCP mobile 1384 ms, CLS 0). Le dist (21:30) est postérieur à tout le `src/` modifié (21:28). Mesures faites par moi sur un serveur propre (port 4763, PID 32618, arrêté) : axe-core complet (sans `runOnly`) à 2 positions de défilement, 5 pages (accueil, carte, a-propos, reservation, vraie `404.html`) x 1440 et 390 px ; console et requêtes en échec ; débordement ; cibles < 24 px ; h1, noindex, mention, logo, JSON-LD ; texte extrait de chaque page ; 132 liens internes vérifiés dans `dist/` ; Tab et flèches sur le carrousel ; reduced-motion ; largeur naturelle des photos contre largeur affichée. Planches lues : `ygf-r2-planche-1440a.png`, `-1440b.png`, `-390.png`, `-home.png` (dans `.shots-yang-guo-fu-awwwards-revue2/`, captures sources dans `maison/`).

## Vérification des corrections annoncées (REVISION-1.md)
| id | annoncé | constaté |
|---|---|---|
| F1-1 en-tête transparent | fond plein + filet | CONFIRMÉ. `hdrBg = rgb(20, 22, 26)`, filet 1 px, hauteur 83 px (1440) et 71 px (390) sur les 5 pages. `maison/1440-poids-0.png` : nav lisible au-dessus de la bande crème, texte « 3,49 » non recouvert ; `maison/390-*` et `home/m-02`, `m-04`, `m-05` : plus aucune collision logo/titre. Le hero (`d-01-hero`, `m-01-hero`) reste complet sous l'en-tête. |
| F2-1 aria-prohibited-attr | `aria: 'none'` | CONFIRMÉ. 0 `span[aria-label]` sur 10 cas ; axe : 0 violation. Les h1 et h2 gardent leur texte (« YANG GUO FU », « LE BOL EN QUATRE GESTES »…). |
| F2-2 deux contentinfo | `<section aria-label>` | CONFIRMÉ. 1 seul `<footer>` par page (celui de `kyw-footer`), 10 cas ; 0 `landmark-no-duplicate-contentinfo`. |
| F2-3 carrousel au clavier | `tabindex="0"` + `aria-label` | CONFIRMÉ. Tab depuis « Toute la carte » arrive sur `.mur__grille`, contour orange 2 px visible, flèche droite x 2 : `scrollLeft` 0 à 274 ; 0 `scrollable-region-focusable` à 390 px. |
| F2-4 photos agrandies | `sizes` + cadre 560 px | CONFIRMÉ à 1x, partiel à 2x. Largeurs naturelles contre affichées à 1440 : 02 et 03 = 720 / 714 px (étaient 489 / 714), 05 et 07 = 576 / 560 px. Sur écran Retina les quatre photos sont encore agrandies d'environ 2 fois (voir F3-5). |
| F2-5 glose non sourcée | « plat de rue chinois originaire du Sichuan » | CONFIRMÉ. 0 occurrence d'« engourdissant » ; la phrase est celle de `dossier.md` ligne 51. |
| F3-1 majuscules du paiement | « Paiement : Visa, Mastercard, sans contact, espèces. » | CONFIRMÉ (`maison/1440-poids-0.png`). Conforme à `dossier.md` ligne 19. |

Aucune régression : 0 erreur console, 0 requête en échec, 0 débordement (scrollWidth = fenêtre sur 10 cas), 0 cible < 24 px, un seul h1, `lang="fr"`, `noindex, nofollow` (conforme au prompt § 3.3), mention « Maquette KYW, certaines données sont illustratives » et un seul logo sur les 5 pages, JSON-LD présent, 132 liens internes sans lien mort, axe 0 violation (toutes gravités) sur 10 cas, reduced-motion sans texte masqué (le seul nœud à opacité nulle est le han du rideau de chargement `curtain__han`, hors contenu). Textes : seules deux phrases ont changé depuis la passe 1 ; elles sont conformes au dossier.

## Findings restants
### F3 (finition, ne bloque pas)
- **F3-2** (reporté) Les photos 05 et 07 apparaissent deux fois sur l'accueil (étapes 3 et 4, puis cartes des bouillons). Varier avec 04 ou 06 ou assumer.
- **F3-3** (reporté) `og.png` est une capture de l'accueil (titre coupé) ; JSON-LD : `priceRange` vaut « 3,49 € les 100 g » (préférer « € ») et `name` « Yangguofu Malatang Namur » diffère du « Yang Guo Fu » du site : choisir une graphie.
- **F3-4** (reporté) « à votre rythme » est du remplissage ; le prix 13,96 € (400 g x 3,49 €) est un calcul exact mais absent du dossier (déjà noté dans ETAT.md, acceptable).
- **F3-5** (résiduel de F2-4) Écran 2x : photos des gestes 02 et 03 affichées à 714 px pour 720 px de fichier, 05 et 07 à 560 px pour 576 px. Régénérer 02 et 03 à 1440 px de large (sources de 1000 et 1920 px) ; 05 et 07 (sources 645 px) restent à leur limite.

## Ce qui est bien (à ne pas casser)
1. Le titre géant « YANG GUO FU » et la composition du hero, intacts sous l'en-tête plein (`home/d-01-hero.png`, `m-01-hero.png`).
2. Les quatre gestes avec compteur collant, répétés dans le pied de page et la 404 : signature reconnaissable, lisible à 390 px.
3. L'honnêteté du contenu (« à confirmer » le dimanche, pas d'avis ni d'e-mail inventés) et une accessibilité propre : axe à 0, carrousel utilisable au clavier.

## Hypothèses
- Le dist de `dist/yang-guo-fu/awwwards/` est celui qui a été mesuré ; il est postérieur aux modifications de `src/`.
- Les F3 de la passe 1 non traités (F3-2 à F3-4) sont hors périmètre de la révision et n'empêchent pas la publication.
- Le contraste de `.kyw-footer__note` (4,36:1 vu par QA en passe 1) ne se reproduit pas : axe complet à 0 sur les 5 pages.
