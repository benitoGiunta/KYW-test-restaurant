# QA revue 1 — toque-chez-vous-legacy (faits, sans analyse de design)

Serveur de test : `dist/` servi sur 127.0.0.1:4503, arrêté après les captures. Build : `sites/toque-chez-vous-legacy` → `dist/toque-chez-vous/legacy/`, sans erreur (journal `.logs/toque-chez-vous-legacy-revue1-build.log`).

Captures : `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-legacy-revue1/`
Journaux : `.logs/toque-chez-vous-legacy-revue1-shoot.log`, `.logs/toque-chez-vous-legacy-revue1-audit.log`

## Page 1 — accueil `/toque-chez-vous/legacy/`

- Dossier : `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-legacy-revue1/home/`
- Planche : `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-legacy-revue1/home/planche.png` (14 images)
- Titre desktop : « Une expérience que l'on partage. » (h1) ; titre mobile : « Toque & Chez Vous · Chef à domicile et traiteur à Spontin »

| Mesure | Desktop | Mobile (4x CPU, slow 4G) |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 0 (serious 0 ; contrast à vérifier : 41) | identique (même page, 0 violation) |
| LCP | 440 ms (`img.hero-img`) | 880 ms (`h1#h1`) |
| CLS | 0,056 | 0,001 |
| Chargement (load) | 810 ms | 1549 ms |
| Débordement horizontal | non | non |
| Cibles tactiles trop petites | 8 (Menu traiteur 88x22, Offre cadeau 84x22, Réserver mon dîner 143x20, …) | 0 |
| Éléments hors cadre (offenders) | 0 | 0 |
| FPS au scroll | 61 (pire trame 17 ms) | 61 (pire trame 17 ms) |

- Clavier : 12 arrêts de tabulation ; « Aller au contenu » est le premier ; `skipLinkFirst` = false ; aucun focus non visible ; aucun focus invisible ; pas de piège (`stuck` = false).
- Survol : 2 cibles sans changement (`noHoverChange`) ; 5 cibles avec changement de couleur seul (`colorOnly`) ; 0 cible recouverte ; curseur suiveur absent.
- Mouvement réduit : 0 texte caché ; pas de mouvement après 1,5 s.
- Notes du rapport : `--nav` n'a trouvé aucun lien cliquable vers une autre page.

## Page 2 — 404 `/__shoot-missing-page-…`

- Dossier : `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-legacy-revue1/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-legacy-revue1/404/planche.png` (19 images, dont les transitions et la navigation)
- Titre desktop : « Page introuvable » ; titre mobile : « Page introuvable · KYW »

| Mesure | Desktop | Mobile |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 1 (serious, `color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8 = 4,36:1, seuil 4,5:1) | — |
| LCP | 32 ms (`p`) | 228 ms (`p`) |
| CLS | 0 | 0 |
| Chargement (load) | 17 ms | 411 ms |
| Débordement horizontal | non | non |
| Cibles tactiles trop petites | 1 (« la page d'accueil » 128x20) | 1 (même lien, 128x20) |
| Éléments hors cadre | 0 | 0 |

- Clavier : 2 arrêts (« la page d'accueil », « Réalisé par ») puis le focus quitte la page (`body: focus left the page`) ; pas de focus invisible ; `stuck` = false.
- Survol : 2 liens sans changement (`noHoverChange`) ; 0 changement couleur seule.
- Mouvement réduit : 0 texte caché ; pas de mouvement.

## Audit (`audit.mjs`, URL racine)

- Résultat : **0 FAIL, 12 WARN**. Pages crawlées : 1. Page la plus lourde : ~799 Ko (html 5, JS 1 gz, CSS 5 gz, polices 244, images 545).
- WARN :
  1. `/toque-chez-vous/legacy/` : pas de lien canonique
  2. `/toque-chez-vous/legacy/` : og:title absent
  3. `/toque-chez-vous/legacy/` : og:description absent
  4. `/toque-chez-vous/legacy/` : og:image absent
  5. `/toque-chez-vous/legacy/` : twitter:card absent
  6. `/toque-chez-vous/legacy/` : phrase répétée 2x « 13, Chaussée de Dinant 5530 Spontin »
  7. site : pas de robots.txt
  8. site : pas de sitemap (le sitemap existe pourtant dans `dist/toque-chez-vous/legacy/` : `sitemap-index.xml`, `sitemap-0.xml` ; le contrôle ne le trouve pas à la racine du site)
  9. `/toque-chez-vous/legacy/` : police TTF/OTF livrée (`pxigypc9….ttf`, use woff2)
  10. `/toque-chez-vous/legacy/` : police TTF/OTF livrée (`pximypc9…-Qf1.ttf`, use woff2)
  11. `/toque-chez-vous/legacy/` : police TTF/OTF livrée (`pximypc9…-Qf1.ttf`, use woff2, 2e fichier)
  12. `/toque-chez-vous/legacy/` : police TTF/OTF livrée (`3qTpojO2nS2VtkB3KtkQZ2t6.ttf`, use woff2)

## Lignes FAIL

Aucune.

## Remarques de méthode (outillage)

- `scripts/planche.py` : les options `--colonnes 4 --largeur 480` sont bien prises en compte, mais le glob `d-*.png m-*.png` inclut aussi les fichiers `d-90-*`, `d-91-*`, `d-92-*` (404) ; les messages « ignoré 4 » et « ignoré 480 » sont sans effet sur la planche.
- Premier lancement de `shoot.mjs` : échec `ERR_CONNECTION_REFUSED` parce que le serveur n'était pas encore démarré (le lancement en arrière-plan de la première commande composée a été refusé par le contrôle de sobriété). Relancé après démarrage du serveur ; le `summary.json` du dossier de captures est resté celui du premier essai (les `report.json` de chaque page sont à jour).
