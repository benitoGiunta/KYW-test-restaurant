# Revue portfolio · Bos Taurus · passe 2

Verdict : A_CORRIGER (0 F0, 1 F1, 2 F2, 3 F3)

Lecture en une ligne de l'idée du site : une salle de viande vue comme une cuisson, avec un thermomètre latéral qui descend de 900 °C à 20 °C au fil du défilement, sur bois sombre et cuivre puis crème, grandes photos réelles et carte en lignes de prix.

Périmètre et preuves : 5 pages (accueil, carte, maison, reservation, 404.html). `dist/` (19:54) postérieur à `src/` (17:56) et à `REVISION-1.md`, donc build à jour ; `QA-revue2.md` et ses planches (accueil, carte) lues ; mes mesures : 3 scripts maison sur `dist/` servi (port 4620, arrêté), axe-core 4.14 à 2 puis 13 positions de défilement, 1440 et 390 px, console, requêtes, débordement, landmarks, robots, mention KYW, grep du `dist/`.

## Vérification des corrections annoncées (REVISION-1)
| id | annoncé | constaté |
|---|---|---|
| F1-1 en-tête | fond 90 % + blur dès scrollY > 8 | confirmé : `rgba(0,0,0,0)` sans flou en haut, `is-solid`, fond à 0,9 et `blur(8px)` après défilement sur 5 pages, 1440 et 390 ; la couleur de fond suit la section (crème sur réservation et 404). Texte plus lisible sous l'en-tête sur `d-06-scroll` et `m-0x`. |
| F2-1 bœuf/cœur | 0 occurrence ASCII | confirmé : les seules « boeuf » restantes sont des chemins d'images ; `<title>` « Restaurant de viande de bœuf à Namur », « 12 h » au lieu de « 12H ». |
| F2-2 notes d'agence | remplacées | confirmé : « Carte du moment, prix susceptibles de changer. » visible (`m-04` carte) ; reste « droits à confirmer » dans le colophon photos (acceptable). |
| F2-3 aria-label sur `<p>` | `aria: 'none'` | confirmé : `braise.ts:231`, plus d'`aria-label` sur `.manifeste__txt`, plus de `aria-prohibited-attr`. |
| F2-4 landmarks | section Coordonnées, aside, nav | confirmé : 1 `<footer>`/contentinfo par page, 0 `landmark-no-duplicate-contentinfo`, 0 `region` sur 5 pages x 2 largeurs. |
| F2-5 origines répétées | bandeau = noms de coupes | confirmé : bandeau « Côte à l'os, Filet pur, Wagyu, Tagliata, Ribeye, Burger », clone `aria-hidden` ; les lieux ne sont plus que dans la liste. |

Constats inchangés : 0 erreur console, 0 requête en échec, 0 débordement, `lang="fr"`, un `h1` par page, `noindex, nofollow` et « Maquette KYW, certaines données sont illustratives » sur les 5 pages, 0 « — » dans le texte, titres uniques.

## Scores /10
- Design 8 : identité bois/cuivre intacte, en-tête désormais lisible ; ternie par le passage sombre vers crème (F1-1).
- Usabilité 7,5 : en-tête résolu, parcours court ; texte à 1,7 à 3:1 pendant le passage sombre vers crème.
- Créativité 8 : thermomètre et scène « cuisson » inchangés.
- Contenu 8 : français corrigé (bœuf, cœur, 12 h), plus de note d'agence, faits conformes.
- Technique 7 : build OK, 0 erreur, landmarks propres ; color-contrast serious récurrent au défilement (F1-1, F2-1).

## Findings (par gravité)

### F1 majeur
- **F1-1 Contraste insuffisant pendant la bascule sombre vers crème (~120 °C), au repos.** Mesure : axe color-contrast serious, nœuds en vue, patience de 1,8 à 4 s sans changement. Mobile 390 `/carte/` à 8/12 du défilement : 14 nœuds, minimum 1,68:1 (noms de plats, prix, note « Carte du moment… ») ; capture `m-carte8.png` : texte gris sur fond sable, titre « Les règles de la maison » et eyebrow « Table » pâles ; desktop `/maison/` à 0,4 : « Les règles de la maison » 3:1, chapeau 1,31:1 (#a26b51 sur #a9856d), paragraphe 1,47:1 ; accueil 1440 à 1/12 : mots du manifeste 2,45:1 (en vue, et non seulement en révélation). Cause probable : l'encre bascule de clair à foncé et le fond de sombre à crème à des seuils différents (`--c-bg` / `--c-ink` pilotés par la température) ; il existe une plage où les deux sont des demi-teintes. Correction attendue : faire basculer l'encre au même seuil que le fond (ou pas de fond sable intermédiaire : fondu rapide sur < 15 °C d'écart) ; objectif ≥ 4,5:1 pour le texte courant et ≥ 3:1 pour les grands titres à tout défilement au repos ; contrôle : axe à 13 positions sur accueil, carte, maison à 1440 et 390 (script de la passe 2 reproductible).

### F2 mineur
- **F2-1 Numéros de plats en cuivre sur brun : 2,4:1 en milieu de carte.** `.plat__num` (#b5703f sur #5f3b29), 1440 `/carte/` : échec à 8 positions sur 13, minimum 1,8:1 vers 7/12 ; texte de ~12 px, lu comme repère de lecture. Correction : cuivre plus clair (≥ #d9895a sur brun) ou numéros `aria-hidden` et retirés si purement décoratifs.
- **F2-2 Mots du manifeste de l'accueil : 2,45:1 en vue à 1/12.** Même cause que F1-1 mais la révélation par mot ne doit laisser que des mots en cours d'apparition ; vérifier qu'après la sortie de la section il ne reste pas de mots à #5e5650 (couleur de départ) sur #141110. Correction : état final à `#f4ede2` posé aussi si l'utilisateur quitte la section vite (`onLeave` / `onLeaveBack` : terminer la tween).

### F3 finition (non traités en révision 1, non revérifiés sauf mention)
- **F3-1 Plat de la scène « cuisson » à nommer plus neutralement** (« Filet de bœuf, tomates confites, frites », absent de `donnees.json`, étapes marquées illustratives) ; inchangé.
- **F3-2 « Fermé aujourd'hui » calculé avec `new Date()` local** (`src/motion/braise.ts:175`), inchangé ; utiliser `Intl.DateTimeFormat` avec `timeZone: 'Europe/Brussels'`.
- **F3-3 Lien « Bos Taurus » de l'en-tête à 72×18 px sur mobile**, confirmé sur 4 pages à 390 px (`small` du script) ; padding 0,4 rem.
- (F3-4 hero de `/maison/` 640 px sur 900 et F3-5 `kyw-footer__note` à 4,36:1 sur la 404, composant `packages/kyw-footer` : non revérifiés cette passe ; F3-5 à signaler au propriétaire du paquet.)

### Vérifié et non retenu
- Accueil 1440, 35 nœuds color-contrast à 0 de défilement : mots du manifeste hors écran (0 en vue) ; faux positif.
- Sur la 404 de la QA : `color-contrast` du pied KYW (F3-5), faux positif de `serve.mjs` sur la « 404 » brute déjà documenté.
- WARN robots/sitemap du QA : faux positifs connus (fichiers présents sous la base).
- Formulaire de réservation : n'envoie rien et le dit ; honnête.

## Ce qui est bien (à ne pas casser)
1. En-tête à fond progressif : transparent sur le hero, fond 90 % flouté dès le défilement, filet bas ; ne pas toucher au seuil `scrollY > 8`.
2. Exactitude des données et français : prix, horaires, adresse, Zenchef, note 4,7/160 sourcée ; « bœuf », « cœur », « 12 h » ; mention KYW, un logo, `noindex`.
3. Structure accessible propre : un seul contentinfo, landmarks aside et nav, `aria: 'none'` sur le découpage, 0 console, LCP mobile 1,1 à 1,2 s, CLS 0.
