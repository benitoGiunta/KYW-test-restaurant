# Revue legacy · Grains de Folie · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site : une affiche typographique de traiteur événementiel (titres condensés géants noir et brique sur crème, slab pour les rubriques, photos en noir et blanc) qui présente cinq formules « sur devis », onze salles et deux concepts d'hiver.

Méthode : dist (09:10) postérieur à `src/` et `public/` (`find -newer` vide) et captures de `QA-revue2.md` (09:16) postérieures au dist : réutilisées (planche accueil lue). Le QA ne couvre que 3 pages sur 8 : les autres et le vrai `404.html` ont été mesurés par script maison sur serveur propre (port 4872, PID 12571, arrêté) : axe-core complet de node_modules, console, requêtes, débordement, mots coupés par `Range`, texte < 16 px, cibles < 24 px, éléments hors fenêtre, h1, 8 pages x 1440/1024/768/390/320 (40 cas) ; contraste canvas (383 nœuds à 1440, 343 à 390, après défilement) ; CLS/LCP sous CDP (CPU x4, 1,6 Mbit/s, 150 ms) en 2 passes sur 8 cas, puis 4 passes sur `salles/` ; clavier, reduced-motion, menu mobile, formulaire vide ; liens du dist ; sloplint `--url` (genre « editorial » : hypothèse, le DESIGN.md n'a pas de champ genre). Captures de fenêtre à 1440, 390 et 320 px lues sur 2 planches.

Scores /10 :
- Design 8 : identité tenue de 320 à 1440 px (planches `gdf2-pl1/pl2`), « ENGAGEMENTS » entier partout ; le hero d'accueil dépasse pourtant le pli (F2-2).
- Usabilité 8 : 0 lien mort sur 123, menu mobile à 6 liens, 1er Tab = « Aller au contenu », formulaire vide : « 2 champs sont à corriger » sans requête envoyée ; cibles de 20 px de haut sur le lien de marque (F3-1).
- Créativité 7 : parti pris typographique fort ; accueil encore maigre en images (3 photos, rangée de références en texte).
- Contenu 8 : 0 occurrence des 10 chaînes inventées de la passe 1, 0 note interne, faits conformes à `donnees.json`/dossier ; reste du « on » (F3-3) et 24 espaces avant ponctuation haute (F3-2).
- Technique 8 : build OK, 0 erreur console, 0 requête en échec, 0 débordement, 0 violation axe sur 40 cas, 0 contraste sous seuil, OG et JSON-LD sur 8 pages ; CLS mobile de `salles/` à 0,109 au premier chargement (F2-1).

## Vérification des corrections de REVISION-1
| id | verdict | preuve mesurée |
|---|---|---|
| F1-1 CLS | confirmé sur accueil et à-propos | accueil 390 : 0,005 / 0,005 (annoncé 0,006) ; à-propos 390 : 0,017 / 0,017 ; accueil et à-propos 1440 : 0,002 ; formules 390 : 0,036 ; LCP mobile 1,3 à 1,5 s. Hors liste de la révision : `salles/` 390 = 0,109 au premier chargement (F2-1) |
| F1-2 « ENGAGEMEN/TS » | confirmé | 0 mot coupé (`Range`) sur 40 cas ; capture `gdf2-apropos-1440-b` et `apropos-320-b` : mot entier |
| F1-3 textes inventés | confirmé | grep `dist/` : 0 « rythme », « décontractée », « jamais imposé », « Verrines et », « Cuisine de rue » ; « comptoir » ×2 = alt de la photo food truck, repris à l'identique du `sujet` de `photos/index.json` (légitime). Garden party et food truck : « Formule à confirmer avec l'équipe » |
| F2-1 OG + JSON-LD | confirmé | `og:image` et `ld+json` = 1 sur 8 pages, 404 comprise ; JSON-LD `CateringService` (adresse Namur, téléphone, e-mail, `areaServed`, sans horaires) conforme à `donnees.json` ; titres uniques |
| F2-2 contraste « (facultatif) » | confirmé | 0 nœud sous 4,5:1 (3:1 pour le grand texte) sur 8 pages x 2 largeurs |
| F2-3 notes internes | confirmé | 0 « site actuel », « à confirmer avec le client », « ancienneté » ; contact : une adresse (siège BCE) + « Autre numéro » |
| F2-4 photos / lieux | confirmé | `repas-table-longue` retirée ; légende salles « Une table dressée sous verrière » ; à-propos : `buffet-invites-servent` (sujet : « Invités au buffet ») |
| F2-5 accueil pauvre | partiel, comme annoncé, avec une régression | lead du hero supprimé (sloplint : plus de FAIL « 100 mots » ni « 3 blocs ») ; photo du hero 546 x 408 px (était ~330) ; mais le hero dépasse maintenant le pli (F2-2) et la rangée de références est inchangée (REFLEX 77) |
| F2-6 texte < 16 px | confirmé | 0 nœud de texte < 16 px dans `main` sur 40 cas (hors pied KYW) |
| F3-1 à F3-4 | non traités (hors liste de la révision) | voir ci-dessous |

## Findings

### F0 (bloquant) : aucun
Build OK, 0 erreur console, 0 requête en échec, 0 lien mort (123), 0 fait faux, 0 invention non marquée, 0 débordement (scrollWidth = clientWidth sur 40 cas), 0 violation axe, mention « Maquette KYW, certaines données sont illustratives », logo KYW et `noindex` sur les 8 pages.

### F1 (majeurs) : aucun

### F2 (mineurs)
- **F2-1 · CLS mobile de `/salles/` à 0,109 au premier chargement** (seuil 0,05). Preuve : 0,109 en première passe dans deux lots indépendants, puis 0,015 aux passes suivantes (4 passes : 0,109 / 0,015 / 0,015 / 0,015) ; `layout-shift` nomme `SECTION.container section` + `P.lead` (0,094) puis `BUTTON.nav__toggle` (0,015). La révision n'a mesuré ni cette page ni ses sœurs `concepts/` et `devis/` ; contact 390 : 0,034, formules 390 : 0,036 (sous le seuil mais non nuls). Correction attendue : réserver la hauteur du h1 `.fit` de `page-head` des pages Salles (même mécanisme `--k` que l'accueil) et vérifier chaque page à 390 px en première charge, viser < 0,05 partout.
- **F2-2 · Le hero d'accueil dépasse le pli.** Preuve : sloplint FAIL 44d « hero ends at 1153px » sous 1920x1080, REFLEX 44c « ends at 1017px » sous 1440x900 ; capture `gdf2-home-1440-a.png` : la photo (546 x 408) est coupée par le bas de la fenêtre à 900 px de haut. Correction : plafonner la hauteur du hero à 100svh (titre `min(k·100cqw, cap·vh)` avec un cap plus bas, ou photo `max-height` en svh avec le titre compris) pour que photo et boutons tiennent dans l'écran de 1440x900 et 1920x1080.
- **F2-3 · Rangée « Références citées » toujours sans masse** (sloplint REFLEX 77, section 100 % de large sans visuel) et 3 photos seulement sur l'accueil. Correction : rangée en deux colonnes avec corps ≥ 24 px, ou ajouter une photo de la page (11 photos d'événements inutilisées dans `photos/index.json`).

### F3 (finitions)
- **F3-1 · Cible de 207 x 20 px** (lien de marque de l'en-tête) à 768, 390 et 320 px sur 7 pages (formules, salles, concepts, contact, devis, 404 ; a-propos à 320) ; `min-height: 24px` à donner au lien.
- **F3-2 · 24 espaces ordinaires avant « : » / « ; » / « ? » / « ! »** dans le texte du `dist/` (0 U+00A0), p. ex. « Aucun prix affiché : chaque événement… » : mettre U+00A0.
- **F3-3 · Registre** : « comment on travaille » (à-propos) et « Ce qu'on met sur la table » (accueil) mêlent « on » au vouvoiement du site.
- **F3-4 · Palette** (crème, brique, tout en noir et blanc) à arbitrer avec le client (client : noir, orange, blanc cassé), non traitée, non bloquante. REFLEX 78 sloplint : titres de section à 35 px sous un hero à 84 px.

## Ce qui est bien (à ne pas casser à la révision)
1. Le correctif de CLS : 0,005 sur l'accueil mobile (0,239 avant) et 0,002 au bureau, obtenu en CSS (`--k`, `cqw`) sans changer le rendu.
2. L'honnêteté des données : aucun prix, avis ni année inventés, formules à confirmer signalées comme telles, JSON-LD sans horaires, formulaire qui n'envoie rien et le dit.
3. La base technique : 1 h1 par page, `lang="fr"`, lien d'évitement en premier Tab, menu mobile complet, reduced-motion sans texte caché (0 nœud à opacité ~0), 0 fichier > 300 Ko, 0 violation axe sur 40 cas.
