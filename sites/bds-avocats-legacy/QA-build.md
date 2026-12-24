# QA build : bds-avocats-legacy (variante legacy)

Build : `scripts/build-site.mjs sites/bds-avocats-legacy` exit 0, 28 pages, dist/bds-avocats/legacy/.
Serveur local : `serve.mjs dist --port 4503`, arrêté après usage. Captures : `.shots-bds-avocats-legacy-build/`.

## Pages capturées (shoot.mjs --crawl --nav)

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil `/bds-avocats/legacy/` | `.shots-bds-avocats-legacy-build/home/` | `.shots-bds-avocats-legacy-build/home/planche.png` |
| Fiche `/nos-priorites/` | `.shots-bds-avocats-legacy-build/bds-avocats-item/` | `.shots-bds-avocats-legacy-build/bds-avocats-item/planche.png` |
| 404 | `.shots-bds-avocats-legacy-build/404/` | `.shots-bds-avocats-legacy-build/404/planche.png` |

Le shoot n'a capturé que 3 pages ; l'audit a crawlé 27 pages (voir ci-dessous).

## Chiffres (report.json / summary.json)

| Mesure | Accueil | Fiche nos-priorites | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 règle (color-contrast, 2 nœuds) |
| CLS desktop / mobile | 0,001 / 0,002 | 0,015 / 0,01 | 0 / 0 |
| LCP desktop / mobile (ms) | 260 / 820 | 364 / 2484 | 144 / 224 |
| Débordement horizontal | non | non | non |
| Cibles tactiles petites | 0 | 0 | 1 |
| Texte masqué réduit | 0 | 0 | 0 |
| Focus clavier invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Hover sans changement | 1 | 2 | 2 |
| Information par couleur seule | 5 | 2 | 0 |
| FPS scroll desktop / mobile | 61 / 61 | 61 / 60 | 60 / 61 |
| Lien d'évitement en premier | non | non | non |
| Mouvement au repos | non | non | non |

Titre accueil : « BDS - Avocats, association d'avocats à Namur ». H1 accueil : « Avocats de Namur unis pour défendre vos intérêts ». H1 fiche : « Nos priorités ». H1 404 : « Page introuvable ».

## Audit (audit.mjs)

- 27 pages crawlées, page la plus lourde `/bds-avocats/legacy/` (~1819 Ko).
- FAIL : 2 (identiques) : `/bds-avocats/legacy/contact/` lien sans nom accessible `tel:+3281733040`.
- WARN : 310.
