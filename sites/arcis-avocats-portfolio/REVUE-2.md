# Revue portfolio · Arcis Avocats · passe 2

Verdict : A_CORRIGER (0 F0 ; 1 F1 d'accessibilité, 4 F2, 4 F3).

Lecture en une ligne de l'idée du site : le nom ARCIS est bâti en pavés qui portent les matières et les publications, puis les pavés se détachent au défilement pour former la mosaïque de l'accueil.

Scores /10 :
- design 6 : typographie et mosaïque tenues, photos dégagées pendant la course, mais blocs noirs sans texte au repos à mi-course et mosaïque trouée en mouvement réduit (`cibles/scrub-1440-50.png`, `reduit-1440.png`).
- usabilité 7 : adresse et deux téléphones au premier écran de 320 à 1440 px, accueil recentré (4 publications), mais le retour arrière ramène en haut et le focus remontant passe sous l'en-tête à 390 px.
- créativité 7 : le nom en pavés est une idée propre au cabinet, nette à 390 et 1440 px ; il se casse entre 1100 et 1199 px (`cibles/ecran-1100x700.png`).
- contenu 8 : tout est sourcé, 30 références sur 30 retrouvées, couples avocate et matière sans écart, aucune invention.
- technique 8 : 0 erreur console, 0 lien interne mort (8 testés), 0 débordement, 0 violation axe sérieuse au repos, LCP mobile 964 ms, CLS 0.

## Corrections de REVISION-1 vérifiées

| id | résultat | preuve |
|---|---|---|
| F0-1 | tenu | `<noscript>` : nom, `tel:` et `mailto:` par avocate ; JS coupé : bouton désactivé, URL inchangée ; avec JS : `mailto:` encodé (« Zoé & fils » intact) |
| F1-1 | tenu (reste F3-a) | 1440, 1366, 1024 à 25, 50, 75, 100 % : aucune photo ni légende couverte |
| F1-2 | tenu | 390 et 360 aux mêmes positions : 0 texte couvert |
| F1-3 | tenu | 12 matières, 4 publications, tuile « Publications » |
| F1-4 | tenu pour la barre du bas (voir F1-a pour l'en-tête) | Tab avant sur les pages à 390 : rien sous la barre |
| F2-1 | tenu | « … » aux titres coupés ; accueil : titres entiers |
| F2-2 | **partiel** | correct jusqu'à 1099 px, cassé à 1100 et 1150 (F2-b) |
| F2-3, F2-4, F2-5, F2-6, F2-7 | tenus | 5 matières avec avocate nommée ; pas d'initiale à 390 ; portrait, texte, photo ; phrase coupée ; 0 cible < 44 px à 390 hors pied KYW |
| F2-8 | tenu | LCP mobile 964 ms (QA) |

## Contrôle métier et contrôles croisés (§ 9)

- Aucune ligne ALERTE. Liens avocats.be 200, polices tierces 0.
- 3 lignes §9 jugées justifiées : titre d'ouvrage « Expertise… », titre de spécialiste (fiche du cabinet et annuaire), diplôme « à finalité spécialisée ».
- Couples avocate et matière : 0 écart avec `donnees.json` (fonction publique et pénal social sans avocate, conforme).
- Tarifs : aucun montant.
- Mentions : forme, deux avocates avec barreau et BCE, adresse, `tel:`, `mailto:`, Ordres, code de déontologie, vie privée présents. Ni cookie ni stockage dans les scripts.
- Pied KYW, mention et `noindex` sur les 8 pages.
- Les WARN d'audit (phrases répétées, demi-cadratins des références, sitemap et robots) ne sont pas des défauts : `robots.txt` et `sitemap` sont dans `dist/`.

## Findings

### F0 bloquant

Aucun.

### F1 majeur

- **F1-a · Focus entièrement masqué par l'en-tête collant en remontant au clavier, à 390 px (WCAG 2.4.11).** `src/styles/base.css:16` (`.header` sticky) et `:126` (seul `scroll-padding-bottom` est posé). En Maj+Tab, le lien focalisé arrive à y = 0 à 44 px sous un en-tête de 56 px : « Voir sur une carte » (`/contact/`), « Maître Coralie Devies » (`/matieres/`) ; même relevé sur `/avocates/` (« Droit du travail ») et `/rendez-vous/`. Preuve : `cibles/majtab-contact.png` (le lien n'est pas visible). Correction : `scroll-padding-top: calc(var(--h-entete) + var(--u))` sur `html` sous 900 px, puis vérifier que les ancres (`[id]` a déjà un `scroll-margin-top`) ne sont pas décalées deux fois.

### F2 mineur

- **F2-a · Le retour arrière perd la position.** `src/engine/astro.ts:21` appelle `enter()` sans argument, donc `resetScroll()` passe aussi au retour. Mesure à la molette puis clic à la souris sur une tuile de publication : 2000 px avant, 0 après retour, à 1440 et à 390 px. Correction : passer `scrollTop: false` quand la navigation est de type `traverse` et laisser Astro restaurer la position.
- **F2-b · Le nom se casse en « ARC » puis « IS » entre 1100 et 1199 px.** Mesure : deux rangées de lettres à 1100 et 1150 px, une seule à 1200 et au-delà ; `cibles/ecran-1100x700.png`. Correction : porter le point de rupture des pavés pleins de 1099 à 1199 px (`base.css`), ou interdire le retour à la ligne des cinq lettres.
- **F2-c · Mouvement réduit : mosaïque trouée au bureau.** Les matières et publications restent dans le nom ; la mosaïque n'a plus que les photos et trois tuiles d'information : « Publications » seule sur sa rangée, trois quarts de la largeur vides, et un vide sous « Premier contact » (`cibles/reduit-1440.png`). Correction : grille propre à cet état (les trois tuiles d'information sur une rangée, ou `Publications` étirée).
- **F2-d · Pied KYW à 12 px (§ 8 : 17 px au moins, pied compris).** « Maquette KYW… » et « Réalisé par » sur les 8 pages (mesure `getComputedStyle`). Correction : surcharge locale `body .kyw-footer, body .kyw-footer * { font-size: 1.0625rem }` dans `base.css`, sans toucher `packages/`.

### F3 finition

- **F3-a** Au repos à mi-course au bureau, des rectangles noirs vides et décalés occupent la grille (`cibles/scrub-1440-50.png`, `scrub-1366-50.png`) : ils se lisent comme des tuiles cassées.
- **F3-b** À 1366x768, défilement de 315 px et arrêt de 4 s : h1 et accroche à l'opacité 0,02 alors qu'ils sont en milieu d'écran (top 305 px), 0,55 à 1440. Retarder le fondu jusqu'à leur sortie de l'écran.
- **F3-c** Reste de la passe 1, hors périmètre de la révision : axe modéré `page-has-heading-one` (1440, après défilement) et `region` sur `.coordonnees` (8 pages) ; « Matière » répété sur 12 tuiles ; « Avocate, associée fondatrice. Avocate au barreau… » ; « Posez la question à ce moment-là » ; « Contact et accès » sans information d'accès ; la 404 reprend la méta description de l'accueil.
- **F3-d** À 844x390, le h1 est sous le premier écran (le nom en pavés le remplit).

## Ce qui est bien (à ne pas casser)

1. Adresse et téléphones au premier écran à toutes les largeurs testées (320 à 1440 px) ; barre d'appel nominative au téléphone.
2. Rigueur des données et de la déontologie : titre de spécialiste cité exactement, aide juridique juste, formulaire sûr avec et sans JavaScript.
3. Les ancres depuis les pavés arrivent sous l'en-tête à 390 et 1440 px ; menu fermé par Échap ; aucun texte caché en mouvement réduit.

## Mesures

Scripts Playwright ciblés (8 pages x 1440 et 390, axe complet après défilement, premier écran, course du scrub, clavier, formulaire) ; preuves dans `.shots-arcis-avocats-portfolio-revue2/cibles/`. Le premier script a été arrêté par la limite de durée pendant le contrôle clavier du bureau, complété ensuite sur `/matieres/` et `/avocates/` (rien de masqué à 1440). Build non relancé (celui de `QA-revue2.md`, aucune source plus récente que `dist/`). Serveurs sur 4935 et 4945, arrêtés.
