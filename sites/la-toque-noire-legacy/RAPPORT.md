# La Toque Noire · variante legacy · 2026-12-01

## QA phase 3 (construction-3)
`QA-build.md` (agent captures) était absent : captures ciblées faites ici (1440 et 375 pleine page, 3 routes, 320 contact), lues par planches.

| Contrôle | Résultat |
|---|---|
| Build `pnpm build:site` | passe ; `pnpm index` passé |
| noindex + `kyw-signature` | présents sur /, avis/, contact/, 404 |
| Images cassées, h1, débordement horizontal (1440, 375, 320) | 0 cassée, 1 h1, aucun débordement |
| sloplint `--render` (3 URL) | 0 FAIL ; REFLEX restants : 59 (écart 60 px avant le pied), 78 (titres de section sous un hero de 84 px), 77 (« Pour finir » mince, page carte longue) ; WAIVED 44c ; WARN 77 (4 sections, one-page de carte) |
| `--kept` | non comparable (avant = HTML sauvegardé non rendu) ; avant 176 FAIL, 33 REFLEX |
| Finish review par sous-agent | non faite (pas d'outil Agent) ; auto-lecture des planches, marquée `self` |

## Corrections
1. Deux descriptions de vins commençaient une phrase en minuscule (« cacao. vin », « rouges. finale ») : virgules (`carte.json`).
2. REFLEX 75 : `.avis-texte` interligne 1,25 passé à 1,3.
3. REFLEX 78 partiel : titres de bloc de l'avis passés à `--text-3xl` (39 px).
4. REFLEX 49b : lien `tel:` coupé sur 2 lignes à 320 px ; `white-space: nowrap`, vérifié à 320 et 375 (1 rectangle par lien).

## Non corrigé (décision)
REFLEX 59/77/78 : page unique de carte longue, posture « still » assumée ; l'agrandissement des titres de section romprait la hiérarchie carte. Gate 8/32 (rotation du log) et log hallmark non rejoués faute de budget.

## Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Photos de remplacement (Wikimedia, crédits au pied) | hero cave, ambiance, horaires | CC BY / BY-SA | photos du restaurant |
| Notes Takeaway 5 étoiles/54, Google 4,3/297, Tripadvisor 4,1/54 | /avis/ | issues du dossier, mention « à vérifier avec le client » | valeurs confirmées |
| Avis (6) | /avis/ | repris mot pour mot, attribués | à vérifier |
| Horaires | accueil | relevés d'annuaires, « à confirmer » | horaires confirmés |

## Demande de matériel
Photo la plus utile : la salle ou le plat signature (truffe) en 1600 px de large, pour remplacer les images Wikimedia.

## Leçons
Voir data/usage/test-3/lecons-proposees/la-toque-noire.md.
