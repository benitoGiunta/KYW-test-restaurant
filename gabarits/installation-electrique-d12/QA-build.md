# QA build : installation-electrique-d12

Build : `scripts/build-site.mjs gabarits/installation-electrique-d12` exit 0, 12 pages construites (dist/gabarits/installation-electrique-d12/).
Serveur : `serve.mjs dist --port 4522`, HTTP 200 sur `/gabarits/installation-electrique-d12/`. Serveur arrêté après la QA.

## Captures par page (shoot.mjs --crawl --nav)

Le shoot a annoncé « 3 pages shot » alors que l'audit a crawlé 11 pages. Captures présentes pour 3 dossiers seulement :

| Dossier | Page | Captures | Planche |
|---|---|---|---|
| `.shots-installation-electrique-d12-build/home/` | `/gabarits/installation-electrique-d12/` | d-00..d-07, h-01..h-07, k-01..k-04, m-01..m-06, r-01..r-02, d-90..d-92 | `.shots-installation-electrique-d12-build/home/planche.png` |
| `.shots-installation-electrique-d12-build/gabarits-item/` | `/gabarits/installation-electrique-d12/conformite/` | idem | `.shots-installation-electrique-d12-build/gabarits-item/planche.png` |
| `.shots-installation-electrique-d12-build/404/` | `/__shoot-missing-page-1798013483014` (page 404 de contrôle) | idem, sans h-03..h-07 | `.shots-installation-electrique-d12-build/404/planche.png` |

Chaque planche : 1920 x 5280 px, 19 images. Les options `--colonnes 4 --largeur 480` ont été transmises mais `scripts/planche.py` les a lues comme fichiers (« ignoré ») ; la planche a été générée avec ses valeurs par défaut.

Résumé : `.shots-installation-electrique-d12-build/summary.json`.

## Chiffres des report.json

| Page | Erreurs console | Requêtes en échec | Axe | CLS desk / mob | LCP desk / mob (ms) | Débordement X | Éléments cachés (glHidden) | Cibles petites desk / mob | Clavier |
|---|---|---|---|---|---|---|---|---|---|
| home | 0 | 0 | 0 violation | 0 / 0 | 160 / 1428 | non | 0 | 5 / 3 | 12 arrêts, 0 focus invisible, 0 sans focus visible, non bloqué |
| conformite | 0 | 0 | 0 violation | 0 / 0 | 180 / 1228 | non | 0 | 2 / 1 | 12 arrêts, 0 focus invisible, 0 sans focus visible, non bloqué |
| 404 | 0 | 0 | 2 violations color-contrast (serious) | 0 / 0 | 120 / 520 | non | 0 | 1 / 1 | 3 arrêts, 0 focus invisible, 0 sans focus visible, non bloqué |

Détail par page :
- home : hover sans changement sur 3 cibles ; FPS scroll 60 (desktop et mobile) ; `idleMotion` faux ; `reduced.moving` faux.
- conformite : hover sans changement sur 4 cibles ; FPS scroll 60 ; `reduced.moving` faux.
- 404 : axe `color-contrast` x2 sur `.kyw-footer__note` (#6b787d sur #fbfaf8, 4,36:1, 4,5:1 requis) ; hover sans changement sur 2 cibles ; `reduced.hiddenText` 0.

Note : les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, non représentatif).

## Audit (audit.mjs)

Résultat : **0 FAIL, 29 WARN**. 11 pages crawlées.

WARN sur le site :
- absence de `robots.txt`
- absence de `sitemap`

WARN de contenu, par page :
- `/conformite/` : 3 phrases répétées 2 fois (« Délai dépassé : appelez le +32 468 23 09 94 », « Calcul indicatif, fait dans votre navigateur : rien n’est envoyé. », « Ajoutez 18 mois à la date de l’acte pour connaître votre échéance. »)
- `/depannage-renovation/` : « à partir de 55 € HTVA » répétée 2 fois ; 1 tiret cadratin/demi-cadratin
- `/tarifs/` : « à partir de 55 € HTVA » répétée 2 fois ; 1 tiret cadratin/demi-cadratin
- `/contact/` : 3 tirets cadratin/demi-cadratin
- `/avant-vente/`, `/realisations/`, `/devis/`, `/certifications/`, `/faq/`, `/zone/` : 1 tiret cadratin/demi-cadratin chacun

Page la plus lourde : `/realisations/`, environ 2199 KB (images 2130 KB, polices 59 KB, CSS 3 fichiers gzip, JS 1 fichier gzip).

Aucune source modifiée.
