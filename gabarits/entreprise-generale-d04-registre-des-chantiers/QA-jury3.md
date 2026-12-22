# QA jury 3 — entreprise-generale-d04-registre-des-chantiers

Build : `node scripts/build-site.mjs gabarits/entreprise-generale-d04-registre-des-chantiers` : OK (12 pages, journal `.logs/entreprise-generale-d04-registre-des-chantiers-jury3-build.log`).
Serveur local : `dist` sur port 4506, arrêté après les captures.
Audit : `.logs/entreprise-generale-d04-registre-des-chantiers-jury3-audit.log` : 11 pages explorées, **0 FAIL, 4 WARN**.

## Pages capturées

Dossiers : `.shots-entreprise-generale-d04-registre-des-chantiers-jury3/<page>/` (report.json dans chaque dossier).

### home (`/gabarits/entreprise-generale-d04-registre-des-chantiers/`)
- Planche : `.shots-entreprise-generale-d04-registre-des-chantiers-jury3/home/planche.png` (19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; contrastes à vérifier : 12
- LCP bureau : 512 ms (img) ; LCP mobile : 1120 ms (img)
- CLS bureau : 0 ; CLS mobile : 0
- Débordement horizontal : non (bureau et mobile)
- Éléments cachés (texte masqué, GL) : 0 ; petites cibles : 0
- Clavier : 12 arrêts ; focus visible sur tous ; pas de focus invisible ; pas de piège
- Survol : 7 cibles, 0 sans changement ; changement de couleur seul : 3 (h-02, h-03, h-07)
- Mouvement réduit : pas de mouvement après chargement
- FPS défilement : bureau 44 (logiciel), mobile 60

### gabarits-item (`/gabarits/entreprise-generale-d04-registre-des-chantiers/services/`)
- Planche : `.shots-entreprise-generale-d04-registre-des-chantiers-jury3/gabarits-item/planche.png` (19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; contrastes à vérifier : 21
- LCP bureau : 228 ms (img) ; LCP mobile : 1928 ms (img)
- CLS bureau : 0 ; CLS mobile : 0
- Débordement horizontal : non (bureau et mobile)
- Éléments cachés : 0 ; petites cibles : 0
- Clavier : 12 arrêts ; focus visible sur tous ; pas de focus invisible ; pas de piège
- Survol : 7 cibles, 0 sans changement ; changement de couleur seul : 2 (h-02, h-05)
- Mouvement réduit : pas de mouvement après chargement
- FPS défilement : bureau 60, mobile 60

### 404 (`/__shoot-missing-page-…`, page d'erreur 404 du site)
- Planche : `.shots-entreprise-generale-d04-registre-des-chantiers-jury3/404/planche.png` (19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1) ; contrastes à vérifier : 0
- LCP bureau : 168 ms (p) ; LCP mobile : 264 ms (p)
- CLS bureau : 0 ; CLS mobile : 0
- Débordement horizontal : non
- Petites cibles : 1 (lien « la page d'accueil », 128x20)
- Clavier : 2 arrêts ; focus sortant de la page après « Réalisé par »
- Survol : 2 cibles, aucune réaction
- Mouvement réduit : pas de mouvement

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 4
  - `/services/` : phrase répétée 3 fois « Fondations, dalle et piscine à plage claire* »
  - `/services/` : phrase répétée 3 fois « Annexe bardée de bois et terrasse* »
  - site : pas de robots.txt
  - site : pas de sitemap
- Page la plus lourde : `/realisations/maison-brique-baie-cintree/`, ~939 KB, 871 images.

## Notes

- `scripts/planche.py` a ignoré les options `--colonnes 4` et `--largeur 480` (journal : « ignoré 4 », « ignoré 480 ») : les planches ont été produites en 1920 px de large, 19 images chacune.
- Le report `404` porte la page d'erreur du site (titre « Page introuvable · KYW »), pas une page du gabarit.
