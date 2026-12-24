# Rive Avocats, variante awwwards : DESIGN

## Brief
Sujet : cabinet d'avocates à Namur (rue Patenier 52), famille, jeunesse, étrangers, pénal. Publics : particuliers, familles, jeunes, personnes étrangères, personne pressée, assistant social ou tuteur qui oriente. Métier : appeler, écrire, trouver sa situation, comprendre le premier rendez-vous et son coût, venir. Ressources : textes du site, processus en 3 temps, portraits (Richir, Velle, Gribomont, Gilloteaux), duo, vue de Namur. Contraintes : statique, base `/rive-avocats/awwwards/`, déontologie avocat v1.

## Concepts (trois territoires ; originalité, adéquation, faisabilité sur 5 ; portabilité : bas = mieux)
| Concept | Phrase | Règle / verbe / typo / palette / signature | O | A | F | P |
|---|---|---|---|---|---|---|
| A. D'une rive à l'autre (nom et lieu) | Le cabinet fait passer de la situation à la réponse | ligne d'eau entre deux fonds ; traverser ; Gambetta + Switzer ; bleu et turquoise du logo ; ligne d'eau qui dérive (motion.md, boucle de tracé SVG) | 4 | 5 | 4 | 2 |
| B. La parole d'abord (métier : écouter) | La page commence par ce que vous dites | colonne en deux voix ; répondre ; serif romain et italique ; encre et blanc ; lignes qui se répondent | 3 | 3 | 4 | 4 |
| C. Le pli (forme : diagonale du logo) | Chaque matière se déplie | volets à 45 degrés ; déplier ; grotesque ; turquoise ; masques diagonaux | 3 | 2 | 3 | 3 |

Choix : A, seul concept qui échoue au test de l'échange (le nom, la rue à Namur, les deux cofondatrices et le premier contact en trois temps lui sont propres). C fournit le symbole du logo (favicon, en-tête). Ancre commune : A nom Rive ; B « l'écoute est la première étape » ; C logo.

## Concept Card
Idée : la page est une rivière à traverser, de votre situation à la réponse.
Métaphore : deux rives et un pont à trois arches.
Signature (et recette) : la ligne d'eau turquoise (`components/Eau.astro`, dérive horizontale en boucle, phase 2).
Émotion (3 premières secondes) : calme, on sait où appeler.
Verbe : traverser.
Capture : « Rive Avocats » en très grand, le duo, l'eau qui coupe la page.
Ancre : le nom du cabinet, Namur, deux cofondatrices, trois temps publiés du premier contact.
Théâtre : loader non (personne pressée) ; GL non (la ligne d'eau est un tracé SVG, rien ne justifie un shader).

## Système
Palette par rôle : ground #f2f7f6 (eau claire), ink #0c335a (bleu du logo), muted #3f5a72, line bleu à 20 %, accent #0a6b5d (turquoise foncé, liens et focus), eau/curtain #14b299 (turquoise du logo) et #0c335a. Références réelles : logo du cabinet, la Meuse sur la photo de Namur. Le bleu marine vient du logo, sans or ni serif en capitales.
Typo : Gambetta 500 (titres), Switzer 400 et 600 (texte, UI). Échelle `--t-mega` à `--t-xs` (tokens.css).
Grille 12 colonnes ; lignes fortes aux colonnes 1, 6/7 et 9 ; espacements `--s-s|m|l` ; rayon 0, seule exception les arches.
Mouvement (phase 2) : `ease.inOut` pour la traversée, `ease.out` pour les révélations ; hover : boutons remplis par l'eau, liens et nav soulignés turquoise ; repos : la ligne d'eau dérive lentement, arrêtée en motion réduite.

## Composition
```
Accueil   [ RIVE AVOCATS plein cadre ] [texte+appels | duo] ~~eau~~ [fond eau : écoute, 2 colonnes]
          [traversée : matière | situations] [3 arches] [histoire + 3 engagements 5/4/3] [vue Namur] ~~eau~~ [pied : Parlons-en]
Matières  [titre] [traversée détaillée + avocates] [appel]
Cabinet   [titre] [portrait A ........ / ........ portrait B] [autour d'elles : vignettes en arche] [fond eau]
RDV       [titre] [2 lignes appeler/écrire] [arches] [coût, adresse, heures] [vue]
```
Mobile 390 : une colonne, duo pleine largeur, h1 sur deux lignes à 27vw, arches empilées, nav sous la marque.
Généricité : grille d'icônes écartée (traversée situation/matière) ; hero centré écarté (nom plein cadre et duo) ; frise 01/02/03 écartée (arches, vraie séquence publiée).

## Sur-utilisation de la skill
1. [x] Trois concepts notés : § Concepts. 2. [x] Aucun exemple travaillé de concepts.md. 3. [x] Concept Card ci-dessus.
4. [x] Concept tenu au pied (`layouts/Base.astro` Eau + talon), matières (`pages/matieres.astro`), rendez-vous (Arches), 404 (« Entre deux rives »).
5. [x] Signature : `components/Eau.astro` (dérive à animer en phase 2). 6. [x] Palette : `styles/tokens.css`. 7. [x] Aucun défaut « to avoid » (§ Système). 8. [x] § Généricité.
9. [ ] Partiel : sélection et focus (`site.css`), favicon, pied et 404 faits ; OG `public/og.jpg` non vérifiée à l'œil.
10. [x] `public/fonts` 3 woff2, 2 préchargées. 11. [x] tokens.css. 12. [ ] à vérifier en capture. 13. [x] corps ≥ 17 px (`--t-body`). 14. [x] insécables « Me », apostrophes typographiques (`data/site.ts`).
15. [x] site.css `.grille`. 16. [x] familles : poster, statement, index, arches, paire, média. 17. [ ] à mesurer. 18. [ ] règles écrites (site.css @media), à vérifier en capture.
