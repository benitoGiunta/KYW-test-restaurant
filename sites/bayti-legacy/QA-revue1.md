# QA revue 1 — bayti / legacy (captures)

Statut : CAPTURES PARTIELLES. Seule la page d'accueil a un report.json complet ; la capture de `notre-histoire` a été interrompue (fermeture du navigateur), la page 404 n'a produit aucune capture.

## Pages
| Page | Dossier captures | Planche | Résultat |
|---|---|---|---|
| home (/bayti/legacy/) | .shots-bayti-legacy-revue1/home/ | .shots-bayti-legacy-revue1/home/planche.png | report.json complet |
| bayti-item (/notre-histoire/) | .shots-bayti-legacy-revue1/bayti-item/ | .shots-bayti-legacy-revue1/bayti-item/planche.png | captures partielles, pas de report.json |
| 404 | .shots-bayti-legacy-revue1/404/ | aucune | dossier vide |

## Chiffres (home, report.json)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe, violations sérieuses : 0
- CLS mobile : 0 ; LCP mobile : 1980 ms ; héros stabilisé : 2507 ms
- Débordement horizontal : non
- Cibles tactiles trop petites : 0
- Texte caché (réduit) : 0
- Mouvement réduit : non respecté (movingReduced = false)
- FPS desktop 60 ; FPS mobile 60
- Focus clavier : 0 focus sans contour visible, 0 focus invisible ; lien d'évitement non premier (skipLinkFirst = false)
- Hover sans changement : 2 ; éléments distinguables seulement par la couleur : 3
- Mouvement au repos : non

## Audit (audit.mjs, 7 pages crawlées)
- 0 FAIL, 3 WARN
- WARN /bayti/legacy/ : phrase répétée 5 fois « 11 h 00 à 19 h 00 Comptoir 18 h 00 à 21 h 00 Restaurant »
- WARN site : pas de robots.txt
- WARN site : pas de sitemap
- Page la plus lourde : /bayti/legacy/galerie/ (~2485 Ko ; images 2418 Ko ; 57 polices)

## Pour compléter
Relancer la capture de `notre-histoire` et de la 404 (`shoot.mjs <url> --out …`) pour obtenir leurs report.json et chiffres.
