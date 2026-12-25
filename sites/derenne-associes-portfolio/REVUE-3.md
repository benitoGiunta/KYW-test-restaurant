# Revue portfolio · Derenne & Associés · passe 3

Verdict : PUBLIABLE (0 F0, 0 F1, 1 F2, 7 F3)

Lecture en une ligne de l'idée du site : un panneau routier à messages variables annonce les domaines du cabinet
(roulage, accidents, assurances) et mène à la matière et aux avocats.

Scores /10
- design : 7 (identité tenue à 320, 390 et 1440 ; pages intérieures en longues listes de rangs semblables)
- usabilité : 8 (80 clics d'ancres entre pages sans écart ; téléphone et adresse au premier écran des 9 pages)
- créativité : 7 (panneau propre à un cabinet de roulage ; réduit à un bandeau de titre sur les pages intérieures)
- contenu : 8 (textes du cabinet, « à distance » ramené au premier rendez-vous, aucune invention relevée)
- technique : 8 (CLS bridé 0 à 0,007 ; 337 liens internes, 0 mort ; LCP bureau bridé à 5,5 s sur l'accueil)

## Vérification de REVISION-2

| id | résultat | preuve (mesures de cette passe) |
|---|---|---|
| F1-1 ancres depuis une autre page | corrigé | Clic depuis l'accueil (12 liens) et Matières (4) à 360, 390, 390 mouvement réduit, 900, 1440 : 80 clics, 0 écart de plus de 4 px ; 2 clics sous CPU x4 + 4G : cible à 76 px ; une molette après l'arrivée n'est pas reprise |
| F2-1 décalage sur connexion lente | corrigé, avec un effet de bord (F2-1 ci-dessous) | CPU x4 + 4G, deux passes : CLS accueil 0,005 à 0,007, Matières 0,004 à 0,007, Avocats 0,002, Rendez-vous 0,001, Mentions 0,001 au plus. Arial Narrow et Roboto non mesurés |
| F2-2 « à distance » | corrigé | Rendez-vous, accueil et Contact : « à distance » seulement pour le premier rendez-vous |

Pas de régression relevée : retour arrière identique (accueil, Matières, Publications à 390 et 1440), ancres de la même
page à 76 px, Tab et Maj+Tab à 390 (accueil, Matières, Rendez-vous) sans élément couvert, formulaire muet sans
JavaScript, `mailto` bien encodé (« Zoé & fils »).

## Contrôles

- Contrôle métier (QA-revue3.md) : aucune ALERTE. Passages §9 jugés : « spécialiste » (titre noté confirmé par
  l'annuaire dans `donnees.json`), « gagner du temps » (mission du cabinet), « succès » (frais récupérables), « expert »
  (frais), « meilleure » (titre d'article), « spécialisation » et « spécialisée » (diplômes), « à partir de 1998 » (date
  de CV), « 40 ans » (titre de publication). Aucun manquement.
- 9 pages (404 du site comprise) à 320, 390, 1440 : un h1, noindex, mention, logo, téléphone et adresse au premier
  écran, aucun débordement, aucun texte sous 17 px, 0 erreur console, 0 violation axe grave ou critique.
- Panneau : arrêté au troisième message après environ 5 s ; immobile en mouvement réduit.
- QA-revue3 « lien d'évitement en premier : non » et « mouvement réduit respecté : non » : lecture erronée du
  `report.json` (premier arrêt clavier « Aller au contenu », `moving: false`). Pas de défaut.

## Findings

### F2-1 · Accueil au bureau : LCP à 5,5 s sur connexion lente (effet du repli ajouté en révision 2)
`src/layouts/Base.astro` (`Repli titres`, `size-adjust`) et `src/components/Panneau.astro`. CPU x4 + 4G lente, sans
interaction : LCP 5 492 ms (1280x720), 5 508 ms (1440x900), 5 596 ms (1920x1080) ; la passe 2 mesurait 1 316 ms à 1440.
Cause : le premier message du panneau est peint avec le repli réduit (86 500 px² à 1440, contre 105 755 police chargée) ;
le message suivant, à 5 s, est plus grand (94 548 px²) et devient le LCP. Sans bridage : 116 ms. Téléphone non touché
(1 160 à 1 188 ms).
Correction : rendre aux messages du panneau un repli non réduit (`'Big Shoulders Display', 'Arial Narrow', system-ui`),
leur boîte ne dépendant pas du texte à vérifier par une nouvelle mesure du CLS et du LCP.

### F3 (déjà signalés, toujours présents)
1. Clic sur un voyant seul : le volet de la matière reste sous l'écran (haut à 883 px pour 844 ; 892 pour 900), sans
   défilement ni déplacement du focus.
2. 47 espaces sécables avant « : » « ; » « ? » « ! » « » » ou après « « » dans le HTML (42 sur l'accueil) : U+00A0.
3. Panneau : « Procédure au Tribunal de Police », « devant » ailleurs.
4. Texte masqué « Arrêter le panneau et voir la matière » même panneau arrêté.
5. `.coordonnees` hors repère (axe `region`, modéré, 9 pages).
6. Fiche Potelle : « Responsabilité, assurances, circulation routière » redouble les matières listées.
7. Me Michel Derenne, présenté « Avocat associé » comme sur le site du cabinet : absent de l'annuaire et des
   administrateurs BCE ; statut à confirmer par le cabinet avant publication réelle (`a_verifier` noté).

## Ce qui est bien (à ne pas casser)

1. Ancres entre pages, retour arrière et CLS : corrigés et mesurés à plusieurs largeurs.
2. Contenu tenu par les sources : honoraires complets avec leurs conditions, Mentions complètes, photos du cabinet.
3. Accès direct : téléphone et adresse au premier écran de chaque page ; formulaire avec mise en garde.
