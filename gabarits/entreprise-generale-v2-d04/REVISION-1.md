# REVISION-1 · entreprise-generale-v2-d04 (jury p1, A_REVISER, note stricte 6)

Build OK (`pnpm build:site`), controle-gabarit (port 6326, 21 pages) : **0 FAIL**, 18 WARN (page-pauvre 13, cliche-metier 3, image-surdimensionnee 1, phrases-copiees-accueil 1) → `qa/controle-revision.json`.
Un FAIL apparu en cours de passe (typo-espace-ponctuation sur /entreprise/, mentions BCE) a été corrigé (`fr()` sur le détail).
Mesures : `<scratchpad>/entreprise-generale-v2-revision-d04/mesure.mjs` (journal `.logs/entreprise-generale-v2-d04-rev1-mesure.log`).

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1, 9 | F1/F0 | h1 coupés dans un mot à 360 | **fait** : `--long` (mot le plus long) passé par Enseigne.astro ; corps = min(clamp, 100cqi / (long × 0,8)) ; `overflow-wrap: normal`, `hyphens: manual` | Range par mot sur h1-h3, 13 routes × 360/390/1024/1440 : 0 mot coupé, 0 débordement ; capture renovation-360 |
| 10 | F0 | numéro du devis qui déborde à 1024 | **fait** : une colonne sous 1100 px, numéro à 2,75rem max | tel.right 317 ≤ colonne 1003 à 1024 ; à 1100 : 332 ≤ 435, formulaire à x 499 |
| 20 | F2 | formulaire après coordonnées et conseils | **fait** : ordre numéro + e-mail → formulaire → adresse, horaires, conseils (deux colonnes ≥ 1100) | 390 : tel y 286, formulaire y 400, infos y 1257 |
| 11 | F1 | fiches : photos petites, texte central | **fait** : texte en colonne latérale collante (4/12), photos sur grille 2 colonnes à 4/5, la première en pleine largeur si leur nombre est impair (aucune cellule orpheline) ; gravite suit `.collage__photos > .vue` | capture combles-pleine 1440 |
| 12 | F1 | titre de fiche sous le premier écran | **fait** : photo de tête à clamp(14rem, 48svh, 30rem) | 1440×900 : bas du type de travaux à 833 (annexe-bois, terrasses), 837 (index), 812 (maison-brique) |
| 2 | F2 | maison-brique à 1200 px avec marges | **fait dans le cahier** : largeur_max 1200 respectée (pas d'agrandissement), bords en bois (`.bandeau-fond`) comme le cahier le prévoit pour l'ouverture ; `sizes` calé sur la largeur max | capture maison-brique-1440 |
| 13 | F1 | entreprise sans image, BCE en grand | **fait** : photo transformation-02 (deux ouvriers, visages non reconnaissables : consigne « ni visage » tenue) face à « Derrière le nom » ; forme, BCE, TVA, début et registre en petites mentions ; section « Registre officiel » supprimée | capture entreprise-pleine |
| 14 | F2 | valeurs sans texte à l'accueil | **fait** : chaque engagement porte sa phrase (donnees.json) | HTML de / |
| 15 | F2 | orbite : vignettes petites, légendes minuscules | **fait en partie** : vignettes à l'arrivée ×1,25 à 1,35 (borne hauteur 1,35cqh), légendes ≥ 14 px ; pile de départ inchangée (échelle bornée par l'écart du titre, sinon elle couvre les moitiés) | orbite-100 : 0 vignette sur le titre ; orbite-0, orbite-50 |
| 4 | F3 | mi-orbite à 50 % | **fait** : ey = 1-(1-q)^1,6, ex en ease-in-out (0,5 à mi-course) | orbite-50 : vignettes à mi-chemin |
| 16 | F2 | signature absente des pages intérieures | **fait (services)** : l'enseigne des six services porte trois vignettes de leurs chantiers (posées en collage ≥ 1024, en rangée en mobile) : image dès le premier écran. Zone et devis non traités | renovation-1440, renovation-360 |
| 17 | F2 | cartes de l'index trop chargées | **fait** : légende de photo et ligne « Travaux » retirées (titre, type, une phrase) ; prop `legende` ajoutée à Vue.astro | HTML /realisations/ |
| 18 | F2 | « Qui suit le chantier ? » en bande, titre BCE | **fait** : une ligne de signature (`.signature-suivi`) sur fiches et services ; « Enregistré à la BCE » → « Les autres métiers de l'entreprise » + mention de la source (BCE) | contrôle : page-pauvre sans FAIL |
| 19 | F2 | fiche de faits commune / année / durée / demande | **non fait** : DESIGN.md (consigne « Ni commune, année, surface, durée, budget de chantier ») et données absentes (`null`) ; ajouté à `client/a-demander-au-client.md` | — |
| 21 | F2 | cartes métiers non cliquables | **fait** : flèche, titre souligné, carte entière cliquable, « Extensions et annexes » en tête, cartes resserrées sous 640 | HTML de / |
| 22, 3 | F2/F3 | toit masqué par l'en-tête, promesse faible | **fait en partie** : cadrage 50 % 38 % (toit de l'annexe visible sous la plaque), promesse à clamp(1,5rem, 2,75rem). Retrait de 20 px = largeur_max 1400 du cahier (bords bois), gardé | accueil-1440, apercu.png recopié |
| 23 | F2 | combles sombres | **fait en partie** : photos d'intérieur à brightness 1,14 ; grandes cellules 4/5. Les deux vignettes basse résolution restent à leur largeur max (pas d'agrandissement flou) | combles-pleine |
| 5 | F3 | extensions vide, combles dispersés | combles : fait par #11 ; extensions : non fait (deux postes seulement au dossier) | — |
| 6 | F3 | « samedi et dimanche fermé » | non fait : rendu par le composant Horaires du socle | — |
| 7 | F3 | conseil TVA réduite | non fait (conditionnel, repris d'exemples.json ; à trancher par le jury suivant) | — |
| 8, 25 | F3 | image-surdimensionnee | partiel : 2 → 1 WARN (vignettes de l'orbite plus grandes, `sizes` des fiches calé) | controle-revision.json |
| 24 | F3 | zone : majuscule, carte | majuscule faite (`::first-letter`) ; carte non faite | — |

Fichiers touchés : src/components/{Enseigne,Vue,Cartes}.astro, src/pages/{index,devis,entreprise}.astro, src/pages/services/[id].astro, src/pages/realisations/{index,[slug]}.astro, src/motion/{gsap,orbite}.ts, src/styles/gabarit.css (bloc « Révision 1 »), apercu.png.
