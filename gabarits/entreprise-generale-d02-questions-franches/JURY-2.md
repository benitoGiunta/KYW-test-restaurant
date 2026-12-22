# Jury 2 : entreprise-generale-d02-questions-franches (passe 2)

Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : pas d'outil Agent dans cette session, le critique
n'a donc pas pu être un sous-agent neuf. Notation faite sur les seules captures et mesures, sans lire le code source,
`DESIGN.md` ni `JURY-1.md` (seules les lignes de verdict de JURY-1 ont été vues par un `grep`, à signaler comme risque
d'ancrage). 6 pages, 22/12/2026.

Preuves : `.shots-entreprise-generale-d02-questions-franches-jury2/` (captures de l'agent captures : `home`,
`gabarits-item` = /questions/, `404` brute ; captures ajoutées par le jury, serveur 127.0.0.1:4503 arrêté :
`devis`, `services`, `realisations`, `404-reel` = /404.html). Audit : `QA-jury2.md`. Planche étalon : `etalon-jury2.png`.

**L'idée, lue sur les captures :** une colonne gauche épinglée pose les questions avant travaux (« Combien… ? »,
« Qui… ? »), la colonne droite y répond franchement, et le fond de page passe du gris-bleu du matin à l'ivoire, au
vert sauge puis à la nuit (home d-01 → d-03 → d-05 → d-07). Lecture conforme au pitch.

**Note pondérée du critique : 7,2** (0,4 × 7,0 + 0,3 × 7,5 + 0,2 × 7,0 + 0,1 × 7,5, échelle stricte)
**Estimation jury : environ 8,3** (critique + 1,1, écart mesuré sur deux sites du jour)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | + système typographique tenu partout : serif romain + italique sur la même question (home d-01, services d-01, realisations d-01, devis d-01), grille 5/12 – 7/12 constante, palette retenue qui change avec l'heure (d-01 gris-bleu, d-03 ivoire, d-05 sauge, d-07 nuit). − vides non composés : bas du hero (home d-01, 340 px vides sous les puces), colonne gauche vide sous les puces sur toutes les pages (devis d-02, realisations d-02) ; photos en gris écrasé, ombres bouchées (realisations d-04 : transformation en pierre presque noire ; services d-01 : tuile « Rénovation » illisible) ; cartes d'équipe vides (services d-05 : « Deux ouvriers qualifiés », « Un apprenti » sans une ligne dessous) ; double filet entre groupes de /questions (gabarits-item d-01, d-03). |
| Usabilité (30 %) | 7,5 | + « Devis » noir en tête sur chaque page, téléphone en clair (home d-01, m-01), puces de chapitres avec chapitre actif souligné (home d-01 à d-06), formulaire en 3 groupes libellés (devis d-01 à d-05), 404 utile avec deux sorties (404-reel d-01). − en-tête mobile sur deux lignes collé en haut : 210 px sur 844 (home m-01 à m-05, devis m-02) ; `keyboard.stuck: true` sur /devis/ après 12 arrêts (devis report.json, fin sur les champs) ; cible « 0479 25 26 16 » du hero 95 × 22 px (QA home). |
| Créativité (20 %) | 7,0 | + le refrain « Combien… / Qui… » épinglé à gauche pendant que les réponses défilent est une mécanique propre au métier et reprise ailleurs (gabarits-item d-03 : « Puis-je bénéficier de la TVA à 6 % ? » épinglé ; services d-05 « Qui vient sur le chantier ? ») ; lumière de la journée visible. − sur téléphone le refrain disparaît : la question devient un simple titre de section (home m-03) ; la page reste, pour l'essentiel, une FAQ à deux colonnes. |
| Contenu (10 %) | 7,5 | + données réelles et précises (Eric Depasse bachelier en construction, zone Malonne / Namur / Hainaut / Brabant wallon, BCE, listes de services : services d-01 à d-05), marquage honnête là où ça s'affiche (« Réponse d'exemple, à valider », « Étape illustrative, à confirmer », « Titre et description à confirmer »). − typographie française : deux-points en début de ligne (home m-01 « : six questions », devis m-01 « : la validation ») et « 6 / % » coupé (gabarits-item d-03) ; libellés de boutons en minuscule (« appeler Eric Depasse », « demander un devis », home d-04, d-06) à côté de « Demander un devis » ; aucun délai de réponse sur /devis/ (donnée absente, acceptable). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique / SEO | 7,0 | title et h1 sur /404.html (404-reel), `noindex` sur les pages ; WARN robots/sitemap de l'audit = faux positif sous `base` (`robots.txt`, `sitemap-index.xml` présents dans dist). |
| Animations / transitions | 6,5 | survol réel sur les CTA (home h-02 : aplat noir → contour, inversion franche) et soulignés animés (h-01) ; aucun mouvement au repos (`idleMotion: false`), transitions de page non jugeables sur images fixes. |
| Accessibilité | 7,5 | 0 violation axe sérieuse sur 6 pages (reports), focus visible (home k-02), lien d'évitement premier arrêt (`keyboard.stops[0]`) ; `keyboard.stuck` sur /devis/ à vérifier. |
| WPO | 7,5 | LCP mobile 1,07 à 1,72 s (services 1716 ms), CLS ≤ 0,004, FPS 53 à 61 ; /realisations/ ≈ 2,9 Mo dont 2,8 Mo d'images. |
| Responsive | 7,0 | aucun débordement (overflowX false partout) ; en-tête mobile sur deux lignes, orphelins de ponctuation sur mobile. |
| Markup / métadonnées | 7,0 | mention « Maquette KYW… » et pied KYW sur chaque page (home d-07, 404-reel) ; og.jpg présent. |

## Mesures

LCP mobile : home 1160 ms, questions 1100, devis 1268, services 1716, réalisations 1164, 404 1068. CLS mobile 0 partout
(desktop ≤ 0,004). Préchargeur : aucun (`loaderMs` null). FPS défilement 53 à 61. Axe sérieux : 0 (sauf 404 brute de
`serve.mjs`, hors site). Débordement : non. `noHoverChange` : vide sur les pages du site (les 2 de la 404 brute sont hors
site). `colorOnly` : vide. Audit : 0 FAIL, 8 WARN (phrases répétées volontaires du refrain, robots/sitemap faux positifs).
Non noté : ressenti du mouvement et des transitions.

## Lecture étalon (dwell.au, `captures/dwell/molette-2.png`)

Planche `etalon-jury2.png` : home d-01 (hero), home d-07 (« On en parle ? »), dwell molette-2.

**Verdict : `proche`.** La frame « On en parle ? » (d-07) et « Et votre question à vous ? » (gabarits-item d-05) tiennent
la comparaison : une seule phrase très grande, serif fin, sur aplat uni, rien qui la dispute. Le hero (d-01) n'y est pas
encore : la question de la colonne 5/12 (≈ 90 px) partage l'écran avec l'accroche et la liste des six questions à
droite, et 340 px restent vides sous elle ; la tension de l'étalon vient justement de l'absence de concurrence. Soin du
détail inférieur à l'étalon (orphelins de ponctuation, double filet de /questions).

## Lecture métier

- **Parcours V2 (devis)** : bouton « Devis » en tête de chaque page, bureau et mobile, visible en moins de 3 s, à 1 clic
  (toutes les d-01 et m-01) ; doublé par « Demander un devis » dans la colonne gauche et le bloc final. Conforme.
- **Parcours V5 (réalisations puis contact)** : « Réalisations » dans la navigation de chaque page, 1 clic ; chaque
  fiche finit par « Un projet du même genre ? Demander un devis » (realisations d-01, m-02). Conforme.
- **Contenus obligatoires** : services par type (6 familles, services d-01 à d-05) ✓ ; réalisations (7 fiches avec
  photos, sans commune, année ni filtres : champs `null` dans les données, donc rien à inventer) ✓ ; méthode en 5 étapes
  (home d-06) ✓ ; demande de devis en 3 groupes + téléphone + pièces jointes (devis d-01 à d-05) ✓, délai de réponse
  absent (donnée `null`) ; zone d'intervention (home d-05) ✓, sans rayon (donnée `null`) ; garanties : BCE et accès à
  la profession sur /services/, décennale non affirmée (dossier : « ne rien affirmer ») ✓.
- **Marquage des données d'exemple** : à l'endroit où elles s'affichent (réponses, étapes 1, 3, 5, fiches de
  réalisation, formulaire de démonstration). Conforme. Pied « Maquette KYW, certaines données sont illustratives » présent.

## Corrections, les plus rentables d'abord

1. **F2 · design** — home d-01 : composer le hero comme l'étalon. Agrandir la question épinglée pour qu'elle remplisse
   la colonne 5/12 (le vide de 340 px sous les puces le permet) et alléger la colonne droite du premier écran
   (accroche plus petite ou liste des six questions ramenée sous le pli) : une seule phrase doit dominer.
2. **F2 · design** — realisations d-04, services d-01 : le traitement gris bouche les ombres (bâtiment en pierre presque
   noir, tuile « Rénovation » illisible). Relever les noirs (courbe plus claire ou duotone gris-chaud à 15 % de noir
   minimum) pour que chaque photo de chantier se lise.
3. **F2 · design** — services d-05 : « Deux ouvriers qualifiés » et « Un apprenti » sont des cartes vides. Les fondre
   en une ligne sous Eric Depasse (« avec deux ouvriers qualifiés et un apprenti ») ou leur donner leur rôle.
4. **F2 · usabilite** — home m-01 à m-05 : l'en-tête mobile collant sur deux lignes mange 210 px sur 844. Une seule
   ligne (nom + « Devis », navigation repliée ou masquée au défilement vers le bas).
5. **F2 · creativite** — home m-03 : sur téléphone le refrain disparaît (la question n'est plus qu'un titre). Garder
   une version courte de la question épinglée sous l'en-tête pendant la réponse, ou au moins le début « Combien… »
   comme repère fixe.
6. **F3 · contenu** — espaces insécables avant « : » et entre nombre et « % » : home m-01 (« : six questions »),
   devis m-01 (« : la validation »), gabarits-item d-03 (« à 6 / % ? »).
7. **F3 · design** — gabarits-item d-01, d-03 : double filet (fin de groupe + début du groupe suivant, 44 px d'écart) ;
   n'en garder qu'un.
8. **F3 · contenu** — libellés de boutons en minuscule (« appeler Eric Depasse », « poser la question du permis »,
   « demander un devis », home d-04 à d-06) : majuscule initiale comme les autres CTA.
9. **F3 · technique** — /devis/ : `keyboard.stuck: true` après 12 arrêts (dernier : champs texte) ; vérifier au clavier
   le passage par « Joindre des photos ou des plans » jusqu'à « Préparer l'e-mail ».
10. **F3 · technique** — /realisations/ ≈ 2,9 Mo : `srcset` et largeurs adaptées aux vignettes (≤ 700 px pour les
    demi-colonnes).
11. **F3 · usabilite** — home d-01 : le téléphone du hero fait 95 × 22 px ; porter sa zone cliquable à 44 px de haut.

## Verdict

**A_REVISER** : note pondérée 7,2 sous le seuil 8 (auto-notation `self`). Étalon `proche`, 0 F0, 0 F1. Les corrections
1 à 5 (F2) sont celles qui peuvent porter la note au seuil.
