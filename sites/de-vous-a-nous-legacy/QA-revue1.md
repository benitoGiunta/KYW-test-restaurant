# QA revue 1 — de-vous-a-nous / legacy

Faits seulement (capture et audit du 04/12/2026, serveur local `dist/` sur 127.0.0.1:4503, build `scripts/build-site.mjs`).
Build : exit 0, 2 pages générées (`/index.html`, `/404.html`).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/de-vous-a-nous/legacy/` | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-legacy-revue1/home/planche.png` (14 images) |
| 404 (`/__shoot-missing-page-…`, page d'erreur servie) | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-legacy-revue1/404/planche.png` (19 images) |

Note : la planche a été lancée avec `--colonnes 4 --largeur 480`, mais `scripts/planche.py` ne lit pas ces options (elles sont ignorées, d'où `ignoré 4` / `ignoré 480` dans le journal) ; les planches sont donc en largeur par défaut (1920 px).

## Accueil — chiffres (report.json)

- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation (`axeViolations: []`).
- Bureau : LCP 576 ms (élément `img`), CLS 0.001, débordement horizontal non, éléments hors écran 0, cibles tactiles petites 0, hauteur 7384 px, FPS défilement 61.
- Mobile (throttled) : LCP 956 ms (élément `p.lead`), CLS 0, débordement horizontal non, éléments hors écran 0, cibles tactiles petites 0, hauteur 8189 px, FPS défilement 61.
- Clavier : 12 arrêts de tabulation, aucun focus invisible, aucun focus non visible, pas de blocage ; `skipLinkFirst: false` (champ brut du rapport) ; premier arrêt « Aller au contenu ».
- Survol : 7 cibles testées ; 3 sans changement (h-01 bouton « Entrées », h-04 « Voir sur la carte », h-07 « De Vous à Nous ») ; 3 avec changement de couleur seul (h-02 « Réserver au 071 47 47 03 », h-05 « 071 47 47 03 », h-06 « restaurantdevousanous@yahoo.fr ») ; 1 avec changement de pixels (h-03).
- Mouvement réduit : écran encore en mouvement après 1,5 s, non ; texte masqué 0.

## 404 — chiffres (report.json)

- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation sérieuse, `color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, texte `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (seuil 4,5:1). 71 cas « à vérifier » (contrastNeedsReview).
- Bureau : LCP 44 ms (élément `p`), CLS 0, débordement horizontal non, éléments hors écran 0, cible tactile petite : « la page d'accueil » 128x20 px.
- Mobile (throttled) : LCP 220 ms (élément `p`), CLS 0, débordement horizontal non, éléments hors écran 0, cible tactile petite : « la page d'accueil » 128x20 px.
- Clavier : 3 arrêts de tabulation, aucun focus invisible, pas de blocage.
- Survol : 2 cibles, les 2 sans changement.
- Mouvement réduit : non en mouvement, texte masqué 0.

## Audit (audit.mjs) — lignes FAIL et WARN

- FAIL : 0.
- WARN : 6.
  1. `/de-vous-a-nous/legacy/` — phrase répétée 2x : « Rue de Grand Bry 42, 6110 Montigny-le-Tilleul »
  2. `/de-vous-a-nous/legacy/` — phrase répétée 2x : « Les produits sont frais : des changements peuvent survenir dans les pr… »
  3. `/de-vous-a-nous/legacy/` — phrase répétée 3x : « Midi 12 h 00 à 14 h 00 Soir 19 h 00 à 21 h 00 »
  4. site — pas de robots.txt
  5. site — pas de sitemap (audit ; le build a pourtant créé `sitemap-index.xml` dans `sites/de-vous-a-nous-legacy/dist`)
  6. `/de-vous-a-nous/legacy/` — police TTF/OTF livrée (`ieVq2YZDLWuGJpnzaiwFXS9tYvBRzyFLlZg_f_Ncs2Za4Q.ttf`, utiliser woff2)

Poids de la page la plus lourde : ~1185 Ko (HTML 6, JS 1 gz, CSS 6 gz, polices 103, images 1068).

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/de-vous-a-nous-legacy-revue1-build.log`
- Captures : `/home/user/KYW-test-restaurant/.logs/de-vous-a-nous-legacy-revue1-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/de-vous-a-nous-legacy-revue1-audit.log`
- Journal du serveur : `/home/user/KYW-test-restaurant/.logs/serve-legacy.log` (serveur arrêté, PID 19631 terminé)
