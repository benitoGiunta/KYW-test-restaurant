# QA revue 2 — casa-mia-vedrin / raw-skills

Faits uniquement (pas d'analyse de design). Build, captures et audit lancés par `scripts/q.sh`.

## Conditions de mesure

- Build : `scripts/build-site.mjs sites/casa-mia-vedrin-raw-skills` : exit 0, 5 pages construites.
- Serveur : `serve.mjs` sur le port 4504, servant une copie de `dist/` placée sous `casa-mia-vedrin/raw-skills/` (dossier `/home/user/KYW-test-restaurant/.logs/serve-root/`, hors source). Le build est préfixé par `/casa-mia-vedrin/raw-skills/` mais `dist/` ne contient pas ce préfixe ; servir `dist/` directement donnait 404 sur toutes les ressources. Une première passe faite ainsi a été jetée.
- URL de base mesurée : `http://127.0.0.1:4504/casa-mia-vedrin/raw-skills/`.
- Serveur arrêté après les mesures (`kill` sur le PID du fichier `.logs/serve-raw-skills.pid`).

## Dossiers de captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/` | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-raw-skills-revue2/home/planche.png` |
| Carte `/carte/` | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-raw-skills-revue2/casa-mia-vedrin-item/` | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-raw-skills-revue2/casa-mia-vedrin-item/planche.png` |
| Page 404 (sonde du crawl `__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-raw-skills-revue2/404/planche.png` |

Le shoot a produit 3 dossiers de captures (accueil, carte, sonde 404) selon `summary.json`. Ces 3 pages ont été relevées ; `maison` et `infos` n'ont pas de dossier de captures. L'audit, lui, a crawlé 4 pages (accueil, carte, maison, infos) ; ses chiffres sont donnés plus bas.

## Chiffres par page (report.json)

| Indicateur | Accueil `/` | Carte `/carte/` | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious) | 0 / 0 | 0 / 0 | 2 / 2 |
| Règles axe en échec | aucune | aucune | `document-title` (1), `html-has-lang` (1) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 148 / 1040 | 64 / 1040 | 20 / 204 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments mobiles hors cadre | 0 | 0 | 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 60 / 60 |
| Focus clavier : focus visible manquant / focus invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |

Remarques factuelles sur le clavier :
- Accueil : ordre de tabulation commence par « Aller au contenu », puis « Casa Mia VEDRIN », « La carte », « La maison », « Venir », « Appeler », « Appeler pour réserver », « Voir la carte », « Les 43 pizzas », « Pâtes », « Escalopes et viandes », « Antipasti ».
- Carte : ordre commence par « Aller au contenu », puis navigation, « Appeler », un champ `INPUT`, puis « Entrées chaudes », « Entrées froides », « Salades », « Viandes », « Pizzas ».
- 404 : le focus quitte la page (`body: focus left the page`).

Remarque sur le LCP : les valeurs mobiles sont de 1040 ms sur accueil et carte, 204 ms sur la 404.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 7 WARN**.
- WARN :
  - `/casa-mia-vedrin/raw-skills/` : 3 tirets em/en dans le texte visible.
  - `/casa-mia-vedrin/raw-skills/carte/` : 2 tirets em/en.
  - `/casa-mia-vedrin/raw-skills/maison/` : 2 tirets em/en.
  - `/casa-mia-vedrin/raw-skills/infos/` : 12 tirets em/en.
  - site : la page 404 n'a pas de `<h1>`.
  - site : pas de `robots.txt`.
  - site : pas de `sitemap`.
- Poids de la page la plus lourde (`maison`) : environ 279 KB ; HTML 5, JS 1 (gz), CSS 6 (gz), polices 54, images 213.

## Fichiers non modifiés

Aucun fichier source modifié, aucun commit.
