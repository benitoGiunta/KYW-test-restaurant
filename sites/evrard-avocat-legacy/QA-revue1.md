# QA revue1 — evrard-avocat / legacy (faits, sans analyse de design)

Build : `sites/evrard-avocat-legacy` → `dist/evrard-avocat/legacy/` (exit 0, 7 pages Astro).
Serveur : `serve.mjs dist --port 4503` (arrêté après contrôle ; relancé une fois après une coupure).
Captures : `.shots-evrard-avocat-legacy-revue1/`. Audit : 6 pages crawlées.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/evrard-avocat/legacy/` | `.shots-evrard-avocat-legacy-revue1/home/` | `.shots-evrard-avocat-legacy-revue1/home/planche.png` |
| Infractions `/evrard-avocat/legacy/infractions/` | `.shots-evrard-avocat-legacy-revue1/evrard-avocat-item/` | `.shots-evrard-avocat-legacy-revue1/evrard-avocat-item/planche.png` |
| Page inexistante (test 404 du crawl, `/__shoot-missing-page-…`) | `.shots-evrard-avocat-legacy-revue1/404/` | `.shots-evrard-avocat-legacy-revue1/404/planche.png` |

Couverture : le crawl de capture n'a visité que 3 URL (accueil, infractions, 404 de test). L'audit a crawlé 6 pages (victimes, autres-matières, contact, mentions, etc.). Les pages victimes, autres-matières, contact, mentions ne sont pas capturées.

## Chiffres par page (report.json)

| Mesure | Accueil | Infractions | 404 test |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe, violations sérieuses | 0 | 0 | 1 (`color-contrast`, `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8 = 4,36:1, seuil 4,5:1) |
| Axe, à vérifier (needs review) | 1 | 0 | 0 |
| LCP desktop (ms) | 384 | 404 | 32 |
| CLS desktop | 0,001 | 0,001 | 0 |
| LCP mobile throttlé (ms) | 784 | 736 | 308 |
| CLS mobile | 0,005 | 0 | 0 |
| FPS scroll desktop (headless) | 60 | 60 | 61 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cible (desktop / mobile) | 0 / 0 | 0 | 0 / 1 mobile |
| Texte masqué réduit / animation réduite | 0 / non | 0 / non | 0 / non |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Lien « aller au contenu » en premier | non | non | non |
| Survol sans changement (cibles) | 2 sur 7 | 1 sur 7 | 2 sur 2 |
| Survol changement couleur seule | 3 | 2 | 0 |

Note du rapport : les FPS desktop tournent en headless sur GPU logiciel (plancher, non mesure matérielle) ; le mobile est à 4x de ralentissement CPU, slow 4G.

Parcours clavier (accueil) : « Aller au contenu », logo, Infractions, Victimes, Autres matières, Contact, téléphone, 4 cartes de service. Parcours clavier (infractions) : idem, avec téléphone, e-mail et bouton « Ouvrir le formulaire ».

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 62 WARN**. 6 pages crawlées.
- Page la plus lourde : `/evrard-avocat/legacy/victimes/`, ~980 Ko (HTML 3, JS 1 gz, CSS 4 gz, polices 849 Ko, images 123).
- WARN récurrents :
  - Police en `ttf`/`otf` livrée (au lieu de `woff2`) : sur `autres-matieres/`, `contact/`, `mentions/` (4 fichiers chacune).
  - Polices 849 Ko (variable, sous-ensemble, peu de graisses) : `victimes/`, `autres-matieres/`, `contact/`, `mentions/`.

## Fichiers non modifiés

Aucun fichier source modifié, aucun commit. Seuls les dossiers de captures, les planches et ce fichier sont produits.
