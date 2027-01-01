# Revue raw-skills · O'Poké · passe 3

Verdict : **A_CORRIGER** (0 F0, 0 F1, 1 F2, 8 F3)

Les deux corrections de REVISION-2 sont faites. Reste un défaut apparu avec la seconde : à 768 × 1024, les noms des trois formats sont tronqués à l'ouverture. Toutes les conditions chiffrées de PUBLIABLE sont remplies par ailleurs.

Idée du site : le « O » rouge du logo devient le bol (anneaux autour des photos et des formats, roue des sauces), sur une typographie très grasse et une carte à filets.

## Scores /10

- Design : 7. Un seul bol à l'écran à toutes les largeurs testées ; anneaux coupés sur le premier écran à 768 px.
- Usabilité : 8. Aucun débordement de 320 à 1440 px, aucune cible sous 24 px, 0 lien interne mort.
- Créativité : 6. Inchangé : anneaux et roue des sauces propres au lieu, photos génériques recadrées.
- Contenu : 7. Aucun texte modifié par la révision 2 ; carte comparée à la passe 2.
- Technique : 8. Horaires JSON-LD valides, CLS 0,000, LCP 0,9 à 1,4 s (CPU x4, réseau ralenti), 0 erreur console.

Contrôles faits : QA-revue3 et planche de l'accueil ; accueil à 15 tailles (320 × 568 à 1440 × 900, paysage compris) ; 5 pages à 320, 390, 768 et 1440 px (débordement, cibles, console, axe complet) ; 38 liens relevés, internes tous en 200 (externes non ouverts) ; CLS et LCP en une passe à 390, 768 et 1440. Pas de reconstruction (build du QA : exit 0).

## Corrections annoncées par REVISION-2

| id | résultat | preuve |
|---|---|---|
| R2-1 | vérifié | JSON-LD parsé : 10 créneaux, mercredi à dimanche, 11:30 à 14:15 et 17:30 à 21:15, conforme à `donnees.json` ; même contenu sur les 5 pages |
| R2-2 | vérifié, **défaut induit** (R3-1) | `.scene-bol` masqué et bandeau présent à 601, 700, 768, 800, 820, 844, 860 ; bol seul à 390 et 600 ; bandeau seul à 861 et plus |

## Findings

### F2 mineur

1. **R3-1 · Noms des formats tronqués au premier écran sur tablette.** Accueil à 768 × 1024, sans défiler : « · bowl petit », « · bowl grand », « ·nto », anneaux ouverts ; même état après un aller-retour de défilement. Cause : `src/styles/mouvement.css:60` applique le `mask-image` du tracé à tout `.anneau`, texte compris, au rythme de `view()` (`--tour` figé à 274° tant qu'on ne défile pas). Le héros, raccourci par `min-height: 0` (révision 2, `src/styles/global.css:231`), fait remonter la section « Deux tailles » dans le premier écran. Complet à 820 × 1180, presque à 834 × 1112. D'après le CSS, tout arrêt de défilement avec un anneau à cheval sur le bas de l'écran donne le même état, quelle que soit la largeur. Correction : ne pas masquer les anneaux porteurs de texte, par exemple `main .anneau:not(.scene-bol .anneau, .tailles .anneau)` à la ligne 60 et dans le repli des lignes 63 et 64 (ou ne tracer qu'un pseudo-élément sans texte) ; revérifier à 768 × 1024 sans défiler.

### F3 finitions

2. **F3-1** (reste) : axe modéré `landmark-no-duplicate-contentinfo` sur les 5 pages ; aucune autre violation.
3. **F3-2** (reste, non revérifié) : grands vides dans la grille de la carte à 1024 et 1440 px.
4. **F3-3** (reste) : « Saint- / Rémy » coupé au trait d'union dans le sous-titre (601 à 860 px et au-delà) ; utiliser U+2011.
5. **F3-4** (reste, non revérifié) : images OG en polices de repli.
6. **F3-5** (reste) : « Les sauces » à l'adresse `/esprit/`.
7. **R2-3** (reste) : à 360 × 640, le bouton du héros va de 631 à 683 px, sous le pli ; à 844 × 390, il dépasse de 9 px.
8. **R2-4** (reste) : « moutarde sucré » (libellé du site client) à faire confirmer.
9. **R3-2** : `404.html` déclare la canonique `/o-poke/raw-skills/404/`, adresse sans fichier ; retirer la canonique sur la 404.

## Ce qui est bien (à ne pas casser)

1. Mise en page sans débordement, CLS nul, héros tablette net à deux colonnes puis bandeau.
2. Horaires cohérents entre texte, pied et JSON-LD.
3. Identité tirée du logo : anneaux des formats, roue des sauces.
