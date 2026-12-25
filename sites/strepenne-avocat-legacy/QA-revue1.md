# QA revue1 : strepenne-avocat / legacy (avocat-v3)

Build : `dist/strepenne-avocat/legacy/` (3 pages : accueil, mentions-legales, 404), serveur local port 4897, arrêté après capture.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/strepenne-avocat/legacy/` | `.shots-strepenne-avocat-legacy-revue1/home/` | `.shots-strepenne-avocat-legacy-revue1/home/planche.png` |
| Mentions légales `/mentions-legales/` | `.shots-strepenne-avocat-legacy-revue1/strepenne-avocat-item/` | `.shots-strepenne-avocat-legacy-revue1/strepenne-avocat-item/planche.png` |
| 404 du site `/404.html` | `.shots-strepenne-avocat-legacy-revue1/404-site/` (pas de report.json) | `.shots-strepenne-avocat-legacy-revue1/404-site/planche.png` |

La 404 racine (`.shots-strepenne-avocat-legacy-revue1/404/`) appartient à `dist/` (restaurants) et n'est pas prise en compte.

Pages du site non capturées par le crawl : aucune (3 pages construites, 3 capturées).

## Chiffres (report.json)

| Indicateur | Accueil | Mentions légales |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe (sérieuses) | 0 (0 sérieuse, 0 contraste à revoir) | 0 (0 sérieuse, 0 contraste à revoir) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 |
| LCP bureau | 60 ms (h1#titre) | 52 ms (p) |
| LCP mobile (4x CPU, 4G lente) | 724 ms (p) | 724 ms (p) |
| Chargement bureau / mobile (loadMs) | 51 ms / 892 ms | 30 ms / 941 ms |
| FPS défilement bureau / mobile | 61 (pire trame 17 ms) / 60 (17 ms) | 60 (17 ms) / 61 (17 ms) |
| Débordement horizontal bureau / mobile | non / non | non / non |
| Éléments cachés gênants (glHidden) | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 |
| Survol : cibles / cibles sans retour | 5 / 0 (covered vide) | 4 / 0 |
| Mouvement réduit : texte caché / encore animé | 0 / non | 0 / non |

Clavier :
- Accueil : 12 arrêts de tabulation. `skipLinkFirst` = false alors que le premier arrêt est « Aller au contenu ». `invisibleFocus` : le lien « +32 81 24 19 94 » (arrêt n° 12 dans l'ordre listé). `noVisibleFocus` : vide. `stuck` : false.
- Mentions légales : 12 arrêts. `skipLinkFirst` = false (premier arrêt « Aller au contenu »). `invisibleFocus` : vide. `noVisibleFocus` : vide. `stuck` : false.

## Audit (`audit.mjs`, `.logs/strepenne-avocat-legacy-revue1-audit.log`)

- Plus lourde page : ~108 KB ; 2 html, 1 JS (gz), 4 CSS (gz), 87 polices, 14 images.
- Résultat : 0 FAIL, 4 WARN :
  - WARN `/strepenne-avocat/legacy/` : no canonical link
  - WARN `/strepenne-avocat/legacy/mentions-legales/` : no canonical link
  - WARN `site` : no robots.txt
  - WARN `site` : no sitemap

## Contrôle métier (`agents/avocat/v3/controle-metier.sh strepenne-avocat legacy`)

Sortie : 2 pages.
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : dist/strepenne-avocat/legacy/404.html
- ALERTE préférentiel (annuaire de la personne ?) : `v class="matieres__tete"> Matières préférentielles Celles de Laurent Strepenn`
- Mentions : protection des données présente
- pied KYW : surcharge ≥ 17 px (`font-size:1.0625rem`)

## Notes de méthode

- `planche.py` : les options `--colonnes 4 --largeur 480` ont été lues comme fichiers (« ignoré ») ; les planches ont été produites avec les réglages par défaut (1920 px de large, 4 colonnes).
- Les fichiers `planche.png` de l'accueil et des mentions légales font 1920 × 5280 px, celui du 404 1920 × 3168 px.
- Planches de l'accueil et des mentions légales ouvertes et lues : pas de page d'erreur du navigateur (ERR_CONNECTION_REFUSED, page blanche) ; les chiffres ci-dessus sont valides. Le serveur n'a pas été relancé.
- Contrôle visuel limité aux faits (pas d'analyse de design).
