# Révision 1 · Novobel raw-skills

Portée : F1 et F2 de REVUE-1.md (aucun F0). F3 non traités. Vérification ciblée : build, mini-script Playwright (320, 360, 375, 390, 768, 1024, 1440), captures de l'accueil, du contact et du métier, grep dans `dist/`.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| R-01 | corrigé | grille `minmax(0,1fr)`, h1 `min(var(--t-affiche), 10.5vw)` (site.css) | aucun `scrollWidth` supérieur à la largeur, 5 pages, 7 largeurs |
| R-02 | corrigé | Plaque sous la photo sous 64 rem, à droite dès 64 rem, cadrage 45 % (site.css, index.astro) | captures 320, 390, 768, 1024, 1440 : table et fauteuils visibles |
| R-03 | corrigé | `.entete` retiré de la règle de focus jaune (site.css) | contour de « Le métier » : rgb(31,31,31) |
| T-04 | corrigé | h1 « Une approche familiale à Namur », « Les administrateurs », descriptions (maison.astro, index.astro) | grep « famille Mata » : 0 |
| T-05 | corrigé | formules « gestion de projet » du dossier (index, metier, site.ts) | grep « seule équipe », « seul interlocuteur », « même chantier » : 0 |
| T-06 | corrigé | légende « Photo d’illustration » sur 01, 03, 05, 12, 14 ; alt de 09 limité au visible (Photo.astro, pages) | 5 légendes dans dist |
| R-07 | corrigé | `et&nbsp;rénovation`, corps fluide (index.astro, site.css) | 1024×768 : 3 lignes |
| R-08 | corrigé | marche masquée sur mobile, mention « Schéma » (site.css, contact.astro) | capture contact 390 |
| R-09 | corrigé | en-tête non collant sous 48 rem, masque supprimé (site.css) | hauteur 116 px de 320 à 390, navigation sans débordement |
| T-10 | corrigé | « Nos quatre projets », « Nos valeurs / Nos engagements », lignes de services factuelles, case « Ouvrage » supprimée | grep : 0 |
| T-11 | corrigé | h2 métier « Nous gérons aussi votre projet » | capture métier 390 |

Hypothèses : les noms des administrateurs (BCE, donnees.json) sont conservés sous un titre neutre, comme le permet la revue. La place de Novobel (rénovation, pas un restaurant) dans le lot reste à trancher par la session mère.
