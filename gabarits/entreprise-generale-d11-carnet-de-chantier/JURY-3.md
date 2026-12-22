# Jury 3 : entreprise-generale-d11-carnet-de-chantier (passe 3, seuil 8)

Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : l'outil Agent n'est pas disponible dans cette
session, le critique indépendant n'a pas pu être lancé ; notation faite sur les seules preuves (captures et mesures),
sans lire le code ni les jurys précédents, en partant de 6 par critère. 11 pages couvertes le 22/12/2026.

Preuves : `.shots-entreprise-generale-d11-carnet-de-chantier-jury3/` (home, albums, 404 brute de serve.mjs, captures
de l'agent captures, postérieures au dernier build : PNG 22:47 > dist 22:44) et, pour les pages que le crawl n'a pas
prises, `.shots-entreprise-generale-d11-carnet-de-chantier-jury3/pages/` (Playwright, 1440 et 390, pleines pages après
défilement à la molette : le-patron, devis, albums/neuf, albums/transformations, albums/salle-de-bain, 404.html).
Mesure de `scrollWidth` sur les 11 pages à 1440, 1024, 390 et 360 (serveur port 4521, arrêté).

**L'idée, lue sur l'écran :** un carnet de chantier où chaque photo réelle est une planche numérotée « Pl. NN », un
cadre rouge à poignées désigne ce qu'on y voit et une étiquette mono le nomme.

**Note pondérée du critique : 7,25** (0,4 × 7 + 0,3 × 7 + 0,2 × 8 + 0,1 × 7,5)
**Estimation jury : environ 8,4** (critique + 1,1)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7 | `home/d-01-hero` : mono display en capitales cadré comme une planche, filet rouge, palette papier, système tenu (mono pour les repères, grotesque pour le texte) ; `home/d-03-scroll` : planche maîtresse + vignettes, index actif au filet rouge ; `pages/d-p404-top` : 404 en « planche manquante » dessinée. Retenu à 7 : `pages/d-transfo-top` et `pages/m-transfo-top` le h1 « Transformation » coupé au bord droit (1440 et 390) ; `pages/m-*-top` chaque page intérieure ouvre au téléphone sur le bloc téléphone/horaires/Planches au-dessus du titre ; `home/d-07-scroll` cartouche du pied à retraits incohérents (colonne Bureau collée au filet, les deux autres décalées). |
| Usabilité (30 %) | 7 | Nav claire et constante, Devis en noir dans l'en-tête de chaque page (`m-0x`), LCP mobile 1,65 s (accueil) et 2,09 s (albums), 0 chargeur, CLS 0, focus visibles, lien d'évitement premier (`keyboard.stops[0]`). Retenu à 7 : défilement horizontal sur Transformations (scrollWidth 1559 à 1440, 1154 à 1024, 435 à 390 et 360) et sur l'accueil à 360 (365) ; FPS mobile 47 sur l'accueil ; au téléphone le titre de page descend à ~220 px sous le bloc de contact. |
| Créativité (20 %) | 8 | Le concept commande la mise en page (planches numérotées, index « Pl. 01 à 08 »), le mouvement (cadre qui se trace, `home/d-90-transition-*` : le repère passe de la planche au cadre de la fenêtre), le survol (`h-05-rest/hover` : le cadre s'élargit, poignées) et la 404. Idée propre au sujet, intransposable à une autre marque. |
| Contenu (10 %) | 7,5 | Photos réelles de chantiers, légendes précises et vérifiables (« Pl. 18 Bâtiment en cours d'isolation de façade, deux ouvriers »), services en « Poste 01 à 06 » repris des données, méthode marquée « déroulé indicatif », TVA 6 % marquée « (exemple) ». Retenu : pas de fiche projet (commune, année, surface) faute de données, formulaire sans budget ni échéance. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | un h1 par page, `lang="fr"`, titres et descriptions uniques (`pages` : « Le patron \| Entreprise Depasse »…), vraie 404 `404.html` avec h1 ; audit 0 FAIL ; WARN robots/sitemap = faux positif sous `base` (robots.txt et sitemap présents dans dist). Description « Planches de Entreprise Depasse » (élision manquante). |
| Animations/Transitions | 7,5 | transition de page continue (`d-90-transition-a/b/c`), survol des planches en cadre élargi ; `noHoverChange` « Devis » et « 0479… » = faux positifs (poignées en cours de tracé sur `h-02-hover`, `h-03-hover`) ; `h-06` lien téléphone de la colonne : couleur seule ; `h-04` (albums) nom de marque sans retour. |
| Accessibilité | 8 | axe 0 sérieux (home, albums) ; la violation color-contrast de la 404 vient de la réponse brute de serve.mjs, pas du site ; lien d'évitement premier ; `reduced.hiddenText` 0, `reduced.moving` false. |
| WPO | 7 | LCP mobile 1,65 s / 2,09 s, CLS 0, page la plus lourde ~2,5 Mo (images 2,35 Mo) ; `home/m-03-scroll` Pl. 30 à moitié peinte en 4G lente ; FPS mobile 47. |
| Responsive | 6 | débordement horizontal Transformations à toutes les largeurs et accueil à 360 ; le reste est composé pour la main (`m-02`, `m-03` : planches pleine largeur, légendes sous le numéro). |
| Markup/Meta | 8 | robots `noindex, nofollow`, mention « Maquette KYW, certaines données sont illustratives » sur les 11 pages, favicon, og.jpg, alts ; audit 0 FAIL. |

## Lecture étalon (builtenvirons, `captures/builtenvirons/desktop-frame-3.png`)

Planche à deux : `/tmp/claude-0/s/467410499116/scratchpad/d11j3-etalon.png` (scratchpad, non conservé) (hero `home/d-01-hero` + frame la plus forte `home/d-03-scroll`, contre la
capture étalon). **`proche`.**
- L'annotation tient la comparaison et va plus loin : même cadre net à poignées carrées, mais rouge sur photo et
  nommé par une étiquette mono qui désigne l'objet réel (« Isolation de façade », « Grande arche ») ; builtenvirons ne
  pose que des cadres vides sur des titres de service.
- En dessous sur la composition : l'étalon aligne trois images bord à bord sur une grille serrée et un titrage
  grotesque compact ; ici le cadre du titre de couverture (x 12 à 1237) ne s'aligne ni sur la marge (33) ni sur le bord
  de la photo (1407), et la photo d'ouverture est coupée par le bas de l'écran à 1440 × 900.
- Soin du détail : égal sur le trait (1,5 px, poignées), en dessous sur la tenue du titrage (h1 coupé sur
  Transformations).

## Lecture métier

- **Parcours V2 (devis)** : trouvable en moins de 3 s et à 1 clic de chaque page (bouton noir « Devis » de l'en-tête
  sur les 11 pages, bureau et téléphone ; « Demander un devis » au pied et sur la 404). Téléphone cliquable en tête de
  colonne sur chaque page. Formulaire : type de travaux, commune, projet, photos, nom, téléphone ; **manquent budget et
  échéance** (fiche métier : formulaire travaux, lieu, budget, échéance, pièces jointes).
- **Parcours V5 (réalisations)** : albums par type (6 albums, 50 planches) depuis l'en-tête et l'index « Planches »
  de chaque page ; pas de filtre par commune ni de fiche projet (lieu, année, surface) : aucune donnée, rien n'est
  inventé, absence acceptable.
- **Contenus obligatoires** : services (6 postes) oui ; réalisations oui (sous forme d'albums) ; méthode oui (marquée
  indicative) ; demande de devis oui ; zone d'intervention oui (accueil, devis, patron : Malonne, provinces de Namur, de
  Hainaut, Brabant wallon) ; garanties et conformité : TVA/BCE seulement, décennale non prouvée donc absente (correct).
- **Données d'exemple** : TVA 6 % marquée « (exemple) » là où elle s'affiche ; méthode « Déroulé indicatif… selon
  l'entreprise » ; chiffres du patron (2010, 25 ans, deux ouvriers, un apprenti, bachelier, horaires, info@) tous
  présents dans `client/donnees.json` ou `site-actuel/infos.json`. Aucune invention non marquée relevée.

## Corrections, les plus rentables d'abord

1. **F1 · technique/design** — `pages/d-transfo-top`, `pages/m-transfo-top`, mesure `scrollWidth` : le mot
   « Transformations » (15 signes en mono display) dépasse son conteneur et crée un défilement horizontal : h1 de
   `/albums/transformations/` (1559 px à 1440, 1154 à 1024, 435 à 390 et 360) et h2 d'intertitre de l'accueil à 360
   (365). Caler la taille display sur le mot le plus long (taille ≤ largeur de colonne / (15 × chasse mono ≈ 0,6 em)),
   ou `font-size: min(t-xl, 8vw, <colonne>/9ch)` ; revérifier `scrollWidth` des 11 pages à 1440, 1024, 390, 360.
2. **F2 · usabilite** — `pages/m-patron-top`, `m-devis-top`, `m-neuf-top`, `gabarits-item/m-01-hero` : au téléphone,
   chaque page intérieure ouvre sur téléphone + horaires + « Planches » avant le titre ; passer ce bloc sous le h1
   (ou au pied de page) sous 900 px, pour que le titre de page soit le premier élément vu.
3. **F2 · contenu** — `pages/d-devis-top` : ajouter au formulaire deux champs sans valeur inventée, « Budget
   (fourchette) » et « Échéance souhaitée », repris dans l'e-mail préparé.
4. **F2 · technique** — `home/m-03-scroll` (Pl. 30 à moitié peinte en 4G lente), page la plus lourde 2,5 Mo, FPS
   mobile 47 : servir une variante 640w aux planches en 390 (`srcset`/`sizes`) et `loading="lazy"` hors premier écran.
5. **F3 · design** — `home/d-07-scroll`, `m-06-scroll` : cartouche du pied à retraits incohérents (Bureau collé au
   filet, les deux autres colonnes décalées de 15 px) ; un seul retrait pour les trois colonnes.
6. **F3 · design** — `home/d-01-hero` : aligner le cadre du titre de couverture sur la marge (33 px) et sur le bord
   droit de la photo (1407 px) au lieu de x 12 à 1237.
7. **F3 · usabilite** — `home/h-06-rest/hover` : le lien téléphone de la colonne ne change que de couleur ; lui donner
   le soulignement tracé des autres liens. `gabarits-item/h-04` : nom de marque sans retour au survol.
8. **F3 · contenu** — descriptions des albums « Planches de Entreprise Depasse » : écrire « d'Entreprise Depasse » ;
   404 mobile (`pages/m-p404-top`) : « Pl. — : » seul sur sa ligne, insécable avant les deux-points et après le tiret.

## Verdict

**A_REVISER** : note pondérée du critique 7,25 < seuil 8 ; un F1 (débordement horizontal du titre Transformations).
Étalon `proche` ; 0 F0.
