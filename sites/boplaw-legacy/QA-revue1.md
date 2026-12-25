# QA revue 1 — boplaw / legacy (avocat-v2)

Build : `pnpm build:site sites/boplaw-legacy` via `scripts/build-site.mjs` : exit 0, 24 pages, `dist/boplaw/legacy/`.
Serveur : `serve.mjs dist --port 6052`, journal « serving » OK, arrêté après captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-boplaw-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-boplaw-legacy-revue1/home/planche.png` |
| Cabinet (`le-cabinet-davocats-boplaw-namur`) | `/home/user/KYW-test-restaurant/.shots-boplaw-legacy-revue1/boplaw-item/` | `/home/user/KYW-test-restaurant/.shots-boplaw-legacy-revue1/boplaw-item/planche.png` |
| 404 du site (`404.html`, capture dédiée) | `/home/user/KYW-test-restaurant/.shots-boplaw-legacy-revue1/404-site/` | `/home/user/KYW-test-restaurant/.shots-boplaw-legacy-revue1/404-site/planche.png` |

La 404 du crawl (`__shoot-missing-page`) est celle de la racine de `dist/` (restaurants) : ignorée.

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Violations axe (sérieuses) | LCP desktop / mobile (ms) | CLS desktop / mobile | Débordement X desktop / mobile | Éléments hors cible (desktop / mobile) | Repères clavier |
|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 (0) | 64 / 972 | 0 / 0 | non / non | 0 / 0 | 12 arrêts |
| Cabinet | 0 | 0 | 0 (0) | 40 / 848 | 0 / 0 | non / non | 0 / 0 | 12 arrêts |
| 404 site | 0 | 0 | 0 (0) | 52 / 732 | 0 / 0 | non / non | 0 / 0 | 12 arrêts |

Autres mesures (summary.json, pages « home » et « boplaw-item ») : FPS desktop 61 / 60 (plancher logiciel headless), FPS mobile 61 / 61, éléments cachés réduits 0, mouvement réduit non géré pour aucune page relevée, focus visible manquant 0, focus invisible 0.
Note : la page 404 du crawl (racine) a 2 violations `color-contrast` et 1 cible tactile petite ; hors périmètre du site.

## Audit (`audit.mjs`)

- 23 pages crawlées (audit), résultat : **0 FAIL, 49 WARN** (journal `.logs/boplaw-legacy-revue1-audit.log`).
- WARN récurrents : `no canonical link` et `missing twitter:card` sur les pages `politique-de-confidentialite/`, `mentions-legales/`, `maitre-olivier-lambert/`, `maitre-jean-francois-dassonville/`, `maitre-francois-sion/`, et autres pages membres ; `avocat-en-droit-penal-namur/` cité 3 fois ; site : `no sitemap` et `no robots.txt` (le sitemap est pourtant généré dans `dist/` par `@astrojs/sitemap`, à vérifier au niveau de la racine servie).

## Contrôle métier (`agents/avocat/v2/controle-metier.sh boplaw legacy`)

- Aucune ligne ALERTE, aucune ligne « à juger », aucune ligne « montant sur ».
- Liens 200 : `https://avocats.be/aide-juridique`, `https://avocats.be/deontologie`, `https://avocats.be/trouver-une-avocate`.
- Code de déontologie lié sur 1 page.
- Polices tierces : 0.
- Montants relevés (lignes `montant :`, information, non signalées) : ouverture de dossier 50 € ; tarifs stagiaire 65 €, collaborateur 90 €, avocat associé entre 110 et 150 € ; première consultation sans frais (libellé à lire tel quel).
- 404 du site : `dist/boplaw/legacy/404.html` présente.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

Pages de `dist/boplaw/legacy/` non présentes dans les dossiers de captures : `contact`, `cookies`, `les-competences-du-cabinet-davocats-boplaw-namur`, `les-honoraires-du-cabinet-davocats-boplaw-namur`, `les-membres-du-cabinet-davocats-boplaw-namur`, `mentions-legales`, `politique-de-confidentialite`, et les pages membres (`maitre-olivier-lambert`, `maitre-jean-francois-dassonville`, `maitre-francois-sion`, `avocat-en-droit-penal-namur`), vues par l'audit mais pas par `shoot.mjs`.

## Piège constaté

`scripts/planche.py` ignore `--colonnes 4 --largeur 480` (ces valeurs sont lues comme des fichiers « ignoré ») : les planches ont été produites avec les valeurs par défaut (1920 px de large).
