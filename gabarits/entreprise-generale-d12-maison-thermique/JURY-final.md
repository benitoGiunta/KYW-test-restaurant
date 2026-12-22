# Jury final · entreprise-generale-d12-maison-thermique (passe finale, seuil 8)

Méthode : skill `jury` sur preuves, sans lecture du code source. **Critique en auto-notation (`self`)** : pas d'outil
Agent dans cette session, donc pas de sous-agent neuf. Barème strict de `references/quality-bar.md`.
Serveur `serve.mjs dist --port 4523` (PID noté, arrêté en fin). Captures reprises de `QA-final.md` (accueil, postes,
404 brute ; mtimes postérieurs au build). Captures ajoutées par le jury (scratchpad de session `d12jf/`) : pleines pages
1440 et 390 des 6 pages (dont réalisations, TVA et démarches, devis, 404 directe), heros 320, états de la signature
(0, 1, 2, 3, 4 postes, bureau et mobile), clic sur le bouton du pied, parcours clavier, mouvement réduit, vue
`devis1440-chevauchement.png`, planche étalon `planche-etalon.png`.

## Mesures

| Mesure | Résultat |
|---|---|
| Console, requêtes en échec, images cassées (6 pages × 3 largeurs) | 0 / 0 / 0 ; 26 photos citées, toutes présentes dans `dist/` |
| `scrollWidth` 1440 / 390 / 320, 6 pages | = largeur partout (pas de débordement) |
| LCP mobile ralenti accueil / postes | 1092 / 988 ms ; CLS 0 ; pas de loader ; 60 fps bureau et mobile |
| Axe | accueil : `color-contrast` sérieux, `.outil__chapo` et `.outil__compte` #FBF4F1 sur #E0301E = 4,18:1 ; 404 : note du pied KYW 4,36:1 (paquet commun) |
| Clavier | lien d'évitement en premier, contour plein 2 px sur chaque arrêt, pastilles atteignables et cochables à Espace (`d-kb-case.png`) ; `stuck` du rapport non reproduit sur 22 tabulations |
| Survol | `noHoverChange` : lien de nav courant « Les postes » ; `colorOnly` : carte vitrine « Maison en brique… » |
| Mouvement réduit | texte caché 0, rien en mouvement ; ouverture complète (`r-home-hero.png`) |
| Méta | titre et description uniques par page, `noindex, nofollow`, mention « Maquette KYW… » sur les 6 pages, og:image absolue |
| Audit | 0 FAIL, 2 WARN (robots/sitemap sous `base`, faux positif connu) ; page la plus lourde Réalisations ~2,4 Mo |

## Score card (critique `self`)

Idée en une phrase : une coupe de maison au trait clair sur un aplat minium, où chaque poste coché se cerne d'encre et
où la quatrième case referme l'enveloppe de toute la maison, puis compose la demande de devis.

| Axe | Note | Preuves |
|---|---|---|
| Design (40 %) | **7,5** | `d-home-hero` : affiche forte, aplat P7 franc, titre sur une ligne, coupe centrée, pastilles numérotées posées sur le dessin, pied compteur mono + bouton. Le système descend dans les pages (têtes rouges à mini-coupe sur postes, TVA, réalisations ; gros plans de coupe sur /postes/ ; fiches larges n° 3 et 6 sur /realisations/). Mais deux accidents au moment clé : le bouton du pied devient un pavé encre muet à 4 postes (`d-sig-4`, `m-sig-4`), et la colonne contact collante passe sur la bande garanties au défilement (`devis1440-chevauchement.png` : « Zone 0886.342.250… Malonne » superposés). TVA : chaque bloc garde ~300 px de vide à droite de la mini-coupe. |
| Usabilité (30 %) | **6,5** | En-tête « Devis » avec compteur à 1 clic sur chaque page, formulaire en 3 étapes, mobile composé (légende 2 × 2 sous la coupe, 390 et 320 sans débordement). Mais le bouton principal de l'ouverture ne fait rien en bureau depuis le haut de page : hash `#devis`, `scrollY` reste 0, section devis toujours à 5026 px (4 essais sur 5 : 0, 1, 4 postes, souris et Entrée ; il ne marche qu'après un long défilement, et au toucher en 390). Libellé illisible à 4 postes. Contraste 4,18:1 sur le chapo de l'ouverture. |
| Créativité (20 %) | **8** | Le concept pilote l'ouverture, le moment signature (contour par poste puis enveloppe unique d'un seul tenant à 4, `d-sig-1/2/4`), les mini-coupes de TVA et des fiches qui tracent en rouge les postes concernés, la 404 « Rien à isoler ici ». Idée propre au métier (rénovation énergétique), pas un motif de saison. |
| Contenu (10 %) | **7,5** | Données du client (adresse, BCE, capacités depuis 2010, 25 ans d'expérience, zone, horaires : présentes dans `site-actuel/`), sources officielles pour la TVA et les primes sans montant inventé, marquages « titre d'exemple », « information d'exemple », « délai d'exemple », « exemple » là où ils s'affichent. Fiches de réalisations courtes (pas de commune, d'année ni de surface). |

**Note pondérée stricte : 0,4 × 7,5 + 0,3 × 6,5 + 0,2 × 8 + 0,1 × 7,5 = 7,30.**
**Estimation jury : 7,4** (le concept et l'ouverture plaisent ; le bouton muet et inerte au moment de convertir coûte
cher en Usabilité). Les deux F1 d'interaction levés, l'estimation remonterait vers 7,9 à 8.

Développeur : Sémantique/SEO 8 · Animations/Transitions 7 (tracé continu, pas de transition de page) · Accessibilité 7
(un contraste sérieux) · WPO 8 · Responsive 8 · Markup/Méta 7 (`og.jpg` et `apercu.png` montrent encore l'ancienne
ouverture, selon `REVISION-collection.md`).

## Lecture étalon (palaraiffeisen, `desktop-frame-4.png`) : **proche**

Planche `planche-etalon.png` (hero d12 · état 4 postes · étalon). L'étalon pose un tracé net (rectangle néon) sur fond
uni à côté d'un titrage mono pochoir. d12 tient la comparaison sur le trait : coupe franche, filets fins réguliers,
enveloppe encre d'un seul tenant sans jonction, fond uni saturé, typographie technique sobre (compteur mono). Elle reste
en dessous sur la retenue : quatre pastilles + quatre noms + titre + chapo + pied chargent le cadre, là où l'étalon tient
avec deux éléments ; et le bouton muet à 4 postes casse le soin du détail au moment même où le tracé se referme.

## Lecture métier

- **Parcours V2 (devis)** : trouvable en 3 s (titre-question, pastilles, bouton du pied, « Devis » noir de l'en-tête
  avec compteur) et à 1 clic de chaque page par l'en-tête. Le bouton de l'ouverture, lui, est inerte en bureau depuis
  le haut de page (F1 ci-dessous).
- **Contenus obligatoires** : services (4 postes + 5 travaux « Et aussi ») ✓ ; réalisations (7 fiches, filtres par
  type) ✓, sans commune ni année ; méthode (« Après votre demande », 5 étapes) ✓ ; demande de devis (3 étapes, pièces
  jointes) ✓ ; zone d'intervention ✓ ; garanties et conformité (BCE, accès à la profession, expérience) ✓.
- **Données d'exemple marquées** là où elles s'affichent ✓ (titres de fiches, TVA, primes, permis, délai de réponse,
  étapes de méthode).

## Vérification des corrections de la revue de collection (d12)

| # | Demande (`REVUE-COLLECTION.md` § 7) | Constat | Preuve |
|---|---|---|---|
| 1a | P7 visible : aplat d'une teinte saturée plein écran, coupe en trait clair | **fait** | `d-home-hero`, `m-home-hero`, `s-home-hero` |
| 1b | Coupe centrée en grand sur toute la largeur | **fait** | `d-home-hero` : coupe ~730 px centrée, tout dans 1440 × 900 |
| 1c | 4 postes en pastilles cliquables posées sur le dessin, chacune à son endroit | **fait** | pastilles 01 toiture plate (annexe), 02 murs (mur gauche), 03 sols (dalle), 04 combles (rampant) ; clic et Espace cochent |
| 1d | Compte et bouton devis en pied | **fait, avec régression** | compteur mono + bouton ; à 4 postes le bouton n'a plus de libellé visible, et il ne défile pas vers la demande en bureau |
| 1e | Colonne de cases à droite supprimée | **fait** | aucune colonne à 1440 ; sous 64rem, légende 2 × 2 sous la coupe (pas une colonne) |
| 1f | Question sur une ligne au-dessus | **fait** | une ligne à 1440 ; 2 lignes à 390, 3 à 320 (normal) |
| 1g | Contrôle 320 px : d01, d09 et d12 se distinguent | **fait** (sur d12 seul) | `s-home-hero` : seul aplat rouge plein cadre à pastilles blanches ; d01 (crème) et d09 (isométrique) non recapturés ici |
| 2 | 4 postes : une seule enveloppe, sans rectangles superposés | **fait** | `d-sig-4`, `m-sig-4` : contour encre unique toit-mur-dalle-annexe |
| 3a | TVA : colonne droite calée | **fait, partiellement** | texte calé sur le titre et lien collé ; mais ~300 px de vide reste à droite de chaque mini-coupe (`d-tva-full`) |
| 3b | Réalisations : rythme varié (fiche large toutes les trois, coupe agrandie) | **fait** | `d-real-full` : fiches 3 et 6 larges, photo + vignettes en colonne, coupe agrandie |
| C3 | Signature en tête des pages intérieures | **fait** | têtes rouges à mini-coupe sur /postes/, /tva-et-demarches/, /realisations/ ; /devis/ garde une petite coupe |
| C5 | Pas de débordement à 320 | **fait** | `scrollWidth` = largeur sur les 6 pages à 390 et 320 |

## Corrections classées (les plus rentables d'abord)

1. **F1 · usabilite** — Bouton du pied de l'ouverture inerte en bureau. Depuis le haut de page (après 8 s, avec 0, 1 ou
   4 postes, souris ou Entrée), clic → URL `#devis`, `scrollY` 0, la section devis reste à 5026 px ; il ne marche
   qu'après un long défilement préalable ou au toucher en 390. Faire défiler explicitement (défilement doux de la page
   sur clic d'ancre) ou envoyer vers `/devis/` avec les postes choisis. Vérifier : clic depuis `scrollY` 0 → section
   devis en haut de l'écran.
2. **F1 · design** — Libellé du bouton invisible à 4 postes : le remplissage encre du `::after` atteint `scaleX(1)` et
   couvre un texte encre (`d-cta4.png` : pavé uni, bureau et mobile). Passer le libellé au-dessus du remplissage et en
   crème quand le remplissage dépasse la moitié (ou inverser les couleurs à 4). C'est l'état le plus montré du site.
3. **F1 · design** — Devis (page et section de l'accueil) : la colonne contact collante glisse sur la bande garanties
   au défilement ; « Réponse / Zone » et « Entreprise inscrite à la BCE… 0886.342.250 » se superposent à 1440
   (`devis1440-chevauchement.png`). Arrêter le collant avant la bande (bande hors du conteneur collant, ou collant
   limité à la ligne du formulaire). Vérifier à 1280 et 1440 en défilant.
4. **F2 · usabilite** — Contraste de l'ouverture : chapo et compteur #FBF4F1 sur #E0301E à 4,18:1 ; foncer l'aplat
   d'un cran (~#C8281A) ou passer ces deux lignes en 18,66 px gras. Le seul échec axe sérieux du site.
5. **F2 · design** — TVA et démarches : chaque bloc laisse ~300 px de vide à droite sous un texte de deux lignes ;
   poser la mini-coupe dans la colonne droite sous le texte, ou étirer le texte sur la hauteur de la coupe.
6. **F3 · contenu** — Fiches de réalisations sans commune, année ni surface (fiche métier) : afficher la commune quand
   la donnée existe, sinon un champ vide marqué.
7. **F3 · technique** — `og.jpg` et `apercu.png` montrent l'ancienne ouverture : les refaire après ~6 s d'attente.
8. **F3 · design** — Survol : lien de nav courant sans réponse, carte vitrine en couleur seule ; leur donner le trait
   qui se dessine des autres liens.

## Verdict : **A_REVISER**

Note pondérée 7,30 < 8, étalon `proche`, 0 F0, **3 F1** (bouton du pied inerte en bureau, libellé invisible à 4
postes, chevauchement de la colonne collante sur la page devis). Les trois corrections de la revue de collection sont
faites et vérifiées (3a en partie), mais elles ont fait apparaître deux régressions sur le bouton de conversion de
l'ouverture.
