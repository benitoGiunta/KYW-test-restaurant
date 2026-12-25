# Revue portfolio · Derenne & Associés · passe 2

Verdict : A_CORRIGER (0 F0, 1 F1, 2 F2, 7 F3)

Lecture en une ligne de l'idée du site : un panneau routier à messages variables qui annonce les domaines du cabinet
(roulage, accidents, assurances) et mène à la matière et aux avocats.

Scores /10
- design : 7 (identité tenue, panneau lisible au repos ; pages intérieures en longues listes de rangs semblables)
- usabilité : 6 (téléphone et adresse au premier écran partout ; des liens vers une matière ou une fiche arrivent sous l'en-tête)
- créativité : 7 (panneau propre à un cabinet de roulage ; réduit ensuite à un bandeau de titre)
- contenu : 8 (textes du cabinet, 43 publications retrouvées dans les sources ; une phrase élargit « à distance »)
- technique : 7 (9 pages : 0 erreur, 0 débordement, 0 lien mort sur 337, 0 violation axe grave ; CLS bridé au-dessus de 0,05)

## Vérification de REVISION-1

| id | résultat | preuve (mesures de cette passe) |
|---|---|---|
| F1-1 ancres de Matières | corrigé sur la page et via le menu ; défaut voisin : F1-1 ci-dessous | 5 liens, souris, clavier, menu, à 390 et 1440 : section à 76 px |
| F1-2 focus sous la barre d'appel | corrigé | Tab et Maj+Tab à 390 (8 pages) et 320, Maj+Tab à 900 et 1440 : aucun élément couvert |
| F1-3 « Avocat associé » | corrigé | Mentions : 3 associés, 4 collaborateurs, 6 inscrits (sans Me Derenne) |
| F2-1 retour arrière | corrigé | position identique à 390, 900, 1440 et 390 en mouvement réduit |
| F2-2 LCP | corrigé | 152 ms à 1440 sans bridage ; CPU x4 + 4G : 1316 ms (1440), 1080 ms (390) |
| F2-3 protection juridique | corrigé | 0 occurrence de la 2e phrase dans `dist/` |
| F2-4 phrase sans sujet | corrigé | « Le cabinet est situé au cœur de Namur… » |

## Contrôles

- Contrôle métier (QA-revue2.md) : aucune ALERTE. Passages §9 jugés : « spécialiste » (titre sourcé), « gagner du
  temps » (mission du cabinet, mot pour mot), « succès » (frais récupérables), « expert » (frais), « meilleure » (titre
  d'article), « finalité spécialisée » (intitulés de diplômes). Aucun manquement.
- Couples avocat ↔ matière de la page Matières contre `donnees.json` : aucune attribution non prouvée.
- Honoraires : phrases du cabinet, le pourcentage placé en complément de la méthode de base.
- 9 pages à 320x640, 390x844, 1440x900 : un h1, `lang`, noindex, mention, logo, téléphone et adresse au premier écran,
  aucun texte sous 17 px. Sans JavaScript : bouton désactivé, `noscript`, rien ne part. Aucun stockage ni cookie.
  Menu mobile refermé par Échap.

## Findings

### F1-1 · Les liens d'une autre page vers une matière ou une fiche arrivent au mauvais endroit
`src/engine/astro.ts` (`arrivee()`, puis `enter()`). Clic réel, repos 2,5 à 3 s, deux passes identiques ; bas de
l'en-tête à 66 px (390) et 67 px (1440).
- Accueil → « Circulation routière » à 390 et 360 : titre à y=19, caché sous l'en-tête
  (capture `.shots-derenne-associes-portfolio-revue2/r2/ancre-acc-390.png`).
- Accueil ou Matières → fiche de Me Potelle : titre à y=8 (390) et 21 (1440) ; la visiteuse ou le visiteur voit
  « Matières » sans le nom (`r2/fiche-potelle-390-no-preference.png`).
- Aussi : Me Vanhooland à 390 (titre à 59, partiellement couvert) ; « Réparation du dommage » et Me Cataldo décalés de
  31 à 56 px selon la largeur.
- Le chargement direct de la même URL tombe juste (section à 76 px) ; le mouvement réduit a le même défaut.

Correction : après `enter()`, quand l'URL a un `#`, recalculer la position et la reposer (`placeScroll`), comme pour le
retour arrière : la hauteur de la page n'est vraisemblablement pas finale au premier calcul. Tester les 7 fiches et les
5 matières depuis l'accueil et Matières à 360, 390 et 1440.

### F2-1 · Décalage de mise en page au chargement sur connexion lente
CPU x4 + 4G lente, deux passes : CLS 0,075 (accueil 1440, à ~1,2 s le bloc du panneau remonte de 76 px et grandit),
0,082 (Matières 390, les intitulés de la liste passent de 83 à 52 px). Accueil 390 : 0,048. Sans bridage : 0,001.
Cause probable : bascule de la police de repli vers Big Shoulders (`font-display: swap`, malgré le préchargement).
Correction : `@font-face` de repli ajusté (`size-adjust`) dans la pile des titres, puis remesurer.

### F2-2 · « Consultations uniquement sur rendez-vous, à Namur ou à distance. »
`src/pages/rendez-vous.astro:9`. Le site du cabinet n'annonce « à distance » que pour le premier rendez-vous
(`domaines-dactivite__circulation-routiere.txt`) ; la phrase l'étend à toutes les consultations.
Correction : « Consultations uniquement sur rendez-vous. Premier rendez-vous à Namur ou à distance. »

### F3 (non traités en révision 1, toujours présents)
1. Clic sur un voyant : le volet s'ouvre sous l'écran (haut à 883 px pour 844 ; 892 pour 900), sans défilement, focus
   ni annonce.
2. 47 espaces sécables avant « : » « ; » ou dans « » (42 sur l'accueil) : U+00A0.
3. Panneau, désormais premier message : « Procédure au Tribunal de Police », « devant » ailleurs.
4. Texte masqué « Arrêter le panneau et voir la matière » même panneau arrêté.
5. `.coordonnees` hors repère (axe `region`, modéré, 9 pages).
6. Fiche Potelle : « Responsabilité, assurances, circulation routière » redouble les matières listées.
7. Me Michel Derenne : statut à confirmer par le cabinet avant publication réelle (`a_verifier` noté).

## Ce qui est bien (à ne pas casser)

1. Ancres de la page Matières, retour arrière et focus sous la barre d'appel : corrigés et stables.
2. Contenu tenu par les sources : honoraires complets dans leurs conditions, Mentions complètes, aucune photo de banque.
3. Accès direct : téléphone et adresse au premier écran de chaque page ; formulaire avec mise en garde, muet sans JS.
