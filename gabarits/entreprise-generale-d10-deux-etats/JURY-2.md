# Jury 2 : entreprise-generale-d10-deux-etats (direction d10-deux-etats, passe 2)

Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : pas d'outil Agent dans cette session, le critique
n'a pas pu être un sous-agent neuf. Notation faite sur preuves seules (captures, rapports, HTML servi), sans lire le
code source, `DESIGN.md`, `JURY-1.md` ni `REVISION-1.md`. 22/12/2026, 9 pages vues.

Preuves : `.shots-entreprise-generale-d10-deux-etats-jury2/` (agent captures : `home/`, `gabarits-item/` = Réalisations,
`404/` brute ; jury : `j2-services-/` shoot complet, `j2-rapide/` pleines pages bureau 1440 et mobile 390 de
`entreprise`, `devis`, `realisations/garage-et-piscine`, `404.html`), `QA-jury2.md`, planche étalon
`/tmp/claude-0/s/467410499116/scratchpad/d10-jury2-etalon.png`.

**L'idée, lue sur les captures :** chaque chantier est montré en deux photos du même album, un état « avant » étroit
et un état « après » large, dont les largeurs s'échangent, sous un grand titre en grotesque fine ; le vocabulaire
« état » court jusqu'au devis (« Votre état actuel ») et à la 404 (« Premier état : une page. Second état : rien. »).
La lecture correspond au pitch de la direction.

**Note critique pondérée : 7,1** (0,4 × 7,0 + 0,3 × 7,0 + 0,2 × 7,5 + 0,1 × 7,0, échelle stricte)
**Estimation jury : environ 8,2** (critique + 1,1, `calibration.md`)
**Bande (estimation) :** zone Site of the Day. Seuil du run (note critique) : 8 → **non atteint**.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-01-hero` : titre une ligne ~70 px en grotesque fine, diptyque 3/12–9/12 net, légendes capitales espacées ; `home/d-03-scroll` : titre en bas à gauche, deux cadres verticaux, la meilleure frame ; palette grège + encre + olive au survol (`h-02`, `h-07`) cohérente. Retenu à 7 : `j2-rapide/d-entreprise` et `d-item` sont des listes de texte et une grille de vignettes sans composition ; `home/d-06-scroll` colonne gauche vide sur 440 px ; apostrophes droites dans « d'un bâtiment », « Préparer l'e-mail » à côté d'apostrophes courbes ; logo vert du client visible sur la photo salle de bain (`gabarits-item/d-07-scroll`, `m-05-scroll`). |
| Usabilité (30 %) | 7,0 | Nav 3 entrées + bouton « Devis » noir fixe sur toutes les pages, mobile composé (`home/m-01-hero`), lien d'évitement en premier (`keyboard.stops[0]` « Aller au contenu »), 0 axe sérieux sur accueil et Réalisations, `noHoverChange` vide sur l'accueil. Retenu à 7 : intro de l'accueil `mobile.loaderMs` 3971 ms, LCP mobile Réalisations 2860 ms, FPS défilement mobile 45 (accueil). |
| Créativité (20 %) | 7,5 | Le diptyque à largeurs échangées (`home/d-01` → `d-02` : l'arche passe de 3/12 à 9/12) porte la mise en page de l'accueil, de Réalisations et de Services, et la copie (« Poussez l'une pour regarder l'autre », 404 en deux états). Pas 8 : l'avant/après est un motif connu du secteur, et 4 fiches sur 7 (ex. `j2-rapide/d-item` Garage et piscine) perdent la signature. |
| Contenu (10 %) | 7,0 | Données client vérifiées (BCE, 2010, 2 ouvriers + 1 apprenti, zone Namur/Hainaut/Brabant wallon, 08:00–19:00), photos réelles nommées par ce qu'elles montrent, marquage « exemple » / « titre d'exemple » visible. Pas plus : fiches sans problème, idée, résultat ; « Engagements » sans une ligne d'explication (`j2-rapide/m-entreprise`). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7,5 | un h1 par page, `lang=fr`, titres uniques (`.logs/d10-jury2-rapide.log`), vraie 404 avec h1 ; WARN robots/sitemap = faux positif sous `base` |
| Animations/Transitions | 7 | volet continu entre pages (`home/d-90-transition-a..c`), survols en un seul langage (olive + soulignement qui pousse, `h-01..07`), `reduced.moving` false ; intro mobile 3,97 s |
| Accessibilité | 7,5 | 0 violation sérieuse (accueil, Réalisations), focus visible, skip link en premier, `reduced.hiddenText` 0 ; 34 contrastes « à revoir » |
| WPO | 6,5 | LCP mobile 1848 ms (accueil) mais 2860 ms (Réalisations) ; `mobile.loaderMs` 3971 ms ; page la plus lourde 1,16 Mo |
| Responsive | 7,5 | `overflowX` false partout, 0 petite cible sauf 404 brute ; « FAÇADE ET ME-/NUISERIES » coupé sur 3 lignes (`gabarits-item/m-02-scroll`) ; « : rien. » en début de ligne (`j2-rapide/m-404`) |
| Markup/Méta | 7 | titres et descriptions par page, favicon, og.jpg présent ; phrase répétée « Voir la fiche Un état comparable chez vous ? » (audit WARN) |

## Lecture étalon : `proche`

Planche : `d10-jury2-etalon.png` (à gauche `home/d-01-hero` et `home/d-03-scroll`, à droite
`captures/zzdp/desktop-frame-5.png`). À égaler : « deux temps d'un même lieu mis en relation par la composition seule,
cadres nets, écart de taille franc, titre fixe qui tient la page ».
- Composition : tenu. L'écart 3/12–9/12 est franc et les cadres sont nets ; `d-03` (titre bas gauche, deux verticales à
  droite) tient la comparaison. Mais zzdp fait de la frame une affiche (image dans l'image, pleine largeur) ; ici le
  hero reste une rangée de deux photos dans une marge.
- Typographie : zzdp pose une grotesque étendue en capitales sur l'image ; d10 a une grotesque fine bien réglée mais
  sans échelle d'affiche (titre ~70 px sur une ligne, jamais en image).
- Soin du détail : comparable ou supérieur (légendes, marquage d'exemple, survols, 404). Les photos de smartphone du
  client limitent l'impact, ce n'est pas imputable au gabarit.

## Lecture métier

- **Parcours V2 (devis)** : bouton « Devis » noir dans l'en-tête de chaque page (bureau et mobile), à 1 clic ; la page
  `devis` ouvre par « Appeler le 0479 25 26 16 » / « Écrire un e-mail », puis formulaire qualifiant (photos, type de
  travaux, commune, surface, budget, échéance, projet). Trouvable en moins de 3 s. Délai de réponse absent (absent
  aussi des données : correct de ne pas l'inventer).
- **Parcours V5 (réalisations puis contact)** : « Réalisations » en tête de nav, filtres par type, chaque bloc a
  « Un état comparable chez vous ? » vers le devis. Pas de filtre par commune (pas de commune dans les données).
- **Contenus obligatoires** : services (6, avec listes), réalisations, méthode (5 étapes, 2 marquées exemple), demande
  de devis, zone d'intervention (entreprise + FAQ), garanties (BCE, accès à la profession ; pas de décennale affirmée :
  correct). Présents.
- **Marquage** : « exemple », « titre d'exemple », « texte d'exemple », « Paires à confirmer par le client » visibles
  là où la donnée s'affiche ; mention « Maquette KYW, certaines données sont illustratives » dans chaque pied.

## Corrections, les plus rentables d'abord

1. **F2 · creativite** — 4 fiches sur 7 (`garage-et-piscine`, `abords-pierre-bleue`, `annexe-bois-terrasse`,
   `salle-de-bain-sous-toiture`) n'ont pas le diptyque : titre 40 px puis grille de 4 vignettes (`j2-rapide/d-item`).
   Ouvrir chaque fiche par un diptyque tiré de son album (garage : « Terrassement et fouilles » / « Piscine avec plage
   en dalles claires ») avec le titre à l'échelle de l'accueil.
2. **F2 · technique** — intro de l'accueil `mobile.loaderMs` 3971 ms et LCP mobile Réalisations 2860 ms : ramener
   l'entrée en volet sous 1 s sur mobile (ou la retirer quand `prefers-reduced-data`/petit écran), servir des
   `srcset` 640/960 aux photos du premier écran de Réalisations.
3. **F2 · design** — Entreprise (`j2-rapide/d-entreprise`) : trois listes de titres sans image ni texte ; donner une
   ligne sourcée à chaque engagement (ou les fusionner) et un diptyque d'atelier/chantier pour tenir le registre du
   site.
4. **F2 · design** — logo vert du client en bas à droite de la photo salle de bain (`gabarits-item/d-07-scroll`,
   `m-05-scroll`, `j2-services-/d-06`) : recadrer au-dessus du logo.
5. **F2 · design** — hero accueil (`home/d-01-hero`) : le titre reste une ligne courante au-dessus des photos ; lui
   donner l'échelle d'affiche de `d-03` (titre fixe sur 2–3 lignes à côté du diptyque) pour égaler l'étalon.
6. **F3 · design** — apostrophes droites dans « Transformation d'un bâtiment en pierre », « Préparer l'e-mail »,
   « rien n'est envoyé » : passer en ’ comme le reste.
7. **F3 · usabilite** — `gabarits-item/m-02-scroll` : légende « FAÇADE ET ME-/NUISERIES POSÉES » sur 3 lignes à
   390 px ; désactiver `hyphens` sur les légendes ou réduire le tracking mobile.
8. **F3 · design** — `home/d-06-scroll` : colonne gauche vide sur toute la hauteur de la méthode ; épingler le titre
   « Ce qui se passe entre les deux » pendant la liste.
9. **F3 · contenu** — `j2-rapide/m-404` : « Second état / : rien. » ; espace insécable avant les deux-points.
10. **F3 · contenu** — Entreprise : sous-titres redondants « Ouvriers », « Apprenti » sous « Deux ouvriers
    qualifiés », « Un apprenti » ; les retirer.

## Mesuré

LCP mobile 1848 ms (accueil), 2860 ms (Réalisations), 292 ms (404 brute) ; CLS 0–0,001 ; `mobile.loaderMs` 3971 ms
(accueil) ; FPS défilement mobile 45 / 54 / 61 ; 0 axe sérieux hors 404 brute (contraste pied KYW 4,36:1 sur la réponse
brute de `serve.mjs`) ; `overflowX` false partout ; `noHoverChange` : « Tout » (filtre actif au chargement, faux
positif probable) ; audit 0 FAIL, 4 WARN (2 robots/sitemap faux positifs, 2 phrases répétées). Non noté : la sensation
du mouvement de bascule des largeurs (vue seulement en deux états fixes `d-01`/`d-02`).

## Verdict : **A_REVISER**

Note critique 7,1 < seuil 8 (0 F0, 0 F1, étalon `proche`). Les corrections 1, 2, 3 et 5 sont celles qui peuvent faire
monter Design et Créativité.
