# QA build — wallaw / awwwards (avocat-v2, passe build)

Build : `pnpm build:site sites/wallaw-awwwards` via `scripts/q.sh`, exit 0, 7 pages (`dist/wallaw/awwwards/`). Serveur local port 5796, arrêté après contrôle.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/wallaw/awwwards/` | `.shots-wallaw-awwwards-build/home/` | `.shots-wallaw-awwwards-build/home/planche.png` |
| Matières `/wallaw/awwwards/matieres/` | `.shots-wallaw-awwwards-build/wallaw-item/` | `.shots-wallaw-awwwards-build/wallaw-item/planche.png` |
| 404 du site `/wallaw/awwwards/404.html` | `.shots-wallaw-awwwards-build/404-site/` | `.shots-wallaw-awwwards-build/404-site/planche.png` |

Dossier `.shots-wallaw-awwwards-build/404/` : 404 racine de `dist/` (restaurants), ignorée selon la consigne.

## Chiffres (report.json et journal shoot)

- Erreurs console : 0 sur les trois pages ; requêtes en échec : aucune.
- Axe, violations sérieuses : 0 sur accueil, Matières et 404 du site (`axeViolations` vide).
- Débordement horizontal : non (`overflow: false`) sur accueil et Matières.
- LCP mobile : accueil 1024 ms ; Matières 1848 ms.
- CLS mobile : accueil 0,007 ; Matières 0.
- LCP desktop : champ absent du journal, non relevé.
- Texte caché (`hiddenText`) : 0 sur les trois pages ; mouvement en réduction (`moving`) : false.
- Clavier : pas de focus invisible ni de focus sans contour ; saut de lien « Aller au contenu » présent en premier (skipLinkFirst false).
- Survol : accueil, `h-04` sur « WAL LAW » sans changement ; `h-02` sur « Prendre rendez-vous » changement de couleur seulement. Matières : `h-02` sur « WAL LAW » et `h-03` sur « Matières » sans changement ; `h-01` sur « Me Karl Steinier » et `h-04` sur « 081/21.32.21 » changement de couleur seulement. 404 du site : aucun.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 7
  - 5 phrases répétées sur `/wallaw/awwwards/cabinet/` (« Intervient dans le cadre de l’aide juridique. » x3 ; « Droit de la famille et des personnes » x4 ; « Faillites, réorganisation judiciaire… » x2 ; « Surendettement et règlement collectif de dettes » x2 ; « Inscrite au barreau de Namur depuis le 1er octobre 2022. » x2)
  - pas de `robots.txt`
  - pas de `sitemap`
- Crawl : 6 pages ; page la plus lourde `/wallaw/awwwards/` environ 248 Ko.

## Contrôle métier (`agents/avocat/v2/controle-metier.sh wallaw awwwards`)

- Aucune ligne ALERTE, aucune ligne « à juger », aucune ligne « montant sur ».
- Liens externes : `https://avocats.be/aide-juridique` 200 ; `https://avocats.be/deontologie` 200.
- Code de déontologie lié sur 1 page.
- Polices tierces : 0.
- 404 du site : `dist/wallaw/awwwards/404.html`.
- §9 : mention « Diplôme d’études spécialisées en droit international et européen ».

## Pages du site non capturées par le crawl

Pages buildées sans capture : `/wallaw/awwwards/cabinet/`, `/wallaw/awwwards/honoraires/`, `/wallaw/awwwards/rendez-vous/`, `/wallaw/awwwards/mentions/`. Le crawl a atteint `cabinet/` sans la capturer. L’agent suivant les capture.

## Notes d’outil

- `scripts/planche.py` traite `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») ; les planches sortent quand même en 1920 px de large.
- `serve.mjs` : premier essai sur le port 5796 réussi, pas de EADDRINUSE.
