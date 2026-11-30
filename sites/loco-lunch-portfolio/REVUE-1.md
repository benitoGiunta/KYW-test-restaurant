# Revue portfolio · Loco (Loco Lunch) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une affiche de sandwicherie en aplats orange, jaune, vert et rose, titres géants, où le Club « s'empile » couche par couche pendant le défilement jusqu'à son prix, avec des étiquettes de prix collées et des polaroïds inclinés.

Méthode : `QA-revue1.md` absent (l'agent captures a échoué sur carte et 404). Utilisé : `.shots-loco-lunch-portfolio-revue1/home/` (shoot complet de l'accueil, `report.json`), captures légères des 5 autres pages (`p/<page>/d-0*.png`, `m-0*.png`, planches `p/pl-*.png`), 3 mesures Playwright ciblées en série (`p/rl1-hor-d.png`, `p/rl1-niv-d.png`, `p/rl1-equipe-d.png`), extraction du texte des 6 pages comparée à `donnees.json` et `dossier.md`. Build non relancé (`dist/` du 30/11 18:13, antérieur aux captures). Skill `jury` non lancée.

Scores /10
- Design 7,5 : palette tenue, ruptures en dents de scie, signature lisible (`d-03-scroll` Club + « 6,50 € » ; `pl-home-m` 02) ; perd des points sur deux grilles qui débordent à 1440.
- Usabilité 6 : navigation, skip link, focus visible (`invisibleFocus` 0), mais Jeudi et le tarif « Les fous » invisibles à 1440 (F1-1, F1-2) et CTA d'en-tête à 2,88:1.
- Créativité 7,5 : le plat qui s'empile est propre à Loco, pas déplaçable ; « 404 Affiche arrachée » dans la langue du site.
- Contenu 7 : carte, prix, horaires, téléphone, e-mail exacts ; ton spécifique, vouvoiement, zéro tiret cadratin ; mais du texte adressé au client fuit dans la page (F2-2) et des notes tierces non confirmées sont affichées (F2-1).
- Technique 6,5 : 0 erreur console, 0 requête en échec, 0 lien interne mort (6 pages 200), axe 0 violation, LCP mobile 1 096 ms, CLS 0,004, 60 fps ; mais débordements de grille cachés par `overflow: clip` (`scrollWidth = clientWidth` ne le détecte pas).

## Findings

### F0 bloquant : aucun
Build présent, 6 pages, `noindex, nofollow`, `lang="fr"`, un seul h1, mention « Maquette KYW, certaines données sont illustratives » et logo KYW (`Réalisé par`) sur les 6 pages, JSON-LD `Restaurant` avec adresse et horaires. Faits client conformes à `donnees.json` : 15 recettes, 3 niveaux de prix et formats wrap/sandwich/salade, 081 24 10 21, rue de Bruxelles 80, lundi-vendredi 11h-14h, Facebook et Instagram du dossier.

### F1 majeurs
- **F1-1 Carte « Jeudi » coupée par le bord de l'écran à 1440 et 1280 px** (accueil et `/commander/`). `.horaires` est `repeat(4, 1fr)` (`src/styles/base.css:182`) : le « 11h00 » géant impose un minimum de colonne de 385 px, la grille mesure 1612 px pour un conteneur de 1392 ; carte Jeudi de x = 1251 à 1636 sur un viewport de 1440 (mesuré `rl1-hor.mjs` : right = 1636 ; à 1280 : 1532 ; à 1920 : 1907, seul cas qui passe). Preuve : `p/rl1-hor-d.png` (« JEU 11h » rognée, ligne suivante Ven/Sam/Dim), `pl-commander-d` 03. Le jour d'ouverture le plus consulté n'est pas lisible et rien ne signale qu'il manque. Correction : `grid-template-columns: repeat(4, minmax(0, 1fr))` et `.horaires__jour dd` en `clamp()` calé sur la largeur de colonne (ou `repeat(auto-fit, minmax(min(100%, 14rem), 1fr))`).
- **F1-2 Niveaux de prix hors cadre à 1440 px (`/carte/`, « Trois niveaux »).** `.formules` est `repeat(3, 1fr)` (`base.css:251`) ; le « 6,50 € » en `--t-mega` fixe la colonne : mesuré `grid-template-columns: 833 833 433`, soit 2099 px pour 1392. « Les gourmands » est coupée (« 7,50 » rognée), « Les fous » (8 €) est à x = 1738 à 2172 donc invisible, la carte « L'ardoise de saison » retombe seule en dessous avec un grand vide (`p/rl1-niv-d.png`, `pl-carte-d` 03). Correction : `minmax(0, 1fr)`, prix en `clamp()` borné à la colonne (`cqw`), et vérifier 1024, 1280, 1440 et 1920. Même motif `repeat(N, 1fr)` sans `minmax(0, …)` à contrôler dans `base.css:167` (bento), `:238` (équipe), `:245` (avis), `:259` (coulisses) et `:281` (pied de page) : le bento et le pied passent à 1440, les autres sont à re-mesurer par `getBoundingClientRect().right`.

### F2 mineurs
- **F2-1 Notes tierces non confirmées présentées comme relevées sur le site** (`/loco/`, « On en parle ») : « 4,8 / 5 Restaurant Guru, 56 avis (note relevée sur le site, à confirmer) » et « 9,4 / 10 Nonoresto, 67 avis ». Le dossier dit « via WebSearch, à confirmer », pas relevé sur le site client, et le visiteur lit une note interne en 10 px. Correction : retirer les deux chiffres (note `null`) ou les marquer « illustratif » avec une source exacte ; garder la phrase qualitative (dossier « Réputation »).
- **F2-2 Texte adressé au client visible par le visiteur** : `/carte/` « Suggestions annoncées pour l'hiver sur le site actuel ; l'ardoise change avec les saisons. » (`src/data/site.ts:152`) et `/business/` « Composition et tarifs des assortiments : sur demande à Loco, aucun prix n'est affiché sur le site actuel. » ; « sur demande » est une procédure non prouvée (règle commune « procédure inventée »). Correction : « L'ardoise change avec les saisons. » et « Tarifs : voir directement avec Loco par e-mail » seulement si le dossier le dit, sinon supprimer la phrase.
- **F2-3 Mentions non prouvées par le dossier et non marquées** : badges `végé` et `épicé` (`site.ts:117, 118, 128, 140` : Bollywood, Eataly, T'chin T'chin, Patati Patata ; Eataly porte du parmesan) ; noms de niveaux « Les classiques / Les gourmands / Les fous » (`site.ts:145-147`, `donnees.json` ne parle que de « formule à 5,50 € … ») ; « Retirez ou faites-vous livrer », « à convenir avec Loco » (dossier : seulement « livraison possible »). Les allégations alimentaires sont les plus sensibles. Correction : supprimer les badges (ou les limiter à ce que le dossier affirme), marquer les noms de niveaux « illustratif » ou les remplacer par les prix seuls.
- **F2-4 Contraste du bouton « COMMANDER » de l'en-tête** : #f7f0e1 sur #f06030 = 2,88:1 à 13 px, sur les 6 pages (mesure sur `/carte/`) ; axe n'a rien levé mais `contrastNeedsReview: 62` sur l'accueil. Correction : texte #1a1512 sur l'orange (≈ 6:1) ou fond plus foncé ; relire la liste « needs review ».
- **F2-5 Loader trop long sur mobile** : `loaderMs` 4 730 ms (throttle 4x CPU / 4G, `home/report.json`) et 2 245 ms en desktop, contre 2,6 s maximum ; le LCP reste bon (1 096 ms) car l'accroche passe avant. Correction : plancher du loader ≤ 1,2 s, levé dès que police et h1 sont prêts.

### F3 finitions
- F3-1 `<title>` « Loco | Loco » sur `/loco/` ; proposer « L'histoire | Loco ».
- F3-2 Apostrophes droites : « ÇA S'EMPILE », « L'histoire » (méta description de `/loco/`), « AUJOURD'HUI » contre `’` ailleurs.
- F3-3 Trois formats d'heures : « 11h00 → 14h00 » (cartes), « 11 h à 14 h » (phrases), « 11:00 à 14:00 » (pied de page) ; unifier.
- F3-4 JSON-LD : `"acceptsReservations": null` à retirer (ou `false`, la réservation se fait par téléphone).
- F3-5 `/business/` : « RETIREZ OU FAITES-VOUS LIVRER » sur 4 lignes dans la carte 3 à 1440 (`pl-business-d` 02) ; raccourcir (« Retrait ou livraison »).
- F3-6 `/loco/` : deux cartes « Antoine » et « Clément » avec un grand cadre jaune vide et l'initiale, moitié droite de la rangée vide (`p/rl1-equipe-d.png`) ; la mention « Prépare les plats, made in Loco » répète le titre de page.
- F3-7 Galerie mobile de l'accueil : 6 images `loading="lazy"` à `naturalWidth` 0 après défilement vertical complet (`01`, `02`, `12`, `07`, `09`, `08`) ; le balayage horizontal du scroll-snap n'a pas été testé, à vérifier qu'elles se chargent bien avant d'entrer dans le champ.
- F3-8 Survol des CTA du hero (`h-01`, `h-02`) : changement en pixels sans propriété CSS détectée (`changed: []`) ; vérifier que le geste est visible. `skipLinkFirst: false` est le faux négatif connu : « Aller au contenu » est bien le premier arrêt.

## Ce qui est bien (à ne pas casser à la révision)
1. La signature « ça s'empile » : liste 01 à 05, Club en couches, prix qui claque en fin de course, tient dans la fenêtre à 1440 et à 390 (`d-03-scroll`, `pl-home-m` 02) ; reduced-motion sans texte caché (`hiddenText: 0`).
2. Rigueur du contenu client : carte de 15 recettes et trois niveaux de prix exacts, horaires, adresse, téléphone, e-mail, réseaux ; pastille « ouvert / fermé » et étiquette « aujourd'hui » ; Google Maps et `tel:` / `mailto:` corrects.
3. Hygiène technique et cohérence des 6 pages : 0 erreur console, 0 échec réseau, métas et OG uniques, 404 dessinée dans la langue du site, version mobile réellement recomposée (cartes empilées, horaires en liste, menu).
