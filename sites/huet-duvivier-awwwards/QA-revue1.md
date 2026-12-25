# QA revue1 — huet-duvivier / awwwards (avocat-v3)

Build : `pnpm build:site` via `scripts/build-site.mjs`, exit 0, 7 pages (journal `.logs/huet-duvivier-awwwards-revue1-build.log`).
Serveur de contrôle : port 5356, journal `.logs/huet-duvivier-awwwards-serve.log` (1re ligne « serving »), arrêté après les captures.
Captures des planches vérifiées à l'œil : pas de page d'erreur navigateur (accueil et matières).

## Pages capturées

### Accueil (`/huet-duvivier/awwwards/`)
- Dossier : `.shots-huet-duvivier-awwwards-revue1/home/`
- Planche : `.shots-huet-duvivier-awwwards-revue1/home/planche.png`
- Console : 0 erreur ; requêtes en échec : 0
- axe : 0 violation ; contraste à revoir : 20
- CLS : desktop 0, mobile 0
- LCP : desktop 140 ms (img), mobile 1916 ms (img)
- Débordement horizontal : aucun (desktop et mobile)
- Cibles tactiles trop petites : aucune (desktop et mobile)
- Clavier : aucun focus invisible ; aucun piège
- Hover : 2 cibles sans changement visuel (`noHoverChange`) sur la page (à confirmer dans le report hover)

### Matières (`/huet-duvivier/awwwards/matieres/`)
- Dossier : `.shots-huet-duvivier-awwwards-revue1/huet-duvivier-item/`
- Planche : `.shots-huet-duvivier-awwwards-revue1/huet-duvivier-item/planche.png`
- Console : 0 erreur ; requêtes en échec : 0
- axe : 0 violation ; contraste à revoir : 13
- CLS : desktop 0, mobile 0
- LCP : desktop 296 ms (p.chapo), mobile 1864 ms (p.chapo)
- Débordement horizontal : aucun
- Cibles tactiles trop petites : aucune
- Clavier : aucun focus invisible ; aucun piège

### 404 du site (`/huet-duvivier/awwwards/404.html`)
- Dossier : `.shots-huet-duvivier-awwwards-revue1/404-site/`
- Planche : `.shots-huet-duvivier-awwwards-revue1/404-site/planche.png`
- Console : 0 erreur ; requêtes en échec : 0
- axe : 0 violation ; contraste à revoir : 10
- CLS : desktop 0, mobile 0
- LCP : desktop 52 ms (h2#talon-titre), mobile 872 ms (p)
- Débordement horizontal : aucun
- Clavier : aucun focus invisible ; aucun piège

La 404 racine de `dist/` (dossier `.shots-huet-duvivier-awwwards-revue1/404/`) concerne les restaurants, pas ce site : ignorée.

## Pages du site non capturées par le crawl
Le crawl de `shoot.mjs --crawl --nav` n'a capturé que 3 pages ; l'audit en a crawlé 6. Non capturées :
- `/cabinet/`
- `/honoraires/`
- `/rendez-vous/` (la page la plus lourde : ~267 KB, 136 images)
- `/mentions/`

## Audit (`audit.mjs`)
- 0 FAIL, 2 WARN
- WARN site : pas de robots.txt
- WARN site : pas de sitemap (le sitemap-index est pourtant généré dans `dist/`, à vérifier)
- Poids : page la plus lourde `/rendez-vous/` ~267 KB ; HTML 3 ; JS 61 (gz) ; CSS 5 (gz) ; fonts 62 ; images 136

## Contrôle métier (`agents/avocat/v3/controle-metier.sh huet-duvivier awwwards`)
- ALERTE préférentiel (annuaire de la personne ?) : « Famille et patrimoine / Matières préférentielles… » (détecté sur une page, texte reproduit tronqué par le script)
- Mentions : protection des données présente
- Pied KYW : surcharge ≥ 17 px (`font-size: 1.0625rem`)
- Liens externes : `https://avocats.be/aide-juridique` 200 ; `https://avocats.be/deontologie` 200
- Code de déontologie lié sur 1 page
- Polices tierces : 0
- 404 du site : présente (`dist/huet-duvivier/awwwards/404.html`)

## Notes de méthode
- `planche.py` a traité `--colonnes 4 --largeur 480` comme des noms de fichiers (« ignoré ») : planches générées à la largeur par défaut (1920 px).
- Mesures desktop FPS : software GPU, plancher seulement.
