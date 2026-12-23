# QA jury 1 : gabarits/avocats-d03

Build : `scripts/q.sh avocats-d03-jury1-build node scripts/build-site.mjs gabarits/avocats-d03` : exit 0, 22 pages (journal `.logs/avocats-d03-jury1-build.log`). Sortie : `dist/gabarits/avocats-d03/`.

Serveur local : `serve.mjs dist --port 4504`, PID 13560, arrêté après les captures. Aucune source modifiée.

Captures : `.shots-avocats-d03-jury1/<page>/` (journal `.logs/avocats-d03-jury1-shoot.log`). Chaque dossier contient `report.json`, `d-*.png` (bureau), `m-*.png` (mobile), `h-*` (survol), `k-*` (focus clavier), `r-*` (réduit).

Audit : `scripts/q.sh avocats-d03-jury1-audit node .claude/skills/awwwards/scripts/audit.mjs http://127.0.0.1:4504/gabarits/avocats-d03/` : 0 FAIL, 3 WARN (journal `.logs/avocats-d03-jury1-audit.log`). Ses 21 pages explorées, poids de la page la plus lourde : ~238 KB (`/gabarits/avocats-d03/`).

## Accueil `/gabarits/avocats-d03/`

- Dossier : `.shots-avocats-d03-jury1/home/`
- Planche : `.shots-avocats-d03-jury1/home/planche.png` (1920 x 5280, 19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Bureau : LCP 152 ms (`h1.pesee__titre`), CLS 0, hauteur 6662 px, débordement horizontal non, éléments cachés 0, petites cibles 0, FPS de défilement 60
- Mobile (bridé) : LCP 1104 ms (`h1.pesee__titre`), CLS 0, hauteur 7404 px, FPS de défilement 57 (pire image 50 ms), débordement horizontal non, petites cibles 0
- Axe : 0 violation, 0 sérieuse ; 7 contrastes « à vérifier »
- Clavier : 12 arrêts, focus visible 0 manquant, focus invisible 0, piège non, lien d'évitement en premier : non (premier arrêt « Aller au contenu »)
- Survol : 7 cibles ; sans changement 1 (`h-07`, « Heger Association »), changement de couleur seule 1 (`h-04`, « Rendez-vous »)
- Mouvement réduit : mouvement résiduel non ; texte masqué 0

## Gabarit fiche `/gabarits/avocats-d03/honoraires/`

- Dossier : `.shots-avocats-d03-jury1/gabarits-item/`
- Planche : `.shots-avocats-d03-jury1/gabarits-item/planche.png` (1920 x 5280, 19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Bureau : LCP 180 ms (`h1.pesee__titre`), CLS 0, hauteur 3976 px, débordement horizontal non, éléments cachés 0, petites cibles 0, FPS de défilement 60
- Mobile (bridé) : LCP 1672 ms (`h1.pesee__titre`), CLS 0, hauteur 4656 px, FPS de défilement 45 (pire image 100 ms), débordement horizontal non, petites cibles 0
- Axe : 0 violation, 0 sérieuse ; 7 contrastes « à vérifier »
- Clavier : 12 arrêts, focus visible 0 manquant, focus invisible 0, piège non, lien d'évitement en premier : non
- Survol : 7 cibles ; sans changement 3 (`h-01` bouton « 15 % 0 à 6 500 € », `h-05` « Heger Association », `h-06` « Honoraires ») ; changement de couleur seule 0
- Mouvement réduit : mouvement résiduel non ; texte masqué 0

## Page 404 (URL inexistante, page générique du serveur)

- Dossier : `.shots-avocats-d03-jury1/404/`
- Planche : `.shots-avocats-d03-jury1/404/planche.png` (1920 x 5280, 19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Bureau : LCP 176 ms (`p`), CLS 0, hauteur 900 px, débordement horizontal non, petites cibles 1 (« la page d'accueil », 128 x 20)
- Mobile (bridé) : LCP 520 ms (`p`), CLS 0, petites cibles 1 (même lien), FPS de défilement 60
- Axe : 1 violation sérieuse, `color-contrast` x2 : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 au lieu de 4,5:1
- Clavier : 2 arrêts (« la page d'accueil », « Réalisé par »), puis focus hors page ; focus visible 0 manquant, focus invisible 0
- Survol : 2 cibles ; sans changement 2 (`h-01`, `h-02`)

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 3
  - `/gabarits/avocats-d03/matieres/circulation/` : phrase répétée 2 fois (« Comment gérer les responsabilités après un accident de la circulation »)
  - site : pas de `robots.txt`
  - site : pas de `sitemap`

## Remarque d'outil

`scripts/planche.py` ne lit pas les options `--colonnes` et `--largeur` : elles sont passées comme fichiers et ignorées (« ignoré 4 », « ignoré 480 » dans les journaux `.logs/planche-avocats-d03-*.log`). Les trois planches ont été produites avec les réglages par défaut, 1920 px de large.
