# QA revue 2 — brasserie-entre-nous / raw-skills

Faits mesurés sur le build `dist/brasserie-entre-nous/raw-skills/` servi en local (port 4504). Pas d'analyse de design.

## Captures

| Page (URL) | Dossier de captures | Planche |
|---|---|---|
| Accueil `/brasserie-entre-nous/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-revue2/home/planche.png` |
| Page 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-revue2/404/planche.png` |
| Fiche « carte » (`/brasserie-entre-nous/raw-skills/carte/`, lien de navigation) | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-revue2/brasserie-entre-nous-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-revue2/brasserie-entre-nous-item/planche.png` |

Écart de périmètre : la capture (`--crawl --nav`) n'a couvert que ces 3 dossiers. Les pages `maison/` et `infos/` ne sont pas capturées, mais l'audit les a parcourues.

## Chiffres par page

| Indicateur | Accueil | 404 | Carte (`carte/`) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious) | 0 / 0 | 1 / 1 (`color-contrast`) | 0 / 0 |
| Contrastes à vérifier (`contrastNeedsReview`) | 19 | 0 | 70 |
| LCP desktop (ms) | 80 (img.scene__photo) | 28 (p) | 52 (h2#t-boucher.bandeau) |
| LCP mobile (ms) | 800 (section.scene) | 228 (p) | 736 (p.accompagnements) |
| CLS desktop | 0 | 0 | 0,001 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 8 / 8 | 1 / 1 | 8 / 8 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : blocage de focus | non | non | non |
| Arrêts de tabulation | 12 | 3 | 12 |
| FPS scroll desktop / mobile | 60 / 61 | 61 / 60 | 60 / 60 |
| Éléments hors survol / hover (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Titre | « Brasserie Entre Nous · brasserie rue des Carmes, Namur » | « Page introuvable · KYW » | « La carte · Brasserie Entre Nous, Namur » |

Notes du rapport : FPS desktop mesuré sur GPU logiciel (plancher, non représentatif). Mobile à 4x de ralentissement CPU, 4G lente.

Le lien de navigation de la page « carte » renvoie à l'accueil et la navigation de l'accueil renvoie à `carte/`, sans défaut de retour relevé.

## Audit (`audit.mjs`, racine du site)

- Résultat : **0 FAIL, 6 WARN**. Pages parcourues : 4 (accueil, `carte/`, `maison/`, `infos/`).
- WARN, tiret cadratin ou demi-cadratin dans le texte visible : accueil 5, `carte/` 5, `maison/` 5, `infos/` 6.
- WARN, `no robots.txt` (site).
- WARN, `no sitemap` (site).

## Violations et signaux ouverts

- Page 404 : 1 violation axe serious, `color-contrast`.
- Accueil : 19 contrastes à vérifier manuellement ; `carte/` : 70.
- Cibles tactiles petites : 8 sur l'accueil et sur `carte/`, 1 sur la 404.

Aucun artefact modifié, aucun commit. Serveur local arrêté.
