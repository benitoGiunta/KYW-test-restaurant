# Révision 2 · entreprise-generale-v3-d10 (jury p2, A_REVISER, note stricte 6,41)

## Arbitrages
- **Bascule (F2 n° 3 et n° 15)** : la recette de la signature et les consignes du cahier l'emportent sur le F1 n° 11 du jury p1 (lignes au repos). Au repos : la porte (neuf-03, consigne du cahier : pas d'état « Dehors » par défaut) et les six noms seuls ; la bascule révèle les lignes du côté choisi (3 éléments au plus) et, sous les boutons, un lien vers la page où voir l'ouvrage (Dehors : « Terrasses et allées en pierre bleue » ; Dedans : « Salles de bain : aménagements intérieurs »). Le survol ou le focus d'un nom révèle ses lignes. « Activer Dehors par défaut » : non appliqué (cahier).
- **Classement de la rénovation (F1 n° 12)** : un seul classement, celui du seuil : rénovation = Dedans partout (accueil, page service, fiches). Le bâtiment en pierre (isolation de façade, parement, pignon vitré ; deux photos sur trois citent toiture-façade) est rangé sous « Toiture, isolation et façade », côté Dehors (`data/metier.ts`, `PRINCIPAL`) : cela règle aussi le F2 n° 17.
- **Bouton devis de l'étape « Échange » (F2 n° 16)** : R5 exige l'appel sur l'étape de premier échange (`Deroule.astro`) ; il est gardé. La répétition est réduite en retirant le bouton du héros des pages service (reste : en-tête, étape Échange, appel de fin).
- **Envoi réel du formulaire (F1 n° 11)** : `Formulaire.astro` est un composant du socle d'une maquette statique ; aucun point d'envoi au dossier, pas de version maison ni de réception simulée. Ajouté à `client/a-demander-au-client.md`.
- **Récit des chantiers (F1 n° 9)** : demande de départ, contrainte, solution, résultat, commune, durée sont `null` dans `donnees.json` ; rien d'inventé. Ajouté à `client/a-demander-au-client.md`.

## Corrections
| # | Niv. | Correction | État | Preuve |
| --- | --- | --- | --- | --- |
| 1 | F1 | Annexe bois, étape « Le volume » | fait | `pages.ts` : « La structure à toit plat et le bardage bois sont posés, les panneaux gris aussi ; les châssis ne le sont pas encore. » |
| 9 | F1 | Fiches combles, abords, sdb sans récit | non fait | données `null` (voir Arbitrages) ; WARN page-pauvre inchangés |
| 10 | F1 | Séquence garage : vides, carré recadré | fait | cadre 3:2 en `contain` (format d'origine), colonne 1,55fr : cadre 766 × 511 à 1440, étapes 405 px (45svh, avant 495), texte au corps m ; droite du cadre 830 < gauche des étapes 882 ; capture `seq-garage-1440` |
| 11 | F1 | Envoi réel du formulaire | non fait | socle, point d'envoi à demander (Arbitrages) |
| 12 | F1 | Classement rénovation | fait | rénovation « Dedans » sur sa page et à l'accueil ; bâtiment en pierre « Dehors », service « Toiture, isolation et façade » (mesure Playwright) |
| 23 | F1 | R6 structure | fait (par les points 10, 14, 16, 18) | sections inchangées ; héros d'une seule grande photo, travaux décrits, étapes propres |
| 24 | F1 | R8 finition | fait (par les points 2, 10, 14, 20) | plus de photo agrandie, séquence au format d'origine sur un plan teinté, filets égarés retirés |
| 2 | F2 | Photos au-delà de largeur_max | fait | `Photo.astro` pose `data-lmax` et `--lmax` ; plafonds sur galerie, cartes, registre, séquence (cadre et flux), cadre de tête (`:has(img[data-lmax])`) ; galerie sans vues < 400 px quand une plus grande existe (combles : renovation-03 seule) ; mesure 8 pages × 1440/768/390 × normal/réduit : **0 image au-delà de son max** (avant : 424, 630-643, 1291 px) |
| 3, 15 | F2 | Bascule sans information | fait (partiel pour n° 15) | repos : 0 ligne visible à 1440/1366/390 ; Dehors : 4 lignes + légende liée ; bas de la bascule 783 (1440×900) et 710 (1366×768) |
| 13 | F2 | Filtres du registre | fait | une rangée continue Tous / Dehors / Dedans (2 rangées de boutons à 1440 au lieu de 3 blocs), compte des chantiers montrés (« 2 chantiers » après un filtre), grille amenée en vue (haut à 192 px) |
| 14 | F2 | Héros rénovation et toiture | fait | rénovation : transformation-04 seule (ouverture d'un mur porteur, Dedans) ; toiture-façade : transformation-08 (longère, toiture neuve) ; plus de duo |
| 16 | F2 | Étapes, questions, libellé | fait | étape « Devis » propre à chaque service (postes tirés de ses `inclus`) ; questions : toiture = zone + suivi, intérieur = rester chez soi + zone (plus de « Que noter avant de rénover ? » hors rénovation) ; « Pour quels projets » → « Les travaux du service » |
| 17 | F2 | Toiture-façade sans réalisation | fait | 1 réalisation liée (bâtiment en pierre) |
| 18 | F2 | Extensions « Annexes », « Garages » | fait | trois lignes relevées dans ses réalisations (annexes en blocs ou bardées de bois, baies et portiques métalliques, garages adossés) |
| 4 | F3 | « la brique viendra par-dessus » | fait | « Les murs du garage montent en blocs contre la maison. » |
| 5 | F3 | Séquences : texte petit face au vide | fait | voir n° 10 |
| 6 | F3 | Combles : trois photos sombres | fait | galerie réduite à renovation-03 (n° 2) |
| 7 | F3 | Pages pauvres | non fait | données courtes, à demander au client |
| 8 | F3 | Nom sur deux lignes à 390 | non fait | hauteur 39 px (deux lignes) ; plus d'une ligne de CSS pour tenir avec Appeler, Devis et Menu |
| 19 | F3 | Carte seule à 768 | fait | pleine largeur dès 640 px |
| 20 | F3 | Filets autour de la photo du seuil | fait | classe `filets` retirée du seuil |
| 21 | F3 | Sous-titre et bouton sur une ligne | fait | empilés et centrés sous le h1 |
| 22 | F3 | Menu mobile | fait | téléphone (plein) et e-mail en boutons, 328 × 51 à 360 |
| 25 | F2 | R2 hiérarchie | fait | bouton du héros service retiré ; seuil au repos sans lignes |
| 26 | F2 | R4 interaction | fait | bascule qui révèle lignes et lien ; filtre qui compte et amène les résultats |

## Contrôle
- Rebuild `scripts/build-site.mjs`, élagage, `controle-gabarit` 20 pages : **0 FAIL**, 16 WARN (page-pauvre 15, cliche-metier 1), `qa/controle-revision.json`. Aucun débordement (scrollWidth = largeur à 1440, 1366, 390, 360). `apercu.png` recopié (haut de l’accueil changé : seuil sans filets, chapeau empilé).
