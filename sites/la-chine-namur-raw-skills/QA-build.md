# QA build : la-chine-namur-raw-skills (passe build, phase test)

Build : `scripts/q.sh … node scripts/build-site.mjs sites/la-chine-namur-raw-skills` : exit 0, 5 pages construites, sitemap créé. Journal : `.logs/la-chine-namur-raw-skills-build-build.log`.
Serveur de test : port 4504 (arrêté après les captures). Captures : `/home/user/KYW-test-restaurant/.shots-la-chine-namur-raw-skills-build/`.
Crawl : 4 pages trouvées (accueil, carte, maison, infos). Captures faites pour 3 dossiers seulement : accueil, carte (`la-chine-namur-item`), page inexistante (`404`). `maison` et `infos` ne sont pas capturées.

## Par page

### Accueil (`/la-chine-namur/raw-skills/`)
- Dossier : `/home/user/KYW-test-restaurant/.shots-la-chine-namur-raw-skills-build/home/`
- Planche : `/home/user/KYW-test-restaurant/.shots-la-chine-namur-raw-skills-build/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; 35 cas « contrast à vérifier » (non bloquants)
- CLS : bureau 0, mobile 0
- LCP : bureau 84 ms, mobile 976 ms (`img.plateau__img`)
- Débordement horizontal : aucun (bureau et mobile)
- Éléments cachés / cibles tactiles trop petites : 0 / 0
- Hauteur de page : bureau 3769 px, mobile 4603 px
- Clavier : arrêts de tabulation sur les liens d'en-tête et d'action ; pas de focus invisible ni de piège
- Mouvement réduit : pas de texte caché, pas de mouvement

### Carte (`/la-chine-namur/raw-skills/carte/`)
- Dossier : `/home/user/KYW-test-restaurant/.shots-la-chine-namur-raw-skills-build/la-chine-namur-item/`
- Planche : `/home/user/KYW-test-restaurant/.shots-la-chine-namur-raw-skills-build/la-chine-namur-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; 39 cas « contrast à vérifier »
- CLS : bureau 0, mobile 0
- LCP : bureau 68 ms, mobile 1036 ms
- Débordement horizontal : aucun
- Éléments cachés / cibles tactiles trop petites : 0 / 0
- Hauteur de page : bureau 5423 px, mobile 5437 px
- Clavier : arrêts sur les liens de navigation puis les catégories de la carte

### Page inexistante (`/__shoot-missing-page-…`, page 404)
- Dossier : `/home/user/KYW-test-restaurant/.shots-la-chine-namur-raw-skills-build/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-la-chine-namur-raw-skills-build/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span` du pied de page (#6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1)
- CLS : bureau 0, mobile 0
- LCP : bureau 36 ms, mobile 224 ms
- Débordement horizontal : aucun
- Cibles tactiles trop petites : 1 (bureau), 1 (mobile)
- Clavier : deux arrêts (« la page d'accueil », « Réalisé par ») puis sortie de la page ; pas de focus invisible

## Audit (`audit.mjs`, racine du site)
- Résultat : **0 FAIL, 9 WARN**
- Avertissements :
  - accueil : 2 tirets em/en dans le texte visible ; phrase répétée 2 fois (« 74 Canard laqué à l’orange 18,00 € »), idem « 75 Canard laqué spécial de Pékin 19,00 € »
  - carte : 2 tirets em/en ; phrase répétée (« 105 Nid croquant garni (5 variétés maison) 17,50 € »)
  - maison : 2 tirets em/en
  - infos : 16 tirets em/en
  - site : pas de `robots.txt`, pas de `sitemap`
- Poids de la page la plus lourde : `/la-chine-namur/raw-skills/maison/`, environ 723 Ko (653 Ko d'images)

## Remarques de méthode (faits)
- `planche.py` : les options `--colonnes` et `--largeur` ne sont pas reconnues (leurs valeurs sont lues comme fichiers et ignorées). Les planches sont sorties en 1920 px de large, 19 images chacune.
- Le hook de sobriété a refusé un `curl -s -o` nu ; relancé via `scripts/q.sh`.
