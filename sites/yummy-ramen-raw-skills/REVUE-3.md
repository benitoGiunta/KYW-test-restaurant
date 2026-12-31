# Revue raw-skills · Yummy Ramen · passe 3

Verdict : A_CORRIGER (0 F0, 1 F1, 1 F2, 7 F3)

Lecture en une ligne de l'idée du site : la carte numérotée du comptoir (numéros, lettres des menus, bandes verticales, anneau rouge) sert de structure au site.

## Scores /10
- Design : 7,5. Titre dégagé du disque à toutes les largeurs mesurées, carte lisible sur tablette.
- Usabilité : 6. Le filtre agit partout, mais sur les téléphones de 412 px et moins l'index collant de la carte est caché sous l'en-tête, et tout saut par l'index masque le titre de la famille.
- Créativité : 6,5. Numéros cochés au filtre et 404 « pas à la carte » propres au restaurant.
- Contenu : 8. Texte et données inchangés depuis la passe 2 (la révision n'a modifié que `global.css`).
- Technique : 7,5. 0 erreur console, 0 requête en échec, 16 liens internes sans lien mort, 0 débordement de page, noindex, mention et pied KYW sur les 5 pages.

Mesures : captures de `QA-revue3.md` (planches lues), puis scripts ciblés sur 5 pages à 390, 768 et 1440 px (axe complet), carte à 18 largeurs de 320 à 1920 px, accueil à 20 fenêtres de 320×700 à 2560×1440.

## Corrections de REVISION-2 vérifiées
| id | état | preuve |
|---|---|---|
| F1.1 carte illisible de 761 à 900 px | confirmé | 0 mot coupé (familles ouvertes) à 390, 760, 761, 768, 800, 820, 834, 900, 912, 1000, 1001, 1024, 1100, 1101, 1280, 1440, 1920 ; barre de filtre collante de 761 à 1000 ; filtre « Végétarien » : 6 lignes |
| F2.1 titre sous le disque de 1361 à 1400 px | confirmé | 0 % de « Yummy » et « Ramen » sur le disque à 1360, 1361, 1366, 1400, 1440, 1500, 1501, 1536, 1600, 1920, 2560 ; capture à 1366×768 |
| F2.2 index recouvert par les plats | confirmé | 0 px de débordement des liens d'index ; index horizontal jusqu'à 1000 px, colonne au-delà sans recouvrement |

## Findings

### F1
1. **Index de la carte caché sous l'en-tête sur téléphone (320 à 412 px).** `src/styles/global.css`, bloc `@media (max-width: 760px)` (`:root { --entete: 60px; }`) et règle `.index { top: var(--entete); z-index: 10 }` du bloc 1000 px. Sous environ 430 px l'en-tête passe sur deux rangées et mesure 105 px ; l'index reste collé à 60-120 px, sous l'en-tête (`z-index: 20`). Seuls 15 px dépassent, les pastilles (68-112 px) ne sont pas cliquables à 320, 360, 390 et 412 (`elementFromPoint`) ; elles le sont à partir de 430. Visible sur les planches QA (carte, `m-03`, `m-04` : bas de pastilles tronqué sous l'en-tête). Défaut antérieur à la révision, non vu aux passes 1 et 2. Attendu : faire correspondre `--entete` à la hauteur réelle (en-tête sur une rangée, ou `--entete: 105px` sous 430 px) ; vérifier à 320, 390, 412 après défilement.

### F2
1. **Un saut par l'index masque le titre de la famille visée, à toutes les largeurs.** `global.css:16` (`scroll-padding-top: calc(var(--entete) + 16px)`) ignore la barre collante sous l'en-tête. Après un clic sur « Accompagnements », le titre arrive à 77-140 px (390 et 760, sous l'en-tête et l'index) ou à 89-158 px (761 à 1024, sous la barre de filtre 72-138). `elementFromPoint` sur le titre ne le trouve à aucune des 7 largeurs testées (390, 760, 761, 768, 900, 1000, 1024). On lit des plats sans savoir de quelle famille ils sont. Attendu : `.famille { scroll-margin-top: … }` égal à la hauteur de la barre collante de chaque palier (environ 66 px de plus), à vérifier après F1.

### F3
1. Fondu de l'index horizontal (`mask-image`, à partir de 85 %) appliqué même quand rien ne défile : à 900 px « Boissons » (727-824, fondu dès 765) paraît à demi éteint. Retirer le masque quand la liste tient.
2. À 320 px, « Accompagnements » et « Gingembre » sont coupés en deux lignes (titre de famille et nom de plat).
3. De 761 à 1000 px l'index défile avec la page (choix annoncé) : une fois dans la liste, il faut remonter pour changer de famille.
4. Filtre « Végétarien » : 6 lignes seulement, des plats de légumes non marqués par la source ; préciser « lignes marquées végétariennes sur la carte ».
5. JSON-LD : `aggregateRating` toujours présent, ni `image` ni `menu` (non retraité).
6. axe `region` (modéré) sur `.cta-mobile`, 5 pages à 390 px.
7. Reportés de la passe 2 : photo de ramen reprise sur Le bol, adresse répétée sur Infos, « Saké Junmai Ginko » et « Bière Fugushima » à vérifier sur la carte imprimée.

Non retenus : le contraste « serious » de `QA-revue3.md` sur la 404 porte sur la 404 racine servie par `serve.mjs`, pas sur `404.html` du site ; un contraste signalé par axe sur `/carte/` à 768 (pastille 1,32:1) est pris pendant l'animation de révélation hors écran (opacité 0,18, puis 1 après défilement). Les tirets signalés par l'audit sont les demi-cadratins des horaires.

## Ce qui est bien (à ne pas casser)
- La carte en une colonne de 761 à 1000 px : noms entiers, prix alignés, filtre collant.
- L'accueil : titre et bol séparés de 320 à 2560 px.
- Base technique : aucun débordement, aucune erreur, mention, pied KYW et `noindex` sur les 5 pages.
