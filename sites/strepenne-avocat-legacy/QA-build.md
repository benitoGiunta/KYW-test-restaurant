# QA build : strepenne-avocat / legacy (avocat-v3, passe build)

Serveur : dist/ sur http://127.0.0.1:4897 (arrêté après capture). Aucune page d'erreur navigateur dans les planches (accueil et mentions légales vérifiées).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/strepenne-avocat/legacy/` | `.shots-strepenne-avocat-legacy-build/home/` | `.shots-strepenne-avocat-legacy-build/home/planche.png` |
| Mentions légales `/strepenne-avocat/legacy/mentions-legales/` | `.shots-strepenne-avocat-legacy-build/strepenne-avocat-item/` | `.shots-strepenne-avocat-legacy-build/strepenne-avocat-item/planche.png` |
| 404 du site `/strepenne-avocat/legacy/404.html` | `.shots-strepenne-avocat-legacy-build/404-site/` | `.shots-strepenne-avocat-legacy-build/404-site/planche.png` |

La 404 racine (`.shots-strepenne-avocat-legacy-build/404/`) concerne dist/ et est ignorée.

Pages du site non capturées par le crawl : aucune (3 pages construites, toutes capturées).

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Violations axe | LCP desktop / mobile | CLS desktop / mobile | Débordement X | Éléments cachés (GL) | Petites cibles | Clavier (arrêts) |
|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 (0 serious) | 56 ms / 760 ms | 0 / 0 | non / non | 0 | 0 / 0 | 12 |
| Mentions légales | 0 | 0 | 0 (0 serious) | 80 ms / 744 ms | 0 / 0 | non / non | 0 | 0 / 0 | 12 |
| 404 site | 0 | 0 | 0 (0 serious) | 48 ms / 724 ms | 0 / 0 | non / non | 0 | 0 / 0 | 12 |

Éléments débordants (offenders) : 0 sur toutes les pages, desktop et mobile.

## Audit (audit.mjs)

`0 FAIL, 4 WARN` :
- WARN `/strepenne-avocat/legacy/` : no canonical link
- WARN `/strepenne-avocat/legacy/mentions-legales/` : no canonical link
- WARN `site` : no robots.txt
- WARN `site` : no sitemap (le build produit pourtant `sitemap-index.xml` dans `sites/strepenne-avocat-legacy/dist`)

Poids de la page la plus lourde : ~108 KB ; fontes 87 ; images 14.

## Contrôle métier (controle-metier.sh strepenne-avocat legacy)

- ALERTE préférentiel (annuaire de la personne ?) : `v class="matieres__tete"> Matières préférentielles Celles de Laurent Strepenne`
- Pied KYW : surcharge ≥ 17 px (`font-size:1.0625rem`)
- Lignes « à juger » : aucune
- Lignes « montant sur » : aucune
- Lien déontologie : `https://avocats.be/deontologie`, lié sur 1 page
- Polices tierces : 0
- Mentions : protection des données présente
- 404 du site : `dist/strepenne-avocat/legacy/404.html`

Log complet : `.logs/strepenne-avocat-legacy-build-metier.log`.
