# QA jury 1 : gabarits/avocats-d02

Build : `scripts/build-site.mjs gabarits/avocats-d02` exit 0, 22 pages, dossier `dist/gabarits/avocats-d02/`. Serveur local `serve.mjs dist --port 4502`, arrêté après les captures.

Journaux : `.logs/avocats-d02-jury1-build.log`, `.logs/avocats-d02-jury1-shoot.log`, `.logs/avocats-d02-jury1-audit.log`.

Note outil : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») ; les planches ont été produites avec les largeurs par défaut (1920 px, 19 images chacune).

## Pages capturées (shoot, 3 dossiers)

### Accueil `/gabarits/avocats-d02/`
- Captures : `.shots-avocats-d02-jury1/home/` (d-00 à d-92, k-01 à k-04, h-01 à h-07 rest/hover, m-01 à m-06, r-01, r-02)
- Planche : `.shots-avocats-d02-jury1/home/planche.png`
- Rapport : `.shots-avocats-d02-jury1/home/report.json`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; contraste à vérifier : 23
- CLS bureau 0 ; CLS mobile 0
- LCP bureau 216 ms (img) ; LCP mobile 1332 ms (img)
- FPS défilement bureau 59 ; mobile 48
- Débordement horizontal : non (bureau et mobile)
- Éléments cachés : 0 (bureau et mobile) ; cibles tactiles petites : 0
- Clavier : 0 focus invisible, 0 focus sans indicateur visible, pas bloqué, pas de lien d'évitement en premier
- Survol : 1 sans changement, 6 avec changement de couleur seule
- Mouvement réduit : pas de mouvement ; texte caché : 0

### Matières `/gabarits/avocats-d02/matieres/`
- Captures : `.shots-avocats-d02-jury1/gabarits-item/` (d-00 à d-92, k-01 à k-04, h-01 à h-06 rest/hover, m-01 à m-06, r-01, r-02)
- Planche : `.shots-avocats-d02-jury1/gabarits-item/planche.png`
- Rapport : `.shots-avocats-d02-jury1/gabarits-item/report.json`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; contraste à vérifier : 23
- CLS bureau 0 ; CLS mobile 0
- LCP bureau 344 ms (img) ; LCP mobile 1200 ms (img)
- FPS défilement bureau 58 ; mobile 54
- Débordement horizontal : non ; éléments cachés : 0 ; cibles tactiles petites : 0
- Clavier : 0 focus invisible, 0 sans indicateur visible, pas bloqué, pas de lien d'évitement en premier
- Survol : 2 sans changement, 2 avec changement de couleur seule
- Mouvement réduit : pas de mouvement ; texte caché : 0

### Page 404 `/__shoot-missing-page-…`
- Captures : `.shots-avocats-d02-jury1/404/` (d-00 à d-92, k-01, k-02, h-01 et h-02 rest/hover, m-01 à m-06, r-01, r-02)
- Planche : `.shots-avocats-d02-jury1/404/planche.png`
- Rapport : `.shots-avocats-d02-jury1/404/report.json`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast` ×2 (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1)
- CLS 0 ; LCP bureau 60 ms (p) ; LCP mobile 440 ms (p)
- FPS défilement bureau 61 ; mobile 61
- Débordement horizontal : non ; cibles tactiles petites : 1 (« la page d'accueil », 128×20)
- Survol : 2 sans changement
- Titre : « Page introuvable · KYW »

## Audit (audit.mjs)

- 21 pages explorées depuis `http://127.0.0.1:4502/gabarits/avocats-d02/`
- Poids : page la plus lourde `/gabarits/avocats-d02/` ~238 KB
- Résultat : 0 FAIL, 9 WARN
- WARN « phrase répétée 2 fois » (7) :
  - `/matieres/circulation/` : « Vous avez été impliqué dans un accident de la circulation ? »
  - `/matieres/responsabilite-medicale/` : « Vous avez été victime d’une faute médicale ? »
  - `/matieres/bail-voisinage/` : « Bail, voisinage et dégâts de gibier »
  - `/matieres/bail-voisinage/` : « Qu’est-ce qu’un contrat de bail ? »
  - `/matieres/penal/` : « Quelles sont les compétences de la Chambre du Conseil ? »
  - `/matieres/entreprises/` : « Obligations professionnelles : créances et contrats »
  - `/avocats/pierard/` : « Bail, voisinage et dégâts de gibier »
- WARN site : pas de `robots.txt` ; pas de `sitemap` (audit ; le build indique un `sitemap-index.xml` créé dans `gabarits/avocats-d02/dist`)

Aucune source modifiée.
