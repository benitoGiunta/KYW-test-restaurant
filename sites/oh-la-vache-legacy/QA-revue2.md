# QA revue2 : oh-la-vache, variante legacy

Faits extraits des report.json (captures, serveur local `dist/` sur port 4503). Aucune analyse de design.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/oh-la-vache/legacy/` | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-legacy-revue2/home/` (36 fichiers : d-00 à d-07, k-01 à k-04, m-*, report.json) | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-legacy-revue2/home/planche.png` (14 images) |
| 404 `/__shoot-missing-page-*` | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-legacy-revue2/404/planche.png` (19 images) |

Note : `scripts/planche.py` ne reconnaît pas les options `--colonnes` et `--largeur` (elles sont lues comme des fichiers, « ignoré ») ; les planches sont produites avec la mise en page par défaut.

## Accueil (home)

- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation. 7 éléments « contrast needs review » (non tranchés par axe).
- Vitals desktop : LCP 1000 ms (`h1#titre`), CLS 0,001. Chargement 1004 ms.
- Vitals mobile (4x CPU, slow 4G) : LCP 2064 ms (élément `img`), CLS 0,051. Chargement 2041 ms.
- Scroll FPS : desktop 60 (pire frame 17 ms) ; mobile 61 (pire frame 17 ms).
- Débordement horizontal : aucun (desktop et mobile).
- Cibles tactiles petites : 0 (desktop et mobile). Objets hors-champ : 0.
- Clavier : 12 arrêts de focus ; 0 focus non visible ; 0 focus invisible ; pas de blocage.
- Survol : 2 cibles testées (bouton « Menus » sans réaction ; « Réserver au 0494 29 44 72 » avec changement de couleur de fond).
- Mouvement réduit : 0 texte caché, animation non active.
- Texte caché : 0.

## 404

- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation `color-contrast` (serious), 2 nœuds : `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1 ; seuil 4,5:1). Contrastes à revoir : 0.
- Vitals desktop : LCP 60 ms (`p`), CLS 0. Chargement 40 ms.
- Vitals mobile : LCP 292 ms (`p`), CLS 0. Chargement 445 ms.
- Scroll FPS : desktop 60, mobile 60 (pire frame 17 ms).
- Débordement horizontal : aucun.
- Cibles tactiles petites : 1 (desktop et mobile). Objets hors-champ : 0.
- Clavier : 3 arrêts de focus ; 0 focus non visible ; 0 focus invisible ; pas de blocage. Le focus quitte la page après le lien « Réalisé par ».
- Survol : 2 cibles, aucun changement de survol relevé.
- Mouvement réduit : 0 texte caché, animation non active.

## Audit (`audit.mjs`)

- Pages explorées : 1 (accueil). Page la plus lourde : `/oh-la-vache/legacy/`, environ 1592 Ko (HTML 10, JS 1, CSS 5 en gz ; polices 103 ; images 1473).
- Résultat : **0 FAIL, 3 WARN**.
  - WARN site : pas de `robots.txt`.
  - WARN site : pas de `sitemap`.
  - WARN `/oh-la-vache/legacy/` : police ttf/otf livrée (`ieVq2YZDLWuGJpnzaiwFXS9tYvBRzyFLlZg_f_Ncs2Za4Q.ttf`), utiliser woff2.

## Lignes FAIL

- Aucune ligne FAIL dans l'audit.
- Violation axe bloquante (serious) sur la page 404 : contraste insuffisant du texte de pied de page (`.kyw-footer__note`, 4,36:1).

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/oh-la-vache-legacy-revue2-build.log` (exit 0).
- Captures : `/home/user/KYW-test-restaurant/.logs/oh-la-vache-legacy-revue2-shoot.log`.
- Audit : `/home/user/KYW-test-restaurant/.logs/oh-la-vache-legacy-revue2-audit.log`.
- Serveur arrêté (PID 3187).
