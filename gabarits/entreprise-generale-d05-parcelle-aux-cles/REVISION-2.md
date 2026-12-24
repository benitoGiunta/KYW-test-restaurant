# entreprise-generale-d05-parcelle-aux-cles : révision 2 (JURY-2)

22/12/2026. 10 corrections sur 10 faites (7 F2, 3 F3 ; aucune F0/F1). Toutes dans le système de `DESIGN.md` : cordeau,
cartouche de craie, aplats, grille 12 colonnes, Zilla Slab / Hanken Grotesk ; aucun effet ajouté hors du verbe « claquer ».
Build OK (`scripts/q.sh r2-build node scripts/build-site.mjs gabarits/entreprise-generale-d05-parcelle-aux-cles`).
Preuves : captures ciblées du scratchpad de la session (`r2/v-*.png`, planches `pl-r2a.jpg`, `pl-r2b.jpg`) et shoot de
l'accueil `.shots-entreprise-generale-d05-parcelle-aux-cles-rev2/home/report.json` (port 4561).

| # | Correction | État | Ce qui a été fait | Preuve |
|---|---|---|---|---|
| 1 | F2 design, frames d'étape à zones mortes | fait | Accueil (`Etape court`) : la colonne libre de 4 colonnes reçoit la 2e photo de l'étape en haut, puis « Dans nos travaux » et la relance, calés en haut (`grid-template-rows: auto 1fr`) ; la grande photo couvre les deux rangs. Étape 01 (plein) inchangée. 2e photo masquée sous 768 px. | pl-r2a : 03 Dalle (treillis + dossier + relance à gauche de la dalle), 06 Façade (pignons + dossier + relance à droite) ; mobile : `p2` visibles = 0 |
| 2 | F2 design, photos abîmées | fait | 7 photos recadrées depuis les originaux (copie dans le scratchpad) : bandes blanches détectées et coupées (`transformation-01/02/03`), logo vert coupé par le bas (portrait) ou par la droite (paysage) (`transformation-01/02/03`, `sanitaire-04/05/06/08`). `images.json` régénéré (dimensions, teinte, variante 800). | planche après recadrage `r2/apres.jpg` ; scan automatique (bandes + pixels verts en coin) : plus aucune de ces 7 photos signalée |
| 3 | F2 design, hero d'accueil mou | fait | Nouveau composant `Ouverture.astro` : la photo de façade passe de 1312 px pleine largeur (16:7) à 8 colonnes, 861 px (16:10), taille que la source de 1600 px supporte ; la variante 960 suffit au bureau (`sizes` 60vw, preload mis à jour). Les 4 colonnes libres portent le sommaire des six étapes (numéro craie + titre slab, trait de craie au survol). | `hero.w` 861, `currentSrc` `neuf-03-960.webp` ; pl-r2a (accueil) |
| 4 | F2 usabilité, survols | fait | Image-lien : trait de craie de 5 px qui se pose sous l'image (en plus du recadrage 1,03) ; `.link` (téléphones) : trait de craie 3 px au lieu du seul changement de couleur ; logo : passe à la craie en plus de son trait. | survols mesurés (style calculé) : `::after` matrix(0…) → matrix(1…) sur `.photo a`, `.link`, `.rdv__tel`, `.header__brand` ; shoot : `colorOnly` vide (avant : 2), `noHoverChange` vide. L'image-lien reste `masked` dans shoot.mjs (cible recouverte au point de survol, mesure pixels impossible) : le style calculé prouve la réponse. |
| 5 | F2 design, hero de `les-etapes` vide | fait | Même `Ouverture` : h1 + chapô, cordeau qui claque avec l'intro, photo d'ouverture de chantier (`exterieur-08`, « Volume neuf en brique claire et cour, un ouvrier », importée de `client/photos`, logo coupé) sur 8 colonnes, sommaire des étapes à droite (remplace l'ancienne rangée de liens). | pl-r2a (bas droite), pl-r2b (mobile) |
| 6 | F2 créativité, le concept s'arrête aux étapes | fait | Chaque fiche de réalisation est claquée sur son cordeau : titre et texte au-dessus, cordeau pleine largeur avec le type en cartouche de craie (« EXTENSION »…), galerie dessous ; fiches en `data-etape data-sans-pin` (claquage au passage de la ligne, aplat du sol qui change, photos qui s'alignent, sans épinglage) ; `ScrollTrigger.refresh()` après filtrage. Type gardé en `sr-only` (cartouche décoratif). | `v-d-real2.png` ; script : fiches claquées au défilement `1100000`, après filtre « Construction neuve » la fiche visible claque (trait matrix(1…)) ; 0 erreur console |
| 7 | F2 technique, FPS mobile 44-45 | fait | Craie et poussière rendues une fois en image fixe (`public/craie.webp`, tuile 400 px lossless 20 Ko, capturée depuis les anciens filtres) ; les deux filtres SVG `feTurbulence` retirés de `Base.astro` ; `will-change` retiré des photos, limité au trait pas encore claqué. | shoot accueil : FPS mobile **56** (avant 45), bureau 55 ; `grep -c feTurbulence` = 0 sur les 7 pages |
| 8 | F3 design, `rendez-vous` | fait | En page (h1), `RendezVous` met le titre dans un `.tete` au-dessus du cordeau, comme `devis` ; plus de bande vide. | `v-d-rdv.png` (pl-r2b) |
| 9 | F3 contenu, équipe | fait | Ligne de rôle masquée quand elle redit le nom (`services.astro`). | services : « Deux ouvriers qualifiés », « Un apprenti » seuls ; Eric Depasse garde son rôle |
| 10 | F3 contenu, FAQ | fait | 4 questions ajoutées (début du chantier, permis, TVA 6 %, habiter pendant les travaux), réponses prudentes marquées « exemple » (`illustratif`). | devis : 7 `details` |

## Mesures après révision
Accueil (shoot.mjs) : FPS bureau 55, mobile 56 ; CLS 0 ; aucun débordement ; axe 0 sérieuse ; `colorOnly` et
`noHoverChange` vides. Deux passes de contrôle en série après la tuile de craie réduite à 400 px (20 Ko) : LCP mobile
ralenti 1868 / 1828 ms (jury 2 : 1516 ms ; premier passage 2120 ms, pris pendant d'autres captures), bureau 164 / 292 ms,
FPS mobile 56 / 59, bureau 60 / 58, CLS 0. Le LCP mobile reste « bon » (< 2,5 s) mais ~300 ms au-dessus de la mesure du
jury 2 : cause non isolée (même image hero 960 px, même preload ; la texture de craie est désormais un téléchargement de
20 Ko au lieu d'un calcul de filtre), à remesurer par la QA du jury 3.
Contrôle HTML des 7 pages : 1 h1, noindex, mention KYW, aucun tiret long.

## Reste / pour le jury 3
- Le cartouche « 03 » chevauche de ~10 px le coin haut de la 2e photo à gauche (accueil, compo `droite`) : voulu (porté
  par la ligne), à juger.
- Services reste un empilement photo + liste (non demandé par JURY-2 en correction).
