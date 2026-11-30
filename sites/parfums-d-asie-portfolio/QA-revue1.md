# QA revue 1 : parfums-d-asie, variante portfolio (phase test, rôle captures)

Serveur local : `dist/` servi sur http://127.0.0.1:4501/parfums-d-asie/portfolio/ (arrêté après les captures).
Build : `scripts/build-site.mjs sites/parfums-d-asie-portfolio` exit 0, 7 pages (404, carte, formules, histoire, index, reservation, salle).
Journal : `.logs/parfums-d-asie-portfolio-revue1-build.log`.

## Captures et planches

Dossiers de captures (`shoot.mjs --crawl --nav`, sortie : « 3 pages shot ») :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-portfolio-revue1/home/planche.png` |
| Carte (`parfums-d-asie-item`) | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-portfolio-revue1/parfums-d-asie-item/` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-portfolio-revue1/parfums-d-asie-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-portfolio-revue1/404/planche.png` |

Remarques sur les captures :
- Le crawl n'a capturé que l'accueil et la carte (plus la 404). Formules, histoire, salle et réservation ne sont pas dans `.shots-*`, mais elles sont couvertes par l'audit (6 pages crawlées).
- `planche.py` a ignoré `--colonnes 4` et `--largeur 480` (lus comme des fichiers, « ignoré 4 », « ignoré 480 »). Les planches ont été produites avec les paramètres par défaut : 1920 x 5280 px, 19 images chacune.

## Chiffres (report.json, par page)

| Page | Erreurs console | Requêtes en échec | Violations axe | LCP desktop / mobile (ms) | CLS desktop / mobile | Débordement X desktop / mobile | Éléments cachés (desktop / mobile) | Cibles tactiles trop petites (desktop / mobile) | FPS scroll desktop / mobile | Éléments de focus stoppés clavier | Notes clavier |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 | 88 / 1164 | 0 / 0 | non / non | 0 / 0 | 0 / 0 | 60 / 60 | 12 | skipLink first : false, pas de focus invisible, pas de focus bloqué |
| Carte | 0 | 0 | 0 | 76 / 1144 | 0 / 0 | non / non | 0 / 0 | 0 / 0 | 60 / 60 | 12 | idem |
| 404 | 0 | 0 | 1 règle : `color-contrast` (2 nœuds) | 44 / 244 | 0 / 0 | non / non | (non relevé) | 1 / 1 (« la page d'accueil 128x20 ») | 60 / 60 | (non relevé) | idem |

Détails :
- Accueil et carte : hover mesuré sur 7 cibles ; réduction de mouvement : `moving: false`, `hiddenText: 0`.
- 404 : hover sur 2 cibles. Violations `color-contrast` : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4.36:1 (seuil 4.5:1).
- Les champs `desktop.glOn` et `mobile.glOn` sont à `false` sur les trois pages.
- Le rapport indique `skipLinkFirst: false` alors que le premier arrêt clavier est « Aller au contenu » sur l'accueil et la carte.

## Audit (`audit.mjs`, 6 pages crawlées)

- FAIL : 0
- WARN : 18 (lignes du journal `.logs/parfums-d-asie-portfolio-revue1-audit.log`, lignes 1 à 18)
  - Accueil, méta-description : 173 caractères (cible 50 à 160).
  - Phrase répétée 2 fois, 2 WARN par page crawlée (accueil, carte, formules, salle, histoire, réservation) :
    - « Fermé le mardi midi sauf jour férié » (6 pages)
    - « Tous les jours, midi et soir. » (6 pages : accueil, carte, formules, salle, histoire, réservation)
  - Accueil, phrase répétée 2 fois : « 40 Canard laqué Pékinois 15,00 € », « 62A Bœuf sauté à la sauce teppan 14,00 € », « 22 Ha kao (Raviolis aux crevettes) 6,40 € ».
  - Niveau site : « no robots.txt », « no sitemap » (le build génère pourtant `sitemap-index.xml` dans `sites/parfums-d-asie-portfolio/dist/` ; l'audit ne le trouve pas à la racine servie).
- Poids de la page la plus lourde : `/parfums-d-asie/portfolio/salle/`, ~699 KB (images 516, fonts 111, JS 63 gz, CSS 6 gz).

## Fichiers non modifiés

Aucun fichier source modifié, aucun commit. Seuls les dossiers `.shots-*`, `.logs/` et ce fichier ont été créés.
