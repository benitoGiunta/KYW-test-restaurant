# Revue portfolio · Cabinet d'avocats Bouvier · passe 2

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 1 · F2 : 1 · F3 : 8)

Lecture en une ligne de l'idée du site : on fait tourner une roue de questions et de situations, et la fiche en face dit qui s'en occupe et comment appeler.

## Scores /10
- Design 7 : aplats et typographie cohérents sur les 9 pages ; les phrases voisines de la roue sont coupées au bord haut et bas (capture 1024x700).
- Usabilité 8 : nom, téléphone et adresse au premier écran des 9 routes à 320, 360, 844x390, 1024x700, 1100x800, 1280x720 et 1366x768 ; menu, ancres et clavier sans défaut.
- Créativité 7 : la roue bouclée reste la signature, mais elle ne montre plus qu'une voisine de chaque côté à 1024x700, 1280x720 et 1366x768.
- Contenu 8,5 : 29 matières, aucune attribution non prouvée, aucune matière de fiche perdue.
- Technique 9 : axe 0 violation sur 9 pages à 390 et 1440, 0 erreur console, 0 requête en échec, 0 débordement, aucun texte sous 17 px.

## Corrections annoncées par REVISION-1

| Finding passe 1 | État | Preuve |
|---|---|---|
| F1-1 roue petite et pâle | **partiel** | corps ≥ 17,2 px et opacité 0,75 de 801 à 1920 px, Fin et Début gardent le focus visible ; les voisines sont rognées (F1-1 ci-dessous) |
| F1-2 cinq matières absentes | corrigé | 29 matières sur `/matieres/`, `knowsAbout` 29 ; fiches `/avocats/` = `donnees.json` pour les six |
| F2-1 focus sous le menu | corrigé | à 390 et 900, Tab et Maj+Tab hors du menu le ferment ; le bouton ouvre et referme ; le clic sur un lien navigue |
| F2-2 « Avocat » au féminin | corrigé | « avocate » pour Justine, Lise et Claire (`/avocats/`, `/mentions/`) |
| F2-3 premier rendez-vous | corrigé | chapô retiré, phrase du cabinet, avis de fixation après les étapes |
| F2-4 « telles que » | corrigé | « Les honoraires couvrent notamment : … » |
| F2-5 provenance | corrigé | « Délégués à la protection des données : … (info@bouvier.be) », conforme à `privacy.txt:77-79` |

## Contrôle métier (relancé), chaque ALERTE jugée
- « préférentiel » (3) : **justifié**. Libellés identiques à `matieres_preferentielles_annuaire` (Thibault, Geoffroy, Henri), aucun chez les trois autres.
- « spécialisation » (§ 9) : intitulés de diplômes. « 40% » et « 5000% » : adresse encodée d'un lien.
- Liens avocats.be 200, code lié sur les 9 pages, 0 police tierce, protection des données présente, pied KYW à 17 px.
- Sans JavaScript : `/rendez-vous/` en `post` `mailto:`, bouton désactivé, `noscript`, 0 requête à la touche Entrée.

## Findings

### F1-1 · Roue : les phrases voisines sont coupées et passent dans le fondu (reste de F1-1)
`src/components/Roue.astro:95-98`. La visibilité d'un cran se calcule avec l'écart vertical à gauche (`rayon` = 40,5 rem). La fin de la ligne est plus loin du centre de rotation, descend ou monte davantage et sort de `.roue` (`overflow: clip`). Depuis que le plancher est à 17,2 px, les lignes sont plus longues. REVISION-1 annonce « crans tombant dans le fondu masqués » : ce n'est pas le cas.

Mesure caractère par caractère, crans non sélectionnés affichés, sur les 38 positions :

| Fenêtre | Voisines rognées ou dans le fondu | Dont hors de la boîte | Pire cas (hors + fondus / total) |
|---|---|---|---|
| 801x700 | 76 / 76 | 69 | 9 + 8 / 28 |
| 1024x700 | 76 / 76 | 69 | 20 + 7 / 39 |
| 1280x720 | 74 / 76 | 56 | 26 + 8 / 50 |
| 1366x768 | 46 / 76 | 30 | 14 + 9 / 51 |
| 1440x900 | 122 / 228 | 101 | 35 + 7 / 51 |
| 1920x1080 | 102 / 228 | 54 | 19 + 7 / 43 |

Preuve : `.shots-bouvier-avocats-portfolio-revue2/roue-1024.png` (« Mise en place de don… », « J'ai besoin d'un con… » : les deux seules voisines sont coupées) et `roue-1440.png` (« Représentation d… », « Mon locataire ne… »).

**Correction** : placer les crans sur l'arc sans que la fin de ligne dérive, par exemple `translate(cos·R − R, sin·R)` avec une rotation locale faible (un quart de l'angle) autour de la pastille, puis masquer tout cran dont la boîte du texte, extrémité droite comprise, dépasse 4 % à 96 % de la hauteur. Vérifier par la même mesure à 1024x700, 1280x720 et 1440x900 : 0 caractère hors boîte ou dans le fondu.

### F2-1 · Roue réduite à trois phrases sur les portables courants
`Roue.astro:98`. À 1024x700, 1280x720 et 1366x768, trois crans sont visibles (un de chaque côté) ; 5 à 1100x800, 7 à 1440x900. L'idée « 38 situations sur une roue » se lit mal. À 1366x768, le deuxième cran est écarté pour environ 1 px (`ecartY + 10 <= hauteur * 0.46`).
**Correction** : avec F1-1, réduire l'angle `PAS` quand la roue fait moins de 480 px de haut, pour garder au moins deux voisines de chaque côté.

### F3
- F3-1 (passe 1, non revérifié) Sans JavaScript à 1440, colonne droite vide au premier écran.
- F3-2 (passe 1, non revérifié) Mouvement réduit au bureau : liste arrêtée au 13e cran sans indice de défilement.
- F3-3 (passe 1, non revérifié) Le compteur `aria-live` n'annonce qu'un nombre.
- F3-4 404 : toujours aucune phrase (« Cette adresse ne mène à aucune page. »).
- F3-5 `/avocats/` : « Droit fiscal », « Droit commercial » (Thibault) et « Droit social » (Henri) deux fois dans la même carte.
- F3-6 `/mentions/` : « l’Ordre de leur barreau », nommer l'Ordre des avocats du barreau de Namur-Dinant.
- F3-7 Accueil : « Un conseil juridique constructif ne peut être donné… » deux fois à un écran d'écart (fiche « J'ai besoin d'un conseil » et étape 2). Raccourcir l'étape 2 à « La consultation est fixée pendant cet appel. »
- F3-8 À 801 px, le compteur « 38 / 38 » passe seul à la ligne sous les boutons de la roue.

## Ce qui est bien (à ne pas casser)
1. Nom, téléphone et adresse au premier écran partout, aucun focus masqué en Maj+Tab (accueil, matières, avocats à 390, 1024, 1440).
2. Rigueur des faits : libellés de matières par fiche, barreau seulement quand il est prouvé, aucun montant.
3. Menu et formulaire : fermeture propre au clavier, rien ne part sans JavaScript.

## Hypothèses et limites
- Les « Matières préférentielles » de l'annuaire valent preuve du rattachement ; l'annuaire n'a pas été relu à cette passe (relu en passe 1).
- `dist/` commité (aucun fichier de `src/` ou `public/` plus récent) ; captures de `QA-revue2.md` et mesures maison sur les 9 routes.
