# Revue portfolio · Loco (Loco Lunch) · passe 3
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (inchangée) : une affiche de sandwicherie en aplats orange, jaune, vert et rose, titres géants, où le Club « s'empile » couche par couche jusqu'à son prix, avec étiquettes de prix collées et polaroïds inclinés.

Méthode : `dist/` (19:00:49) postérieur à `src/` (`find -newer` vide) ; `QA-revue3.md` absent, `.shots-loco-lunch-portfolio-revue3/summary.json` n'a capturé que l'accueil (carte et 404 en `shootFailed`, Chromium fermé) : captures de l'accueil relues (`d-01-hero.png`), le reste refait par scripts maison. Serveur propre sur 4947 (PID 444, tué). Scripts : (1) 6 pages x 6 largeurs (390, 768, 1024, 1280, 1440, 1920), axe-core complet de `node_modules`, console, requêtes, enfants hors fenêtre, balises, h1 ; (2) cartes d'étapes sur 3 pages x 7 largeurs, contraste axe de l'accueil à 6 positions de défilement, reduced-motion, liens, 14 Tab ; (3) LCP, CLS, `is-loaded` sous CPU x4 + 4G lente, 2 passes, 3 pages x 2 formats ; (4) mots coupés (`Range.getClientRects`) sur 5 pages x 10 largeurs ; captures d'élément `.etapes` à 390, 360, 768, 1024. Skill `jury` non lancée.

Scores /10
- Design 7,5 : palette, ruptures et hero inchangés (`d-01-hero.png`), mais les titres d'étapes sont coupés au milieu d'un mot à 360, 390, 768, 820 px.
- Usabilité 7,5 : 0 débordement sur 36 cas, 5 liens internes OK, `tel:` et `mailto:` exacts, focus 3 px sur 14 Tab ; le parcours « commander » montre « COMMANDE / Z » sur mobile.
- Créativité 7,5 : signature « ça s'empile » intacte ; états d'attente atténués (opacité 0,32) corrects.
- Contenu 8 : 0 fait faux, 0 invention (carte, contacts, horaires, étapes confrontés au dossier lignes 16, 19, 44, 45), aucun tutoiement, aucun cadratin ; F3 de typographie inchangés.
- Technique 7,5 : 0 erreur console, 0 requête en échec, axe 0 violation sur les 5 pages + 404.html à 6 largeurs, LCP mobile 1 004 à 1 144 ms et CLS ≤ 0,035 sous throttle ; loader encore à 3,1 à 3,8 s sous throttle (1,2 s sans).

## Vérification des corrections de REVISION-2 (4 annoncées)
| Finding | Verdict | Preuve |
|---|---|---|
| F1-3 étapes B2B rognées (1024, 1280, 768) | CONFIRMÉ pour le rognage, mais a introduit F1-4 | `.etapes` : 12 cartes sur `/`, `/business/`, `/commander/` x 7 largeurs, 0 enfant hors de son `li`, 0 titre plus large que sa boîte, `right` du `li` ≤ fenêtre ; `rv3-et-business-1024.png` : « COMMANDEZ / PAR E-MAIL » et « LIVRAISON » entiers, 3 cartes dans la fenêtre. Le style en ligne est bien devenu la classe `etapes__trois` (`business.astro:24`) |
| F2-6 accueil 768, colonne « Business lunch » +48 px | CONFIRMÉ (rognage) | `/` 768 et 820 : 0 enfant hors fenêtre, 2 colonnes dans la fenêtre ; mais « CHOISISSE / Z », « TÉLÉPHON / E », « COMPOSE / Z » (`rv3-et-home-768.png`) : voir F1-4 |
| F2-7 axe `aria-prohibited-attr` + `landmark-no-duplicate-contentinfo` | CONFIRMÉ | axe complet, 5 pages + 404.html x 6 largeurs : 0 violation (0 `aria-prohibited-attr`, 0 `landmark-no-duplicate-contentinfo`, 0 `region`) ; `dist` accueil : 0 `aria-label` sur les éléments `data-split`, 1 `<footer>`, 1 `<section aria-label="Pied de page Loco">` ; 1 `h1`, `lang="fr"` partout |
| F2-5 loader | PARTIEL, comme annoncé | `is-loaded` sous CPU x4 + 4G lente : accueil 3 764 / 3 806 ms (mobile), 3 819 / 3 764 ms (bureau) ; `/business/` 3 479 / 3 423 ms ; `/carte/` 3 105 / 3 214 ms (4 350 en passe 2) ; sans throttle 1 212 ms. Gain réel de ~0,6 s, seuil 2,6 s toujours dépassé sous throttle, DCL seul à 2,0 à 2,7 s |
| Note REVISION-2 : `color-contrast` des `data-empile-item` | CONFIRMÉ non final | accueil à 6 positions de défilement : 10 nœuds (390) / 15 (1440) en attente à 0 et 0,15, puis 8, 6, 4 et **0 à 1,0** : le texte atténué (`opacity: 0.32`, `base.css:149`) s'allume au fil de la scène ; en reduced-motion tout est à 1. Pas un défaut |

## Findings

### F0 bloquant : aucun
Build présent (6 pages + 404), `noindex, nofollow`, `lang="fr"`, 1 h1, mention « Maquette KYW, certaines données sont illustratives » et logo KYW (`.kyw-footer__logo` = 1) sur 7 pages x 6 largeurs, 0 erreur console, 0 requête en échec, JSON-LD `Restaurant` avec adresse et `openingHoursSpecification`, 0 fait faux, 0 invention non marquée, 0 débordement, 0 violation axe.

### F1 majeur
- **F1-4 Titres des étapes coupés au milieu d'un mot (nouveau, effet de bord de REVISION-2).** `base.css:201` `.etapes li strong { overflow-wrap: anywhere }` (le « filet » ajouté pour F2-6) casse un mot là où la police en `font-stretch: 125%` ne tient pas. Mesure `Range.getClientRects` (mots de 4 lettres et plus, césures de trait d'union écartées) : `/` à 360 (Choisissez, téléphone, Commandez), 390 (Commandez), 768 et 820 (Choisissez, téléphone, Composez, Commandez) ; `/business/` à 360, 390, 768, 820 (Composez, Commandez, Livraison) ; `/commander/` à 360, 768, 820 (Choisissez, Réservez, téléphone, comptoir). Preuves : `rv3-planche-etapes390.png` (« COMMANDE / Z PAR E-MAIL » à 390 sur `/business/` et sur l'accueil, « CHOISISSE / Z » et « TÉLÉPHON / E » à 360), `rv3-et-business-768.png` (« COMPOSE / Z », « COMMAN / DEZ PAR », « LIVRAISO / N »), `rv3-et-home-768.png`. Les mêmes titres ne sont pas coupés à 1024 et plus. Correction attendue : retirer `overflow-wrap: anywhere` (`normal`), borner la taille des titres au conteneur de la carte (`container-type: inline-size` sur le `li` ou la colonne texte, `font-size: clamp(0.8rem, 8cqw, var(--t-l))` pour que « COMMANDEZ » tienne en une ligne), plutôt que de couper les lettres ; vérifier 360, 390, 768, 820, 900 avec le même script (0 mot coupé hors trait d'union).

### F2 mineur
- **F2-5 résiduel Loader** (voir tableau) : 3,1 à 3,8 s jusqu'à `is-loaded` sous CPU x4 + 4G lente, contre un seuil de 2,6 s (1,2 s sans throttle, LCP 1,0 à 1,1 s non touché). Déjà qualifié « plancher réseau/CPU » par REVISION-2 : accepté en l'état, sans nouvelle correction demandée sauf allègement du JS (module de 2,3 s sous throttle).

### F3 finitions (hors liste de révision, non traitées, inchangées depuis la passe 2)
- F3-1 `<title>` « Loco | Loco » sur `/loco/`.
- F3-2 Apostrophes droites : 8 sur l'accueil (« Ça s'empile », « Aujourd'hui »), 7 sur `/commander/`, 1 sur `/loco/` (« L'histoire »), contre `’` ailleurs.
- F3-3 Trois formats d'heures : « 11h00 », « 11 h à 14 h », « 11:00 à 14:00 ».
- F3-4 JSON-LD `"acceptsReservations": null` sur 6 pages (à retirer).
- F3-5 À 768 px, la navigation passe à la ligne (« LA CARTE », « BUSINESS LUNCH » sur 2 lignes, `rv3-et-business-768.png`).
- F3-6 Cartes équipe `/loco/` : cadre jaune vide avec initiale (non revérifié en capture cette passe).
- F3-7 Les titres d'étapes de `/business/` tombent à 14 px à 768 et 20 px à 1024 (`clamp(0.8rem, 2cqw, …)`, `base.css:200`) contre 31 et 35 px sur `/commander/` à la même largeur : incohérence de hiérarchie ; se règle avec F1-4.
- Faux positifs à ne pas corriger : « 404 » du serveur de test pour `/kyw/` (dossier d'assets, pas une page), `h3` « T'chin T'chin » (nom réel du plat), `skipLinkFirst: false` (premier Tab = « Aller au contenu », vérifié), `shootFailed` de la carte et de la 404 dans `summary.json` (Chromium fermé).

## Ce qui est bien (à ne pas casser)
1. La signature « ça s'empile » (états atténués puis allumés, 0 contraste en fin de scène, reduced-motion sans texte caché sur 5 pages) et le hero (`d-01-hero.png`) tiennent.
2. Les corrections de passe 1 et 2 tiennent : cartes d'horaires, niveaux de prix, étapes sans rognage de 390 à 1920 px, axe à 0 sur toutes les pages.
3. Rigueur du contenu client : carte, contacts, horaires, liens (`tel:`, `mailto:`, Facebook, Instagram, itinéraire) exacts, 404 dessinée, LCP mobile ~1,1 s sous throttle, CLS ≤ 0,035.
