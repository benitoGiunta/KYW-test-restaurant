# QA build — boplaw / legacy (avocat-v2, passe build)

Faits uniquement. Build : `scripts/build-site.mjs sites/boplaw-legacy` exit 0 (24 pages annoncées, 11 routes dans le journal), sortie dans `dist/boplaw/legacy/`. Serveur `serve.mjs` sur le port 6052 : « serving » en première ligne, arrêté après captures.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/boplaw/legacy/` | `/home/user/KYW-test-restaurant/.shots-boplaw-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-boplaw-legacy-build/home/planche.png` |
| `le-cabinet-davocats-boplaw-namur/` | `/home/user/KYW-test-restaurant/.shots-boplaw-legacy-build/boplaw-item/` | `/home/user/KYW-test-restaurant/.shots-boplaw-legacy-build/boplaw-item/planche.png` |
| `404.html` du site | `/home/user/KYW-test-restaurant/.shots-boplaw-legacy-build/404-site/` | `/home/user/KYW-test-restaurant/.shots-boplaw-legacy-build/404-site/planche.png` |

La 404 de la racine `dist/` (`.shots-boplaw-legacy-build/404/`, planche `404/planche.png`) n'est pas celle du site : ignorée.

## Chiffres (report.json)

| Mesure | Accueil | Cabinet (item) | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious / needs review) | 0 / 0 | 0 / 0 | 0 / 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 64 (img) | 64 (img) | 44 (h1) |
| LCP mobile (ms) | 968 (img) | 904 (p) | 768 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (desktop) | 0 | 0 | 0 |
| Petites cibles tactiles desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS scroll mobile (pire image ms) | 61 (17) | 60 (17) | 60 (17) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : piège de focus | non | non | non |
| Fichiers listés (report.files) | 39 | 39 | 22 |

Note : `skipLinkFirst` vaut false dans les trois rapports, alors que le premier arrêt clavier est « Aller au contenu » (le champ ne détecte pas ce lien). CLS desktop lu dans `desktop.vitals.cls`. FPS desktop : rendu logiciel headless, valeur non retenue.

## Audit (`audit.mjs`)

- FAIL : **0**
- WARN : **50** (détail dans `/home/user/KYW-test-restaurant/.logs/boplaw-legacy-build-audit.log`)

## Contrôle métier (`controle-metier.sh boplaw legacy`, 23 pages)

- ALERTE : aucune
- « à juger » : aucune
- « montant sur » : aucune
- Lignes « montant : » relevées (à lire par le relecteur, non classées ici) :
  - `montant : ouverture de dossier : une facture de 50&nbsp;euros vous est adressée.`
  - `montant : "> Tarif des prestations  Stagiaire65&nbsp;euros Collaborateur90&nbsp`
  - `montant : ;euros Avocat associéentre 110 et 150&nbsp;euros   Première consultation, sans`
- Liens 200 : `https://avocats.be/aide-juridique`, `https://avocats.be/deontologie`, `https://avocats.be/trouver-une-avocate`
- Code de déontologie lié sur 1 page.
- Polices tierces : 0.
- 404 du site : `dist/boplaw/legacy/404.html`.

## Pages du site non capturées par le crawl (à capturer par l'agent suivant)

- `/les-competences-du-cabinet-davocats-boplaw-namur/`
- `/les-honoraires-du-cabinet-davocats-boplaw-namur/`
- `/les-membres-du-cabinet-davocats-boplaw-namur/`
- `/mentions-legales/`
- `/politique-de-confidentialite/`
- `/contact/`
- `/cookies/`
- `/avocat-en-droit-de-bail-namur/`
