# Revue portfolio · Le Zorba (Jambes) · passe 3
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site : une table de guinguette grecque (lin crème, rouge nappe, bleu égéen) où objets au trait et tirages de photos se déplacent comme sur une nappe, avec une carte complète et un bandeau d'état « ouvert / fermé » vivant. Identité inchangée depuis la passe 2.

Base : `REVISION-2.md` (commit a9c7e559, seuls `base.css`, `carte.astro`, `index.astro` modifiés : 3 lignes). `dist/` 21:32, `QA-revue3.md` et ses planches 21:37 (postérieurs au dist, `src/` plus ancien : réutilisés, planches accueil, carte et « 404 » lues). Mesures propres : script maison (axe-core complet de node_modules, console, requêtes, `scrollWidth`, pastilles de prix par `Range` et `getBoundingClientRect`, enfants de `main` hors fenêtre, balises), 7 pages dont `404.html` réel x 4 largeurs (1440, 390, 360, 320) = 28 cas ; mots coupés de la pastille longue à 768, 390, 375, 360, 340, 320 ; LCP/CLS mobile sous CPU x4 + 4G (2 passes) ; captures ciblées `zj-p2r-prix-1440/390.png` et du dessert à 1440 et 320 px.

## Vérification de la correction annoncée

| id | verdict | preuve |
|---|---|---|
| F1-2 prix coupés | Corrigé pour les prix numériques ; reste un défaut sur le prix long à 320 px (F2-1) | 0 pastille numérique de plus d'une ligne sur 28 cas (1440, 390, 360, 320 ; 7 pages) ; 0 pastille hors écran ; `scrollWidth` = fenêtre partout ; `zj-p2r-prix-1440.png` : « 16,00 € », « 18,00 € », « 34,00 € » sur une ligne ; capture 390 px : « 6,00 € enfant, 9,00 € adulte » entier sur 4 lignes, lisible. À 320 px (capture `zj-r3-prixlong-320`) : « enfan / t, » coupé en milieu de mot et « € » isolé, REVISION-2 annonçait 320 « sans pastille de plus de 1,6 ligne » en ne mesurant que les prix numériques |

Autres contrôles refaits : 0 erreur console, 0 requête en échec, 0 violation axe de toute gravité (28 cas, dont `404.html` réel ; le « color-contrast » du QA sur la « 404 » est la réponse brute de serve.mjs, hors site) ; 0 élément de `main` hors fenêtre ; `noindex`, mention « Maquette KYW, certaines données sont illustratives », un `h1`, un `<footer>`, un seul logo `kyw-signature`, `lang="fr"` sur les 7 pages ; LCP mobile 1 236 et 1 212 ms, CLS 0,004 ; QA : 0 erreur, 0 CLS notable, focus visible, reduced-motion 0 texte masqué. Le diff de la révision ne touche aucun texte : faits et 73 plats de la passe 2 inchangés. WARN QA « phrase répétée » (marquee d'état, horaires) et « pas de robots/sitemap » : faux positifs connus (`robots.txt`, `sitemap-0.xml` dans dist).

## Scores /10
- Design 8 : identité tenue, prix de la carte de nouveau propres (`zj-p2r-prix-1440.png`) ; la pastille de prix long en ovale de 4 lignes reste lourde.
- Usabilité 7 : navigation, réservation par téléphone, état d'ouverture justes ; prix long coupé en milieu de mot à 320 px.
- Créativité 8 : table de tirages, cris de table, bandeau d'état vivant.
- Contenu 8 : faits exacts, aucune invention ; redite sur la terrasse et apostrophes droites toujours là.
- Technique 8 : 0 erreur, 0 axe, 0 débordement, LCP 1,2 s, CLS 0,004.

## Findings

### F0 / F1
Aucun.

### F2 (mineur)
**F2-1 · Prix long coupé en milieu de mot à 320 px.** Preuve : `Range` par mot, 320 px : « enfant, » sur deux lignes (pastille de 62 px de large, « enfan / t, »), « € » isolé en 3e ligne dans « Dame blanche / Dame noire… » (`.plat__prix--long`, `src/styles/base.css`), capture `zj-r3-prixlong-320.png`. 0 mot coupé à 768, 390, 375, 360 et 340 px. Correction : sur `.plat__prix--long`, retirer `overflow-wrap: anywhere` (garder `normal`), ajouter `min-width: 5.5rem` (ou `white-space: pre-line` sur « 6,00 € / enfant, / 9,00 € / adulte » avec retour forcé entre les deux prix), et préférer `border-radius: 1.1rem` à la forme pilule pour ces deux pastilles ; contrôler ensuite à 320 px que la description du plat garde sa colonne et qu'aucun mot n'est coupé.

### F3 (finition, non traités par REVISION-2, inchangés)
- **F3-1 · Apostrophes droites** : 11 sur le texte visible (accueil 5, carte 2, histoire 1, terrasse 1, réservation 2) ; uniformiser en U+2019.
- **F3-2 · Mot italique de couleur dans chaque h2 et libellé au-dessus de chaque titre** (AI slop) : « Quand *venir* », « Dans *l'assiette* », « Fêter *un événement* » ; à rompre sur deux sections.
- **F3-3 · Photos répétées** : 3 usages de la salle sur l'accueil.
- **F3-4 · Section Avis** : mot géant « Avis » qui passe sous les cartes (`m-05-scroll.png`), 4e carte seule à gauche.
- **F3-5 · Chapeau de la carte** : « Chaque plat est servi avec une salade mixte et un accompagnement » présenté pour toute la carte (`m-01-hero.png`, `zj-p2r-prix-1440.png`).
- **F3-8 · Redite terrasse** : « menu adapté sur demande » 2 fois dans `terrasse/index.html` ; supprimer la première occurrence.

## Ce qui est bien (à ne pas casser)
1. Les prix de la carte propres sur une ligne, en pastilles corail, à toutes les largeurs : 0 coupe sur 73 plats x 4 largeurs.
2. Le bandeau d'état d'ouverture et l'identité guinguette (hero, objets au trait, table de tirages) conservés en mobile.
3. La rigueur technique et des données : 0 erreur, 0 axe, LCP 1,2 s, `noindex` + mention + logo KYW sur les 7 pages.

## Réserves de couverture
Non refaits : horloges simulées (code d'état non modifié depuis la passe 2 : 9 sur 9 justes), clavier et reduced-motion (QA-revue3 : focus visible, 0 texte masqué), contraste « à vérifier » nœud par nœud, histoire/terrasse/emporter/réservation non capturées par l'agent captures (mesurées par script). Serveur propre sur 4837 (PID 21735) arrêté.
