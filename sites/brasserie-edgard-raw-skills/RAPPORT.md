# Rapport · Brasserie Edgard · raw-skills

## QA
- 5 pages (accueil, carte, la maison, infos, 404). Audit de l'agent « captures » : 0 FAIL, erreurs console 0, débordement horizontal 0.
- La violation axe de la « 404 » de l'agent captures concerne la 404 racine du serveur local, pas la page `404.html` du site (audit par URL : 0 FAIL).
- WARN assumés : phrases répétées (horaires dans le pied, 3 signatures de la carte), robots.txt et sitemap à la racine (le site est en noindex).

## Corrections de phase 3
1. Accueil bureau : le panneau de texte recouvrait l'enseigne en transparence. Photo recadrée (55 % de la largeur), panneau opaque et plus étroit.
2. h1 des pages La maison et Infos sous les 500 px à 1440 ; coupure « Chaussée de » corrigée.
3. Surtitre mobile porté à 15 px ; « 5 plats » sur une ligne ; espace entre titre et chapeau des pages intérieures et de la 404.
4. Photos des trois assiettes servies jusqu'à 1000 px ; DESIGN.md : graisse de police invalide au lint ; description de la 404 allongée.

## Ce qui manque (formules client)
- Moules en saison : « Prix du jour ».
- Aucune note ni distinction affichée.
- Placeholders inventés : aucun.

Détail des règles : `CONTROLE.md`.
