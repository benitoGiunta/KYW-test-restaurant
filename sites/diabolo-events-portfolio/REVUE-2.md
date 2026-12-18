# Revue portfolio · La Piste Mettet (Diabolo Events) · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site : un « programme officiel » de course automobile en néo-brutalisme (aplats rouge, jaune, brun, titres extra-larges, ombres dures) où chaque table est une écurie et la carte se lit comme cinq virages ; identité inchangée depuis la passe 1, toujours spécifique au restaurant.

Méthode : `dist/` (13:22) identique à `sites/…/dist` (diff vide) et postérieur à `src/` (`find -newer` vide) ; captures et planches de `QA-revue2.md` (13:18, accueil, carte, 404) relues. Pages et largeurs hors QA mesurées par scripts maison sur mon port 4927 (serveur arrêté, PID 28174) : 6 pages (404.html réelle incluse) x 390/768/1024/1440/1920 = 30 cas (console, requêtes, scrollWidth, texte plus large que sa boîte, mots coupés par `Range`, `getBoundingClientRect` des enfants, axe-core complet à 390/1024/1440), scène épinglée à 3 positions x 2 fenêtres, perf CDP CPU x4 + 4G (3 passes), mouvement réduit, Tab, menu, liens internes (135) sur le `dist/`.

## Vérification des corrections de REVISION-1
| Point | Résultat | Preuve |
|---|---|---|
| F1-1 héros « METTET » | corrigé | `hero-1280/1440/1920.png` : « LA PISTE / METTET » sur 2 lignes, 0 mot coupé aux 30 cas |
| F1-2 formules 1024 / 1440 | corrigé | `e-formules-1024.png`, `e-formules-1440.png` : 3 cartes lisibles, prix 257 px dans 309 px (1024), « 44 € » sur une ligne |
| F1-3 « Arrêt au stand » | corrigé | mots coupés 0, texte dans sa boîte (script `cut`), carte 1440 sans rognage |
| F1-4 « Une tablée, un classement » | corrigé | texte jusqu'à x=691 pour une boîte à 696 (1440) ; 0 écart 768/1024/1920 ; `e-ent-h2.png` (3 lignes, « CLASSEMENT » entier) |
| F1-5 « Les fournisseurs » | corrigé | `e-fourn-h2.png` : 2 lignes « LES / FOURNISSEURS », 0 mot coupé |
| F1-6 « dès 18h00 » | corrigé | `e-horaires-1440/768.png` ; 0 `cut` sur DD aux 5 largeurs |
| F1-7 scène « Ça se raclette » | corrigé en situation | `sc-1440-20/50/80.png`, `sc-1024-*.png` : liste à gauche, assiette et prix à droite, sous-titres sous leur titre, 0 chevauchement mesuré (liste contre plat et prix, 6 positions). Limite : les 5 lignes sont déjà actives à 20 % de la scène, la progression d'allumage n'a pas été observée pas à pas |
| F2-1 chapeau rouge | corrigé | 0 `color-contrast` sur la-piste aux 3 largeurs d'axe |
| F2-2 double numérotation | corrigé | `ol.definition` : `list-style-type: none` |
| F2-3 méta carte | corrigé | « La carte de La Piste Mettet, à Mettet : … » dans `dist/…/carte/index.html` |
| F2-4 case Qualifs | corrigé | case 24 x 24, étiquette 44 px de haut (1440 et 390) |
| F2-5 aide de date | corrigé | texte « Format jj/mm/aaaa, du 19/11/2026 au 07/02/2027 » visible, `min`=2026-11-19, `max`=2027-02-07 |
| F2-6 fournisseurs | corrigé, finition restante | colonne unique à 390, « CALLEBAUT » à 356 px dans 366 px (`e-equipe-390.png`) ; les tuiles restent des aplats jaunes à une lettre (F3-6) |
| F2-7 « chrono » | corrigé | « le chrono compte pour le classement de la soirée » (phrase du client) |

## Scores /10
- Design 8 : plus aucun titre coupé ni prix débordant sur 30 cas ; la scène et les formules sont propres à 1024 et 1440.
- Usabilité 8 : premier Tab = « Aller au contenu » (4 pages), menu mobile 5 liens et fermeture à Échap, case et étiquette de 24 et 44 px, aide de date lisible.
- Créativité 8 : concept de course tenu de bout en bout (écuries, virages, Qualifs, podium).
- Contenu 7 : faits et prix exacts, une procédure non prouvée dans une méta (F1-A), répétitions d'horaires restantes (F3).
- Technique 7 : 0 erreur console, 0 requête en échec, 0 débordement, 135 liens internes sur 135 vivants, LCP mobile 932 à 944 ms (3 passes CPU x4 + 4G), mais CLS bureau 0,062 reproductible (F2-A).

## Findings

### F1 majeur
- **F1-A · Méta de la réservation : procédure « par téléphone » non prouvée.** `src/pages/reservation.astro:9` : « …en ligne, par téléphone au +32 499 47 94 95 ou par e-mail. » Le dossier (`dossier.md`, `donnees.json`) ne donne que l'inscription en ligne (« 2 à 20 pilotes ») et le numéro comme coordonnée ; aucune inscription par téléphone ni par e-mail n'y est décrite, et la page visible n'en parle pas (elle propose « Inscrire mon écurie en ligne », un numéro et « Écrire »). Une procédure déduite d'une coordonnée est une invention (leçon commune sur « par téléphone »). Correction : « …du jeudi au dimanche dès 18 h, en ligne sur le site de La Piste. » ou lister le numéro et l'e-mail comme contacts sans verbe de procédure. Vérifier aussi `og:description` de la même page.

### F2 mineurs
- **F2-A · CLS bureau 0,062 sur l'accueil (3 passes sur 3) et 0,067 sur la réservation** (seuil du prompt : 0,05). `PerformanceObserver` avec `sources` : `hero__grille` et `pastille` à ~95 ms, c'est-à-dire pendant le loader (le texte de la pastille « Ouvre à 18h00 » change de largeur au calcul de l'état par `data-ouvert` et décale la grille). Mobile : 0 (3 passes). Correction : réserver la largeur de la pastille (`min-width` en `ch` ou texte de repli de même longueur que l'état calculé), ou la faire apparaître en opacité sans changer sa boîte.
- **F2-B · Contraste des lignes inactives de la scène « Ça se raclette ».** axe `color-contrast` serious, 10 à 15 nœuds à 390, 1024 et 1440 px, uniquement avant l'entrée dans la scène (positions 0 et 15 % de la page) : `li[data-empile-item] > span / small / .num`, 2,34 à 2,59:1 (texte à `opacity: 0.32` dans `base.css:150`). Une fois la scène atteinte, 0 nœud. Correction : remonter l'opacité d'attente à 0,6 au moins (3:1 sur le brun pour ce corps) ou n'appliquer l'atténuation qu'une fois la scène visible.

### F3 finitions
- **F3-1 · Deux-points en début de ligne dans le héros** (1440 px, `hero-1440.png`) : « Le Grand Prix de la Raclette / : à table, prêts, raclez. ». `src/data/site.ts:62` : espace insécable avant « : ».
- **F3-2 · Restes de la passe 1 (non traités, hors périmètre de REVISION-1)** : phrase « Du jeudi au dimanche dès 18 h, jusqu'au 7 février » 3 fois dans le texte de l'accueil (bandeau, en-tête de menu, corps) ; « dès 18h00 » (8 occurrences sur l'accueil) contre « dès 18 h » ; apostrophes droites dans « Aujourd'hui » (accueil, réservation) et « L'histoire » (la-piste) ; « Soirée d'ouverture le jeudi 19 novembre 2026 » (date passée, en dur).
- **F3-3 · Fournisseurs** : les trois tuiles (M, F, C) sont des aplats jaunes à une lettre sans information visuelle (`e-equipe-390.png`) ; sobres mais vides, une photo ou un picto de produit les rendrait utiles.

## Vérifications sans écart
- Faits : adresse, téléphone, horaires, prix et formules non modifiés par la révision ; seule phrase de contenu touchée (chrono) conforme au site client ; « 2 à 20 pilotes » présent dans `dossier.md`.
- Obligations sur les 6 pages du `dist/` : un seul `h1`, `lang="fr"`, `noindex`, mention KYW, un seul logo `kyw-footer__logo`, JSON-LD, `og:image` ; 404.html réelle conforme (« Affiche arrachée »), 0 tiret cadratin.
- Axe complet (pas seulement graves) à 390, 1024, 1440 sur 6 pages : seule violation = F2-B ; 0 `aria-prohibited-attr`, 0 `landmark-no-duplicate-contentinfo`.
- Mouvement réduit : 0 texte masqué dans le contenu (les 6 éléments à opacité 0 sont le menu mobile fermé, `visibility: hidden`, normal). Menu mobile : `aria-expanded` true puis false à Échap.
- Faux positif écarté : `dt` des horaires (étiquette « Aujourd'hui » absolue, signalé par la révision, 4 cas à 390/768).

## Ce qui est bien (à ne pas casser)
1. Les titres XXL tiennent désormais dans leurs boîtes à toutes les largeurs : ne pas rouvrir les tailles (`display--demi`, `display--long`, `clamp()` des prix).
2. La scène épinglée en deux colonnes disjointes (liste / assiette et prix) : lisible de 1024 à 1440 px.
3. Rigueur du contenu et honnêteté des mentions « illustratif », LCP mobile à 0,9 s, 0 erreur console.
