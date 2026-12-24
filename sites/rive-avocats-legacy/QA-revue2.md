# QA revue 2 — rive-avocats-legacy (faits)

Build : `scripts/q.sh rive-avocats-legacy-revue2-build` → exit 0, `dist/rive-avocats/legacy/`, 8 pages Astro construites.
Serveur local : `serve.mjs dist --port 4503`, arrêté après les captures.
Captures : `.shots-rive-avocats-legacy-revue2/` (journal `.logs/rive-avocats-legacy-revue2-shoot.log`).
Audit : `.logs/rive-avocats-legacy-revue2-audit.log`. Résultat : **0 FAIL, 59 WARN**, 7 pages crawlées, page la plus lourde `/rive-avocats/legacy/` (~1916 KB).

Note : `shoot.mjs --crawl --nav` a produit 3 dossiers de capture (`home`, `rive-avocats-item`, `404`), alors que l'audit crawle 7 pages. Le dossier `404` est une sonde (URL inexistante), pas une page du site.

## Pages

### home — `/rive-avocats/legacy/`
- Dossier : `.shots-rive-avocats-legacy-revue2/home/` · Planche : `.shots-rive-avocats-legacy-revue2/home/planche.png`
- Erreurs console : 0 · Requêtes en échec : 0
- axe : 0 violation (sérieuse : 0 ; contraste à vérifier : 0)
- Mobile (throttlé) : LCP 1136 ms (élément img), CLS 0, débordement X : non, hauteur 8922 px, cibles tactiles petites : 0, FPS défilement 61
- Desktop : LCP 384 ms (img), CLS 0, débordement X : non, hauteur 5973 px, FPS défilement 61
- Mouvement réduit : contenu caché 0, animation en cours : non
- Clavier : 12 arrêts, saut au contenu présent en premier arrêt : non (« Aller au contenu » en 1er), focus visible manquant : 0, focus invisible : 0, focus bloqué : non
- Survol : 5 cibles, sans changement : 1 (« Réalisé par »), changement couleur seule : 2 (« Rive Avocats », « Matières »)

### rive-avocats-item — `/rive-avocats/legacy/notre-philosophie/`
- Dossier : `.shots-rive-avocats-legacy-revue2/rive-avocats-item/` · Planche : `.shots-rive-avocats-legacy-revue2/rive-avocats-item/planche.png`
- Erreurs console : 0 · Requêtes en échec : 0
- axe : 0 violation
- Mobile (throttlé) : LCP 576 ms (élément p), CLS 0, débordement X : non, hauteur 2844 px, cibles tactiles petites : 0, FPS défilement 61
- Desktop : LCP 244 ms (h1), CLS 0, débordement X : non, hauteur 1849 px, FPS défilement 60
- Mouvement réduit : contenu caché 0, animation en cours : non
- Clavier : 12 arrêts, focus visible manquant : 0, focus invisible : 0, focus bloqué : non
- Survol : 3 cibles, sans changement : 0, changement couleur seule : 2 (« Rive Avocats », « Matières »), « Réalisé par » : mouvement d'opacité

### 404 (sonde) — `/__shoot-missing-page-…`
- Dossier : `.shots-rive-avocats-legacy-revue2/404/` · Planche : `.shots-rive-avocats-legacy-revue2/404/planche.png`
- Erreurs console : 0 · Requêtes en échec : 0
- axe : 1 violation sérieuse, `color-contrast` ×2 : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1)
- Mobile : LCP 208 ms, CLS 0, débordement X : non, cible petite : « la page d'accueil » 128×20
- Desktop : LCP 32 ms, CLS 0, cible petite : « la page d'accueil » 128×20
- Clavier : arrêts « la page d'accueil », « Réalisé par », puis sortie de la page

## Lignes FAIL de l'audit
Aucune (0 FAIL).

## WARN de l'audit
59 WARN au total. Catégories visibles dans le journal : polices TTF/OTF livrées au lieu de WOFF2 (fichiers `.ttf` hachés, sur `violaine-velle`, `mentions-legales`, `politique-de-confidentialite`) ; poids des polices 1495 KB (`violaine-velle`, `mentions-legales`, `politique-de-confidentialite`).

## Anomalie d'outil (planche)
`scripts/planche.py` traite les valeurs d'options (`4`, `480` après `--colonnes` / `--largeur`) comme des fichiers d'entrée : 2 lignes « ignoré » par planche. Les planches sont produites (1920×5280, 19 images chacune). Non corrigé (aucun fichier source modifié).
