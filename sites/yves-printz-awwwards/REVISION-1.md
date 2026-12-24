# Révision 1 (awwwards, yves-printz)

10 findings F0 à F2 corrigés, 0 refusé, 0 impossible. F3 hors périmètre de la révision ciblée.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | majoration de 25 % (délai de 48 h, avocat non à l'initiative) après le taux (site.ts) | grep dist/honoraires : présent |
| F1-1 | corrigé | `.intercalaire:has(:focus-visible){z-index:7}` (site.css) | Tab et Maj+Tab, accueil et Matières, 1440x900, 1280x600, 900x700 : 0 lien caché |
| F1-2 | corrigé | lien sous le formulaire (rendez-vous.astro) ; pied « Mentions légales » sur les pages sans bloc Appel (Base.astro) | lien présent sur 6 pages aux 6 largeurs |
| F1-3 | corrigé | h2 « Les six matières du cabinet. » ; Matières reprend la phrase publiée (index, matieres) | grep dist : 0 « un seul avocat » |
| F1-4 | corrigé | rue et commune sous le chapeau du héros (index.astro) | bas de la ligne à 429 px sur 390x844, 506 px sur 320x700 |
| F2-1 | corrigé | situations, onglets, navigation à `--t-body` (site.css) | 17 px mesurés à 360 et 390 ; en-tête 74 px, pas de débordement 320 à 1440 |
| F2-2 | corrigé | rideau 0,35 s + 0,4 s (motion/transition.ts) | 748 ms du clic à la page découverte (390 px) |
| F2-3 | corrigé | « Voir le droit … », « Les six matières. », « Honoraires et frais » (site.ts, Farde, pages) | grep dist : 0 ancienne formule |
| F2-4 | corrigé | accueil : une phrase et un lien pour les valeurs, sans la liste du parcours (index.astro) | capture ciblée |
| F2-5 | corrigé | deux textes de matières en phrases complètes (site.ts) | relecture contre donnees.json |
| F2-6 | corrigé | échelle 4 % supprimée ; feuilles de même hauteur (farde.ts `egaliser`) ; marges compensées ; corps sous la bande d'onglet (site.css) | onglets à 0, 52, 104, 156, 208, 260 px (± 2, soulèvement), avec et sans mouvement |

Sans JS, les hauteurs ne sont pas égalisées : la pile reste lisible, le pas peut être irrégulier en fin de course.
