# QA revue 2 : huet-duvivier / awwwards (avocat-v3)

Build : `dist/huet-duvivier/awwwards/`, 7 pages, OK. Serveur local port 5356, arrêté après les captures.
Planches vérifiées à l'ouverture : pas de page d'erreur navigateur.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | .shots-huet-duvivier-awwwards-revue2/home/ | .shots-huet-duvivier-awwwards-revue2/home/planche.png |
| Matières (`matieres/`) | .shots-huet-duvivier-awwwards-revue2/huet-duvivier-item/ | .shots-huet-duvivier-awwwards-revue2/huet-duvivier-item/planche.png |
| 404 du site (`404.html`) | .shots-huet-duvivier-awwwards-revue2/404-site/ | .shots-huet-duvivier-awwwards-revue2/404-site/planche.png (1 capture) |
| 404 (page inconnue) | .shots-huet-duvivier-awwwards-revue2/404/ | .shots-huet-duvivier-awwwards-revue2/404/planche.png |

La 404 racine de dist/ (restaurants) est ignorée.

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Axe (violations / serious) | LCP desktop / mobile | CLS desktop / mobile | Débordement X | Éléments cachés (reduced) | Clavier |
|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 / 0 (20 contrast à revoir) | 104 ms / 1856 ms | 0 / 0 | non / non | 0 | pas de piège, pas de focus invisible |
| Matières | 0 | 0 | 0 / 0 (13 contrast à revoir) | 272 ms / 1856 ms | 0 / 0 | non / non | 0 | pas de piège, pas de focus invisible |
| 404 (page inconnue) | 0 | 0 | 1 / 1 (color-contrast x2 : `.kyw-footer__note`, span, 4,36:1) | 40 ms / 236 ms | 0 / 0 | non / non | 0 | focus sort de la page (attendu) |

Desktop FPS : 60. Mobile scroll FPS : 60 (worst frame 17 ms) sur les trois pages.
Hover : réaction vérifiée sur les liens de l'accueil et de Matières ; 2 cibles sans changement au survol sur la 404.

## Audit (audit.mjs, huet-duvivier/awwwards)

6 pages crawlées. Page la plus lourde : `/rendez-vous/`, ~267 KB.
Résultat : 0 FAIL, 2 WARN.
- WARN site : no robots.txt
- WARN site : no sitemap

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/cabinet/index.html`
- `/honoraires/index.html`
- `/mentions/index.html`
- `/rendez-vous/index.html`

## Contrôle métier

- ALERTE préférentiel (annuaire de la personne ?) : section « Famille et patrimoine » / « Matières préférentielles » (lignes Responsabilité…, Famille et patrimoine) : à juger.
- Mentions : protection des données présente.
- Pied KYW : surcharge ≥ 17 px (font-size 1.0625rem) : montant sur le pied.
- Liens 200 : https://avocats.be/aide-juridique, https://avocats.be/deontologie.
- Code de déontologie lié sur 1 page.
- Polices tierces : 0.
- 404 du site : dist/huet-duvivier/awwwards/404.html.

## Notes de méthode

- `scripts/planche.py` ignore les options `--colonnes` et `--largeur` (traitées comme fichiers) ; les planches sont générées en 1920 px de large sans ces options.
- Le shoot a capturé 2 pages + la 404 (4 dossiers) ; les 4 pages restantes ci-dessus sont à capturer.
