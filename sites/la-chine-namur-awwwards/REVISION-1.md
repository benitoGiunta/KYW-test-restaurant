# Révision 1 · La Chine (Namur) · awwwards
Révision ciblée des F2 (aucun F0/F1). F3 non traités, sauf F3-3 (une réserve, une ligne). Preuves : grep de `dist/`, axe sur les 5 pages à 1440 et 390 px (règles ciblées), mesure de la bande. Build : sortie 0, 5 pages.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F2-1 | corrigé | `histoire.astro` : `tabindex="0"` + `aria-label="Photos : la rue, la salle, le jardin"` sur la bande, indice « Faites glisser… » sous 1024 px ; `site.css` : trois vignettes en `flex: 1 1 0` dès 1024 px (plus de défilement) | axe : 0 `scrollable-region-focusable` aux 2 largeurs ; 1440 px : bande 1440/1440, vignettes à droite 469/938/1407 (3 photos entières) ; 390 px : défilement conservé (1023/390), indice affiché, `tabIndex` 0 |
| F2-2 | corrigé | `site.ts` : « …ou à emporter. » | grep `comptoir` dans dist : 0 |
| F2-3 | corrigé | `site.ts` (maison n°75) : « Le canard laqué a sa propre famille… » ; `histoire.astro` : « du potage au canard laqué » (plus de chiffre) | grep `six canard` : 0 |
| F2-4 | corrigé | `index.astro`, `carte.astro` : « le début du numéro indique en général la famille » | grep `dizaine` : 0 |
| F2-5 | corrigé | `Pied.astro` : `<footer>` remplacé par `<section aria-label="Contact et horaires">` (leçon : `div` ferait apparaître `region`) | axe : 0 `landmark-no-duplicate-contentinfo`, 0 `region` ; 1 seul `<footer>` par page |
| F2-6 | corrigé | `carte.astro`, `reservation.astro`, `index.astro` : « Chaque plat porte son numéro » / « Les plats sont numérotés sur la carte » ; « Pour commander, pour réserver, composez le » du pied et du menu conservé (commande par téléphone prouvée au dossier) | grep des 3 anciennes phrases dans dist : 0 |
| F3-3 | corrigé en passant | `histoire.astro` : « (d’après le restaurant) » sous le chiffre 2000 | lecture du source |

Hypothèses : la règle des familles est reformulée sans promesse d'exactitude (120 est une exception) ; le décompte des canards n'est plus affiché. DESIGN.md inchangé (concept, palette, motion intacts). Corrigés 7 (6 F2 + F3-3), refusés 0, impossibles 0. Publiable : oui.
