# QA build : entreprise-generale-d09-agrandir-a-la-main

Build : `scripts/build-site.mjs`, 6 pages construites, exit 0. Serveur statique `dist` sur le port 4516 (arrêté après les captures).

Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d09-agrandir-a-la-main-build/`
Audit : `.logs/entreprise-generale-d09-agrandir-a-la-main-build-audit.log`
Shoot : `.logs/entreprise-generale-d09-agrandir-a-la-main-build-shoot.log`

Le shoot a capturé 3 pages (home, agrandissements, 404). L'audit a crawlé 5 pages. Les pages `realisations`, `entreprise` et `devis` n'ont pas de dossier de capture.

## Page `home` (`/gabarits/entreprise-generale-d09-agrandir-a-la-main/`)

- Captures : `.shots-entreprise-generale-d09-agrandir-a-la-main-build/home/` (`report.json`, `d-*.png`, `m-*.png`, `h-*.png`, `k-*.png`, `r-*.png`)
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d09-agrandir-a-la-main-build/home/planche.png` (1920 x 5280)
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 0 (sérieuses : 0)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 112 ms (`h1#titre-plateau`) ; mobile 952 ms (`p`)
- Débordement horizontal : non ; éléments hors écran : 0 ; texte caché réduit : 0
- Cibles tactiles trop petites : 0
- Clavier : focus invisible 0 ; focus sans indicateur visible 0 ; lien d'évitement en premier : non
- Survol sans changement : 1
- FPS : bureau 59 ; mobile 59
- Mouvement : actif à l'arrêt (idleMotion true, idleAt "top") ; mouvement réduit non géré (movingReduced false)

## Page `gabarits-item` (`/gabarits/entreprise-generale-d09-agrandir-a-la-main/agrandissements/`)

- Captures : `.shots-entreprise-generale-d09-agrandir-a-la-main-build/gabarits-item/` (`report.json`, `d-*.png`, `m-*.png`, `h-*.png`, `k-*.png`, `r-*.png`)
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d09-agrandir-a-la-main-build/gabarits-item/planche.png` (1920 x 5280)
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 0 (sérieuses : 0)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 140 ms (`img`) ; mobile 916 ms (`p.lead`)
- Débordement horizontal : non ; éléments hors écran : 0 ; texte caché réduit : 0
- Cibles tactiles trop petites : 0
- Clavier : focus invisible 0 ; focus sans indicateur visible 0 ; lien d'évitement en premier : non
- Survol sans changement : 2
- FPS : bureau 60 ; mobile 60
- Mouvement : idleMotion false ; mouvement réduit non géré (movingReduced false)

## Page `404` (`/__shoot-missing-page-*`, page 404 du build)

- Captures : `.shots-entreprise-generale-d09-agrandir-a-la-main-build/404/` (`report.json`, `d-*.png`, `m-*.png`, `h-*.png`, `k-*.png`, `r-*.png`)
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d09-agrandir-a-la-main-build/404/planche.png` (1920 x 5280)
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 1 sérieuse, `color-contrast` x2
- CLS : bureau 0 ; mobile 0
- LCP : bureau 36 ms (`p`) ; mobile 344 ms (`p`)
- Débordement horizontal : non ; éléments hors écran : 0 ; texte caché réduit : 0
- Cibles tactiles trop petites : 1 (bureau et mobile : « la page d'accueil » 128 x 20)
- Clavier : focus invisible 0 ; focus sans indicateur visible 0 ; lien d'évitement en premier : non
- Survol sans changement : 2
- FPS : bureau 61 ; mobile 60

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 10
  - `/gabarits/entreprise-generale-d09-agrandir-a-la-main/` : phrase répétée 2x « Une pièce de plus, contre la maison, ouverte sur le jardin. »
  - `/gabarits/entreprise-generale-d09-agrandir-a-la-main/` : phrase répétée 3x « Maçonnerie en blocs, briques, pierre, pierre bleue »
  - `/gabarits/entreprise-generale-d09-agrandir-a-la-main/` : phrase répétée 2x « La voiture à l’abri, accolée au pignon. »
  - `/gabarits/entreprise-generale-d09-agrandir-a-la-main/` : phrase répétée 2x « Un abri ouvert sur poteaux pour la voiture ou les vélos. »
  - `/gabarits/entreprise-generale-d09-agrandir-a-la-main/` : phrase répétée 2x « Dehors, de plain-pied avec la maison. »
  - `/gabarits/entreprise-generale-d09-agrandir-a-la-main/` : phrase répétée 2x « Terrasse en pierre, klinkers ou bois »
  - `/gabarits/entreprise-generale-d09-agrandir-a-la-main/agrandissements/` : phrase répétée 2x « Maçonnerie en blocs, briques, pierre, pierre bleue »
  - site : pas de `robots.txt`
  - site : pas de `sitemap`
  - `/gabarits/entreprise-generale-d09-agrandir-a-la-main/realisations/` : poids de page ~3140 KB (cible < 3 MB)
- Page la plus lourde : `realisations` ~3140 KB ; HTML 4 ; JS 5 (gz) ; CSS 5 (gz) ; polices 53 ; images 3072 (KB)

## Notes d'exécution

- `scripts/planche.py` : les options `--colonnes 4 --largeur 480` sont bien appliquées (la planche fait 1920 px = 4 x 480). Le script affiche deux avertissements « ignoré » pour les valeurs `4` et `480`, sans effet sur le résultat.
- Aucune source modifiée.
