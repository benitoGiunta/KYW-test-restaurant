# Jury 2 · entreprise-generale-d12-maison-thermique (« Enveloppe tracée »)

Estimation, sans lien avec Awwwards. **Auto-notation** (`self`) : la session de jury n'a pas d'outil Agent, le critique
n'a donc pas pu être un sous-agent neuf. Notation faite sur les seules preuves (captures et mesures), sans lire le code
source, `DESIGN.md` ni les jurys et révisions précédents. Ce juge n'a pas construit le site. 7 pages, 22/12/2026.

Preuves : `.shots-entreprise-generale-d12-maison-thermique-jury2/` (`home`, `gabarits-item` = `/postes/`, `devis`,
`realisations`, `tva-et-demarches`, `vrai-404` = `404.html`, `404` = réponse brute de serve.mjs), audit
`.logs/entreprise-generale-d12-maison-thermique-jury2-audit.log`. Ajouts de ce jury : `devis`, `realisations`,
`tva-et-demarches` et `vrai-404` (shoot.mjs une page à la fois, port 4523) ; `signature/` (script Playwright ciblé :
0, 1, 2 et 4 postes cochés à 1440 et 390, puis clic sur le bouton devis ; 0 erreur console) ; planche étalon
`signature/etalon-planche.png`.

## Score card

**L'idée, telle que lue :** une maison en coupe dont on coche les postes (toiture plate, murs, sols, combles) ; un trait
rouge les entoure, ferme l'enveloppe et transporte le choix jusqu'à la demande de devis.

**Note pondérée du critique : 7,7** (0,4 × 7,5 + 0,3 × 8,0 + 0,2 × 8,0 + 0,1 × 7,0, échelle stricte)
**Estimation jury : environ 8,8** (critique + 1,1, écart mesuré sur deux Sites of the Day)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | `home/d-01-hero` : affiche forte, coupe au trait brun sur rose pâle, titre grotesque gras en 3 lignes, 4 cases numérotées en mono : système typographique net (grotesque + mono pour légendes, `realisations/d-03` « Construction neuve », `home/d-03` « Isolation de façade en cours »). `signature/d-4-quatre-postes` : trait minium à halo léger, intérieur teinté, pastilles rouges, bouton passé au rouge : l'état le plus fort du site. Détails dessinés : survols (`home/h-01..07`), 404 (`vrai-404/d-01` « Rien à isoler ici, pas même une page. » avec la coupe), légendes. Pertes : `home/d-07` et `devis/d-04` laissent une colonne gauche vide sur toute la hauteur du formulaire ; `/postes/` répète quatre fois la même coupe pleine à la même échelle (`gabarits-item/d-01..d-06`, `m-02..m-05`) ; `tva-et-demarches/d-01..03` est une liste à trois lignes sans rien du système ; « Choose Files / No file chosen » en anglais (`home/d-07`, `devis/m-04`). |
| Usabilité (30 %) | 8,0 | Orientation immédiate : la question est le titre, l'outil est l'ouverture (`home/d-01`, `m-01` : titre, coupe, 4 cases en 2 × 2 et bouton dans 390 × 844). Compteur sur « Devis » dans l'en-tête (`signature/d-2`, `m-4` : « Devis 4 »), choix transporté sur `/devis/` (`signature/d-5-apres-devis` : « Quatre postes choisis : l'enveloppe est fermée », cases cochées). Lien d'évitement en premier (`keyboard.stops[0]` « Aller au contenu »), focus visibles (`k-*`), 60 fps (`mobile.scrollFps` 59 à 61), réduit : `hiddenText` 0, rien ne bouge. Pertes : LCP mobile 2 908 ms sur `/realisations/`, `mobile.settledMs` 4 565 ms à l'accueil ; formulaire de devis d'un seul tenant (pas d'étapes) et sans délai de réponse. |
| Créativité (20 %) | 8,0 | Le concept vient du métier (l'enveloppe thermique) et tient d'un bout à l'autre : choix = tracé = demande (`signature/*`), fiches de réalisation avec petite coupe « Postes visibles » (`realisations/d-02`, `d-03`), transition de page par un trait rouge qui balaie la coupe (`gabarits-item/d-90-transition-b`), 404 dans le ton. Pertes : au repos et avant le premier clic, la coupe est pâle et rien ne montre le trait (`home/d-01`, `desktop.idleMotion` false) ; `/postes/` n'ajoute rien au geste de l'accueil. |
| Contenu (10 %) | 7,0 | Données réelles et précises : BCE 0886.342.250, accès à la profession depuis 2010 avec la liste des capacités, 25 ans d'expérience, téléphone, adresse, zone (`home/d-06`, `devis/d-01`) ; photos de chantier réelles. Marquage honnête (« titre d'exemple », « exemple », « information d'exemple »). Pertes : titres de réalisations, 3 étapes sur 5 de la méthode et toute la page TVA sont marqués d'exemple ; pas de délai de réponse ; phrase répétée 3 fois sur `/realisations/` (audit WARN « Postes visibles : murs et bardage. »). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | Audit 0 FAIL ; titres uniques par page (« Les postes \| Entreprise Depasse », « Devis et contact \| … ») ; vraie 404 avec h1 (`vrai-404/d-01`). WARN robots/sitemap = faux positif sous `base` (`robots.txt`, `sitemap-index.xml` présents dans `dist/gabarits/…/`). |
| Animations/Transitions | 8 | Transition continue par trait (`gabarits-item/d-90-a..c`, `d-91`, `d-92`) ; tracé par poste (`signature/d-1` à `d-4`) ; `hover.noHoverChange` et `colorOnly` vides sur les 6 pages ; survols : bouton rempli au minium, trait tiré sous les liens, carte de service teintée et soulignée (`home/h-*`). |
| Accessibilité | 8 | `a11y.serious` 0 sur les 6 pages du site ; lien d'évitement en premier ; focus visibles ; réduit sans texte caché. (La violation de contraste du dossier `404/` est la page brute de serve.mjs, hors site.) |
| WPO | 7 | LCP mobile : accueil 1 100 ms, `/devis/` 1 204 ms, `/tva/` 916 ms, 404 956 ms, `/postes/` 2 016 ms, `/realisations/` 2 908 ms (> 2,5 s) ; page la plus lourde `/realisations/` 2,4 Mo dont 2,34 Mo d'images ; JS 10 Ko gz ; CLS 0 partout ; pas de chargeur. |
| Responsive | 8 | `overflowX` false partout, `smallTargets` vide sur les pages du site ; accueil mobile composé (cases 2 × 2, `m-01`), filtres de réalisations en pastilles (`realisations/m-01`). |
| Markup/Méta | 8 | Audit 0 FAIL ; `og.jpg` présent ; `noindex` et mention « Maquette KYW, certaines données sont illustratives » sur les 6 pages ; pied KYW présent (`home/d-07`). |

## Lecture étalon (`palaraiffeisen`, `desktop-frame-4`)

Planche : `.shots-entreprise-generale-d12-maison-thermique-jury2/signature/etalon-planche.png` (gauche : accueil à 4
postes cochés ; droite : l'étalon). L'étalon pose un seul cadre rouge néon, net, sur blanc pur, face à une typographie
pochoir monumentale : deux objets, beaucoup de vide. Le gabarit a le même trait franc, rouge, au halo retenu, jamais flou,
et il le relie à un sens (l'enveloppe du logement) et à un geste du visiteur, ce que l'étalon n'a pas. Il cède sur deux
points : la typographie (grotesque sobre, juste, mais sans la présence de la pochoir) et la densité (titre, chapeau,
quatre cases, statut et bouton autour de la coupe : moins de silence que l'étalon). **Verdict : `proche`.**

## Lecture métier

- **Parcours principal V2 (devis)** : trouvable en moins de 3 s (la question est le titre, les cases et « Demander un
  devis » sont dans le premier écran, `home/d-01`, `m-01`) et à 1 clic de chaque page (bouton « Devis » de l'en-tête sur
  les 6 pages, avec compteur ; lien « Demander un devis » au pied). Le choix est conservé jusqu'au formulaire
  (`signature/d-5`, `m-5`). V5 (réalisations) : à 1 clic dans la navigation, filtres par type.
- **Contenus obligatoires** : services (4 postes + 5 prestations 05 à 09, `home/d-02`) ✓ ; réalisations (7 fiches
  filtrables par type avec photos, `realisations/*`) ✓ partiel (ni commune, ni année, ni surface, faute de données :
  acceptable) ; méthode (5 étapes, `devis/d-05`) ✓ ; demande de devis (travaux, commune, surface, budget, échéance,
  pièces jointes, téléphone) ✓ mais sans étapes et **sans délai de réponse** ; zone d'intervention ✓ (liste, sans rayon) ;
  garanties et conformité ✓ (BCE, TVA, accès à la profession ; pas de décennale affichée, ce qui est juste sans preuve).
- **Marquage des données d'exemple** : présent là où elles s'affichent (« titre d'exemple » sous chaque titre de
  réalisation, « exemple » sur 3 étapes, « information d'exemple » sur les 3 rubriques TVA). Rien d'inventé non marqué
  relevé.

## Corrections, les plus rentables d'abord

1. **F2 · design** · `home/d-07`, `devis/d-04` : sous le bloc contact, la colonne gauche reste vide sur toute la hauteur
   du formulaire (≈ 900 px à 1440). Rendre la colonne gauche collante (contact + garanties) et y ajouter une petite
   coupe qui montre les postes choisis tracés : la composition tient et la signature accompagne la demande jusqu'au bout.
2. **F2 · creativite** · `home/d-01` : avant le premier clic, la coupe est pâle et le trait rouge n'apparaît nulle part ;
   un visiteur qui ne coche rien ne voit pas l'idée. Donner un aperçu du trait au survol ou au focus d'une case et d'une
   pastille (contour partiel en pointillé minium sur la couche visée), sans démonstration automatique.
3. **F2 · design** · `gabarits-item/d-01..d-06`, `m-02..m-05` : la même coupe entière revient quatre fois à la même
   échelle. Cadrer chaque coupe sur sa couche (gros plan de l'acrotère pour la toiture plate, du mur pour le bardage,
   de la dalle pour les sols, du rampant pour les combles) ou garder une seule coupe collante qui trace le poste lu.
4. **F2 · usabilite** · `devis/d-01..d-04`, `m-02..m-04` : formulaire d'un seul tenant et aucun délai de réponse
   (exigé par la fiche métier). Découper en 3 étapes (postes et travaux, lieu-surface-budget-échéance, coordonnées et
   pièces) avec la progression portée par le trait, et afficher un délai de réponse marqué d'exemple s'il n'est pas prouvé.
5. **F2 · technique** · `realisations/report.json` `mobile.vitals.lcpMs` 2 908 ms ; audit : 2,34 Mo d'images sur la page.
   Servir les photos en `srcset`/`sizes` (480, 800, 1200 px, AVIF ou WebP) et ne charger en priorité que la première.
6. **F3 · contenu** · `home/d-07`, `devis/m-04` : le champ fichier natif affiche « Choose Files / No file chosen » en
   anglais. Masquer l'input natif derrière un libellé français (« Joindre des photos ou des plans ») et afficher le nom
   du fichier choisi.
7. **F3 · contenu** · audit WARN `/realisations/` : « Postes visibles : murs et bardage. » répété 3 fois. Rendre les
   postes visibles en étiquettes (01, 02…) liées à la petite coupe plutôt qu'en phrase.
8. **F3 · design** · `tva-et-demarches/d-01..d-03` : page en liste de trois rubriques sans aucun élément du système.
   Rattacher chaque démarche aux postes concernés (numéros 01 à 04 en pastilles, ou une petite coupe tracée) pour que
   la page appartienne au site.

## Mesuré

LCP mobile : 1 100 (accueil), 2 016 (postes), 1 204 (devis), 2 908 (réalisations), 916 (TVA), 956 ms (404) ; CLS 0
partout ; pas de chargeur ; `mobile.settledMs` accueil 4 565 ms ; FPS 59 à 61 ; axe serious 0 sur les 6 pages du site ;
`overflowX` false ; `noHoverChange` et `colorOnly` vides ; `desktop.idleMotion` false ; audit 0 FAIL, 3 WARN (dont 2
faux positifs sous `base`). Non noté : la sensation du mouvement (durées, courbes).

## Verdict

**A_REVISER** : note pondérée du critique 7,7 < seuil 8 (étalon `proche`, 0 F0, 0 F1). Les corrections 1 à 4 portent
sur le Design et la Créativité, qui pèsent 60 % de la note.
