# Anti-slop · arcis-avocats-legacy (avocat v2, 24/12/2026)

## Mesures Impeccable 4.13.20
| | total | slop | défauts distincts |
|---|---|---|---|
| avant | 7 | 7 | 2 |
| après | 7 | 7 | 2 |

Les deux défauts restants sont gardés ; les retouches sont des tics que le détecteur ne voit pas.

## Texte (7 retouches)
- Accueil, méta : « au service des » devient « pour les ».
- Accueil, « Les avocates » : « à taille humaine, au service des » retiré (cliché).
- « Nos valeurs » : chapô « Efficacité, Écoute et Transparence. » retiré (répétait la liste ; photo et titre en place).
- Valeur « Efficacité » : « de manière proactive, avec des solutions juridiques adaptées » devient « de prendre les devants ».
- « Prendre rendez-vous » : le chapô s'adresse au visiteur, sans décrire le site.
- Fiche Devies : « axé sur les valeurs humaines, la transparence et la qualité du travail » retiré (triade ; fondation et date gardées).
- Titres des contributions : espaces insécables avant la ponctuation haute et dans les guillemets.

## UI, faux contenu, mouvement
- Rien à retirer : pas de surtitre, de capitales espacées, de flèche, de dégradé décoratif ni de faux contenu.
- Boucles : grep `ticker|repeat|wrap(|setInterval|infinite|requestAnimationFrame` sur `src/` = 0 ; 0 animation active au repos.

## Signalements gardés
- `overused-font` Montserrat (6 pages) : police de la DA.
- `side-tab` `[data-trait]::before` : trait de section déclaré dans DESIGN.md (reveal unique, une fois), horizontal.

## Contrôles
- Build OK ; contrôle métier sans ALERTE (les 3 extraits § 9 sont des titres et intitulés sourcés).
- Accueil et fiche Preumont à 1440 et 390 : 0 débordement, 0 erreur console, site reconnaissable.
- `og.jpg` inchangée (texte du premier écran non modifié). Aucun fait retiré ; aucun commit.
