# Rapport · sushi-world-namur · raw-skills (QA, phase 3)

## Résultat
Build OK (5 pages), `verifier-livraison.mjs` OK. axe (pages, familles ouvertes, 1440 et 390) : aucune violation. Aucun débordement horizontal. Détail R1 à R22 : CONTROLE.md.

## Corrigé en phase 3
- Carte : le texte de la sélection « Amazing Rolls » sortait du galet (bureau et mobile) ; courbes adoucies.
- Infos : numéro coupé sur deux lignes ; libellé du plan tronqué (« n° » sans 12).
- Maison : h1 à un mot par ligne ; néon « Enjoy your meal ! » rogné.
- Contraste : rose #e0338a sur soja à 4,26:1, remplacé par #e43e92.
- Mobile : doublon des actions du héros avec la barre collante ; « Accompagnements » coupé en plein mot.
- Pied : texte au bord du galet (courbes adoucies) ; horaires insécables ; un seul repère contentinfo ; barre mobile en `nav` nommée.

## Éléments absents (formule client)
- Descriptions : 57 des 286 plats sont affichés avec leur nom et leur prix seuls.
- Plan : schéma stylisé ; l'itinéraire exact s'ouvre par le lien « Ouvrir le plan ».
- Statut « ouvert / fermé » : non affiché ; les horaires sont donnés jour par jour.
- Photo de façade petite (600 px de large) : affichée à 400 px au plus.

## Réserves
- À 390, la façade de la page infos arrive sous le tableau des horaires.
- Aucun Lighthouse relancé ; LCP et CLS viennent de QA-build.md (avant corrections).
